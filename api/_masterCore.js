/* MasterKhata -> Master Admin link core.
   The client shop software has NO master controls. This server-side
   bridge forwards heartbeat / password-reset requests / command polls /
   device-authorization / backup-approval requests
   to md's separate Master Admin dashboard. The shop secret lives only
   in Vercel env (MASTERKHATA_SHOP_SECRET) and is never sent to the
   browser. When env is not set the link is simply "not linked" and
   the live site keeps working exactly as before.

   Env (Vercel, server-only):
     MASTERKHATA_MASTER_URL   https URL of Master Admin shop endpoint
     MASTERKHATA_SHOP_SECRET  per-shop secret issued by Master Admin
     MASTERKHATA_API_KEY      (existing) required before client
                              handover; command polls (which may carry
                              a temporary password) are only released
                              to a browser holding this key or an
                              approved device token. Device approval
                              itself comes from Master Admin: one
                              approved device per admin/user, approving
                              a new phone replaces the old one. */

import { verifyDeviceToken } from "./_deviceToken.js";

const ACTIONS = ["heartbeat", "password-reset-request", "poll-commands",
  "device-auth-request", "device-auth-status",
  "backup-request", "backup-status", "backup-used"];
const BACKUP_STATUSES = ["pending", "approved", "rejected", "used", "none"];
const DEVICE_STATUSES = ["approved", "pending", "rejected",
  "revoked", "replaced", "unknown"];
const STATUSES = ["demo", "testing", "production"];
const MAX_BODY_BYTES = 16 * 1024;

function isPlainObject(v){
  return v !== null && typeof v === "object" && !Array.isArray(v);
}
const cleanStr = (v, max) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";
const validShopId = v =>
  typeof v === "string" && /^MK-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/.test(v);
const validDateStr = v => {
  if(typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const [y, m, d] = v.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
};

function keyMatches(given, expected){
  if(typeof given !== "string" || typeof expected !== "string" ||
     !given || !expected) return false;
  if(given.length !== expected.length) return false;
  let diff = 0;
  for(let i = 0; i < given.length; i++)
    diff |= given.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

/* Validate + normalise one client request. Returns {payload} or
   {error}. Only whitelisted fields ever leave the shop server. */
function validateMasterRequest(body){
  if(!isPlainObject(body)) return { error: "invalid_body" };
  const action = cleanStr(body.action, 40);
  if(!ACTIONS.includes(action)) return { error: "invalid_action" };
  const shopId = cleanStr(body.shopId, 20);
  /* Bootstrap: a brand-new phone has no cached state, so it does
     not know the shop's Admin Unique ID yet. Device-auth actions
     may omit shopId — Master Admin identifies the shop by the
     server-side shop secret this bridge forwards. Every other
     action still requires a valid shopId. */
  const bootstrapDeviceAuth = !shopId &&
    (action === "device-auth-request" ||
     action === "device-auth-status");
  if(shopId && !validShopId(shopId)) return { error: "invalid_shop_id" };
  if(!shopId && !bootstrapDeviceAuth) return { error: "invalid_shop_id" };
  const payload = {
    action,
    ...(shopId ? { shopId } : {}),
    version: cleanStr(body.version, 20),
    status: STATUSES.includes(body.status) ? body.status : "demo",
    shopName: cleanStr(body.shopName, 120)
  };
  if(action === "password-reset-request" ||
     action === "device-auth-request" ||
     action === "device-auth-status" ||
     action.startsWith("backup-")){
    const role = body.role === "user" ? "user" :
      body.role === "admin" ? "admin" : "";
    if(!role) return { error: "invalid_role" };
    const username = cleanStr(body.username, 80);
    if(role === "user" && !username) return { error: "username_required" };
    payload.role = role;
    payload.username = username || "Admin";
  }
  if(action === "device-auth-request" ||
     action === "device-auth-status" ||
     action.startsWith("backup-")){
    const deviceId = cleanStr(body.deviceId, 64);
    if(!/^[A-Za-z0-9][A-Za-z0-9-]{7,63}$/.test(deviceId))
      return { error: "invalid_device_id" };
    payload.deviceId = deviceId;
    payload.deviceLabel = cleanStr(body.deviceLabel, 120);
  }
  /* Re-request after revoke/reject: Master Admin must open a fresh
     pending device request instead of returning the old row. */
  if(action === "device-auth-request" && body.rerequest === true)
    payload.rerequest = true;
  /* Bootstrap login (new phone, no cached state): the typed
     password rides along ONLY to this shop server, which verifies
     it against Neon state before anything is forwarded. It is
     never put in payload, never logged, never stored. */
  let password;
  if(action === "device-auth-request" && body.password !== undefined){
    if(typeof body.password !== "string" || !body.password ||
       body.password.length > 128)
      return { error: "wrong_password" };
    password = body.password;
  }
  return { payload, password };
}

/* Sanitise commands coming back from Master Admin before the browser
   applies them. Unknown command types / fields are dropped. */
function sanitizeCommands(raw){
  if(!Array.isArray(raw)) return [];
  const out = [];
  for(const c of raw.slice(0, 20)){
    if(!isPlainObject(c)) continue;
    const type = cleanStr(c.type, 40);
    if(type === "set-status" && STATUSES.includes(c.status))
      out.push({ type, status: c.status });
    else if(type === "set-payment-dates"){
      const cmd = { type };
      if(validDateStr(c.lastPaymentDate)) cmd.lastPaymentDate = c.lastPaymentDate;
      if(validDateStr(c.nextPaymentDate)) cmd.nextPaymentDate = c.nextPaymentDate;
      if(cmd.lastPaymentDate || cmd.nextPaymentDate) out.push(cmd);
    }else if(type === "reset-password"){
      const role = c.role === "user" ? "user" : c.role === "admin" ? "admin" : "";
      const temp = typeof c.temporaryPassword === "string"
        ? c.temporaryPassword.slice(0, 64) : "";
      if(role && temp.length >= 4)
        out.push({ type, role, username: cleanStr(c.username, 80),
          temporaryPassword: temp });
    }
  }
  return out;
}

function validMasterUrl(url){
  try{
    const u = new URL(url);
    if(u.protocol === "https:") return true;
    /* Local development of the dashboard only. */
    return u.protocol === "http:" &&
      ["localhost", "127.0.0.1"].includes(u.hostname);
  }catch(e){ return false; }
}

/* Verify a bootstrap login password against shop state.
   Returns canonical username (staffId preferred, so Master Admin
   dedupe matches cached-login requests) or null when wrong. */
function verifyLoginPassword(state, role, username, password){
  if(!isPlainObject(state) || typeof password !== "string" || !password)
    return null;
  if(role === "admin")
    return state.adminPassword && password === state.adminPassword
      ? "Admin" : null;
  const wanted = String(username || "").trim().toLowerCase();
  const person = (Array.isArray(state.staff) ? state.staff : []).find(x =>
    x && (String(x.staffId || "").trim().toLowerCase() === wanted ||
          String(x.name || "").trim().toLowerCase() === wanted));
  if(!person || String(person.pin) !== password) return null;
  return String(person.staffId || person.name || username).trim();
}

/* Login guard (md): 5 consecutive wrong passwords for one
   role+username(+IP) locks that ID for 15 minutes; a correct
   password resets the counter. Store is injected:
   { get(key), set(key, rec), delete(key) } — Neon in production. */
const LOGIN_MAX_FAILS = 5;
const LOGIN_LOCK_MS = 15 * 60 * 1000;
function loginGuardKey(role, username, ip){
  return role + ":" + String(username || "").trim().toLowerCase() +
    (ip ? "|" + ip : "");
}
function clientIp(req){
  const h = (req && req.headers) || {};
  const fwd = String(h["x-forwarded-for"] || "").split(",")[0].trim();
  return (fwd || String(h["x-real-ip"] || "").trim()).slice(0, 64);
}
/* Canonical identity for guard counting even on a wrong PIN, so
   alternating staff name / Staff ID cannot dodge the counter. */
function canonicalLoginName(state, role, username){
  if(role === "admin") return "Admin";
  const wanted = String(username || "").trim().toLowerCase();
  const person = (isPlainObject(state) && Array.isArray(state.staff)
    ? state.staff : []).find(x => x &&
      (String(x.staffId || "").trim().toLowerCase() === wanted ||
       String(x.name || "").trim().toLowerCase() === wanted));
  return person
    ? String(person.staffId || person.name || username).trim()
    : String(username || "").trim();
}

/* createMasterHandler({ masterUrl, shopSecret, apiKey, fetchFn,
   loadState, loginGuardStore, nowFn }) — loadState: async () =>
   state object | null, used only to verify bootstrap login
   passwords server-side. fetchFn is injected for tests. */
function createMasterHandler({ masterUrl, shopSecret, apiKey, fetchFn,
  loadState, loginGuardStore, nowFn }){
  const nowMs = nowFn || (() => Date.now());
  const doFetch = fetchFn || ((...args) => fetch(...args));
  const linked = !!(masterUrl && shopSecret && validMasterUrl(masterUrl));

  return async function handler(req, res){
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "no-referrer");
    const send = (code, obj) => res.status(code).json(obj);

    if(req.method !== "POST"){
      res.setHeader("Allow", "POST");
      return send(405, { error: "method_not_allowed" });
    }
    const len = Number(req.headers && req.headers["content-length"]);
    if(Number.isFinite(len) && len > MAX_BODY_BYTES)
      return send(413, { error: "too_large" });

    let body = req.body;
    if(typeof body === "string"){
      if(body.length > MAX_BODY_BYTES) return send(413, { error: "too_large" });
      try{ body = JSON.parse(body); }
      catch(e){ return send(400, { error: "invalid_json" }); }
    }
    const { payload, password, error } = validateMasterRequest(body);
    if(error) return send(error === "wrong_password" ? 200 : 400,
      { ok:false, error, delivered:false });
    /* Password BEFORE device request (md): a wrong password must
       never reach Master Admin as an authorization request and
       must never show the pending screen. */
    if(payload.action === "device-auth-request" &&
       password !== undefined){
      let state = null;
      try{ state = loadState ? await loadState() : null; }
      catch(e){ state = null; }
      if(!state)
        return send(200, { ok:false, linked, delivered:false,
          error:"password_check_unavailable" });
      const identity = canonicalLoginName(state, payload.role,
        payload.username);
      const guardKey = loginGuardKey(payload.role, identity,
        clientIp(req));
      let guardRec = null;
      if(loginGuardStore){
        try{ guardRec = await loginGuardStore.get(guardKey); }
        catch(e){
          return send(200, { ok:false, linked, delivered:false,
            error:"password_check_unavailable" });
        }
        const lockedUntil = guardRec &&
          Number(guardRec.lockedUntil) || 0;
        if(lockedUntil > nowMs())
          return send(200, { ok:false, linked, delivered:false,
            error:"locked",
            retryAfterMin: Math.max(1,
              Math.ceil((lockedUntil - nowMs()) / 60000)) });
        if(guardRec && lockedUntil && lockedUntil <= nowMs())
          guardRec = null; /* lock expired: fresh counter */
      }
      const canonical = verifyLoginPassword(state, payload.role,
        payload.username, password);
      if(!canonical){
        if(loginGuardStore){
          const fails = (guardRec && Number(guardRec.fails) || 0) + 1;
          const lockedUntil = fails >= LOGIN_MAX_FAILS
            ? nowMs() + LOGIN_LOCK_MS : 0;
          try{
            await loginGuardStore.set(guardKey,
              { fails, lockedUntil });
          }catch(e){}
          if(lockedUntil)
            return send(200, { ok:false, linked, delivered:false,
              error:"locked",
              retryAfterMin: Math.ceil(LOGIN_LOCK_MS / 60000) });
        }
        return send(200, { ok:false, linked, delivered:false,
          error:"wrong_password" });
      }
      if(loginGuardStore){
        try{ await loginGuardStore.delete(guardKey); }catch(e){}
      }
      payload.username = canonical;
    }

    /* Env not set yet: calm "not linked", site keeps working. */
    if(!linked) return send(200, { ok: true, linked: false });

    /* Command polls may carry a temporary password, so they are only
       released to a browser holding the shop API key or a valid
       Master-Admin-approved device token. Without either, commands
       stay locked (heartbeat / reset / device-auth still flow). */
    if(payload.action === "poll-commands" &&
       !keyMatches(req.headers && req.headers["x-masterkhata-key"], apiKey || "") &&
       !verifyDeviceToken(
         req.headers && req.headers["x-masterkhata-device-token"],
         shopSecret || ""))
      return send(200, { ok: true, linked: true, commands: [],
        commandsLocked: true });

    try{
      const ctrl = typeof AbortController !== "undefined"
        ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), 8000) : null;
      let upstream;
      try{
        upstream = await doFetch(masterUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-masterkhata-shop-secret": shopSecret
          },
          body: JSON.stringify({ ...payload, sentAt: new Date().toISOString() }),
          ...(ctrl ? { signal: ctrl.signal } : {})
        });
      }finally{ if(timer) clearTimeout(timer); }
      if(!upstream || !upstream.ok)
        return send(200, { ok: false, linked: true, delivered: false,
          note: upstream && (upstream.status === 401 ||
            upstream.status === 403) ? "master_auth_failed" :
            "master_unreachable" });
      let data = {};
      try{ data = await upstream.json(); }catch(e){}
      const out = { ok: true, linked: true, delivered: true };
      if(data && typeof data.requestId === "string")
        out.requestId = data.requestId.slice(0, 80);
      if(data && validShopId(data.shopId)) out.shopId = data.shopId;
      /* Device authorization: only the status (and, when approved,
         the device token for THIS device) ever comes back. */
      if(payload.action === "device-auth-request" ||
         payload.action === "device-auth-status"){
        out.status = data && DEVICE_STATUSES.includes(data.status)
          ? data.status : "pending";
        const tokenPayload = out.status === "approved" && data &&
           typeof data.deviceToken === "string" &&
           data.deviceToken.length <= 2048
          ? verifyDeviceToken(data.deviceToken, shopSecret || "") : null;
        if(tokenPayload &&
           (!payload.shopId ||
            tokenPayload.shopId === payload.shopId) &&
           tokenPayload.role === payload.role &&
           String(tokenPayload.username).trim().toLowerCase() ===
             String(payload.username).trim().toLowerCase() &&
           tokenPayload.deviceId === payload.deviceId){
          out.deviceToken = data.deviceToken;
          /* Tell the bootstrap phone which shop it belongs to so
             it can cache the ID for future requests. */
          if(validShopId(tokenPayload.shopId))
            out.shopId = tokenPayload.shopId;
        }
        else if(out.status === "approved"){
          /* Approved without a token this shop can verify (e.g.
             Master Admin needs a secret rotate, or the secrets do
             not match): keep waiting, but say why instead of
             silently looking like an ordinary pending request. */
          out.status = "pending";
          out.note = cleanStr(data && data.note, 80) ||
            "approved_token_invalid";
        }
      }
      if(payload.action.startsWith("backup-"))
        out.status = data && BACKUP_STATUSES.includes(data.status)
          ? data.status : "none";
      /* Commands only ever ride on an authenticated poll. */
      if(payload.action === "poll-commands")
        out.commands = sanitizeCommands(data && data.commands);
      return send(200, out);
    }catch(e){
      /* Master unreachable: calm, no raw error to the browser. */
      return send(200, { ok: false, linked: true, delivered: false });
    }
  };
}

export { createMasterHandler, validateMasterRequest, sanitizeCommands,
  verifyLoginPassword, loginGuardKey, canonicalLoginName,
  LOGIN_MAX_FAILS, LOGIN_LOCK_MS,
  validMasterUrl, ACTIONS, DEVICE_STATUSES, BACKUP_STATUSES };
