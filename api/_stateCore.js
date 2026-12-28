/* MasterKhata cloud-state handler core.
   Pure logic with injected SQL so it can be unit-tested without a database.
   The Vercel route in api/state.js wires this to Neon via DATABASE_URL.

   TWO-PHONE OVERWRITE GUARD: every save bumps a monotonic `revision`.
   A client PUTs with expectedVersion = the revision it loaded / last
   had confirmed; if the cloud revision has moved (another phone saved
   first) the PUT is rejected 409 with the current version and NOTHING
   is overwritten. expectedVersion:null means "I expect an empty cloud"
   (first save). Omitting expectedVersion entirely keeps the old
   unconditional behaviour for backward compatibility. */

import { verifyDeviceToken } from "./_deviceToken.js";

const MAX_STATE_BYTES = 4 * 1024 * 1024; // 4 MB — under Vercel's ~4.5 MB request-body limit; NID/person photos live in state

function isPlainObject(v){
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

/* Basic shape check: state must be a JSON object; known list fields,
   when present, must be arrays. Unknown fields are kept (forward-compatible). */
function validateState(data){
  if(!isPlainObject(data)) return "state must be a JSON object";
  const listFields = ["banks","brandOptions","ramOptions","storageOptions","colorOptions",
    "variantOptions","models","stock","people","expenseHeads","expenses",
    "transactions","memos","staff","recycleBin","deletedStock","soldImeis"];
  for(const f of listFields){
    if(data[f] !== undefined && !Array.isArray(data[f])) return f + " must be an array";
  }
  let size;
  try{ size = JSON.stringify(data).length; }catch(e){ return "state is not JSON-serializable"; }
  if(size > MAX_STATE_BYTES) return "state too large";
  return null;
}

function keyMatches(given, expected){
  if(typeof given !== "string" || typeof expected !== "string") return false;
  if(given.length !== expected.length) return false;
  let diff = 0;
  for(let i = 0; i < given.length; i++) diff |= given.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

/* createHandler({ getSql, apiKey, shopSecret })
   getSql: () => neon sql tagged-template function, or null when no DATABASE_URL.
   apiKey: optional shared key; when set, requests must send
   x-masterkhata-key OR a Master-Admin-approved device token in
   x-masterkhata-device-token (verified against shopSecret), so an
   approved phone never has to type the long API key. The API key
   remains the admin recovery path. */
function createHandler({ getSql, apiKey, shopSecret }){
  let tableReady = null;
  async function ensureTable(sql){
    if(!tableReady){
      tableReady = (async () => {
        await sql`CREATE TABLE IF NOT EXISTS masterkhata_state (
          id int PRIMARY KEY,
          data jsonb NOT NULL,
          updated_at timestamptz NOT NULL DEFAULT now(),
          revision bigint NOT NULL DEFAULT 0
        )`;
        /* Existing deployments: add the revision column in place. */
        await sql`ALTER TABLE masterkhata_state
          ADD COLUMN IF NOT EXISTS revision bigint NOT NULL DEFAULT 0`;
      })().catch(err => { tableReady = null; throw err; });
    }
    return tableReady;
  }

  return async function handler(req, res){
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "no-referrer");
    res.setHeader("X-Frame-Options", "DENY");
    const send = (code, obj) => res.status(code).json(obj);

    /* Reject oversized bodies before parsing/DB work. The state cap
       itself is enforced in validateState; this allows JSON wrapper
       overhead (data + expectedVersion) around a max-size state. */
    const len = Number(req.headers && req.headers["content-length"]);
    if(Number.isFinite(len) && len > MAX_STATE_BYTES + 64 * 1024)
      return send(413, { error: "state too large" });

    if(apiKey &&
       !keyMatches(req.headers && req.headers["x-masterkhata-key"], apiKey) &&
       !verifyDeviceToken(
         req.headers && req.headers["x-masterkhata-device-token"],
         shopSecret || "")){
      return send(401, { error: "unauthorized" });
    }
    const sql = getSql();
    if(!sql) return send(503, { error: "database_not_configured" });

    try{
      if(req.method === "GET" && req.query && req.query.ping){
        /* Heartbeat for online-only data entry: proves the server +
           database are reachable without shipping the whole state. */
        let rows;
        try{
          rows = await sql`SELECT updated_at, revision FROM masterkhata_state WHERE id = 1`;
        }catch(e){
          /* Fresh database: create once, then answer the ping.
             Normal pings skip DDL entirely (cold-start speed). */
          await ensureTable(sql);
          rows = await sql`SELECT updated_at, revision FROM masterkhata_state WHERE id = 1`;
        }
        return send(200, { ok: true, ping: true,
          updatedAt: rows.length ? rows[0].updated_at : null,
          version: rows.length ? Number(rows[0].revision) : null });
      }
      await ensureTable(sql);
      if(req.method === "GET"){
        const rows = await sql`SELECT data, updated_at, revision FROM masterkhata_state WHERE id = 1`;
        if(!rows.length) return send(200, { data: null, updatedAt: null, version: null });
        return send(200, { data: rows[0].data, updatedAt: rows[0].updated_at,
          version: Number(rows[0].revision) });
      }
      if(req.method === "PUT"){
        let body = req.body;
        if(typeof body === "string"){
          try{ body = JSON.parse(body); }catch(e){ return send(400, { error: "invalid_json" }); }
        }
        const data = isPlainObject(body) && "data" in body ? body.data : body;
        const problem = validateState(data);
        if(problem) return send(400, { error: problem });
        const hasExpected = isPlainObject(body) && "expectedVersion" in body;
        const expected = hasExpected ? body.expectedVersion : undefined;
        if(hasExpected && expected !== null &&
           !(Number.isInteger(expected) && expected >= 0))
          return send(400, { error: "invalid_version" });
        const json = JSON.stringify(data);
        let rows;
        if(!hasExpected){
          /* Backward compatible: old clients without a version. */
          rows = await sql`
            INSERT INTO masterkhata_state (id, data, updated_at, revision)
            VALUES (1, ${json}::jsonb, now(), 1)
            ON CONFLICT (id) DO UPDATE
              SET data = EXCLUDED.data, updated_at = now(),
                  revision = masterkhata_state.revision + 1
            RETURNING updated_at, revision`;
        }else if(expected === null){
          /* First save: only lands if the cloud is still empty. */
          rows = await sql`
            INSERT INTO masterkhata_state (id, data, updated_at, revision)
            VALUES (1, ${json}::jsonb, now(), 1)
            ON CONFLICT (id) DO NOTHING
            RETURNING updated_at, revision`;
        }else{
          /* Atomic compare-and-swap on the revision the phone loaded. */
          rows = await sql`
            UPDATE masterkhata_state
            SET data = ${json}::jsonb, updated_at = now(),
                revision = revision + 1
            WHERE id = 1 AND revision = ${expected}
            RETURNING updated_at, revision`;
        }
        if(!rows.length){
          /* Cloud moved first — reject, overwrite nothing, and tell
             the phone the current version so it can load latest. */
          const cur = await sql`SELECT updated_at, revision FROM masterkhata_state WHERE id = 1`;
          return send(409, { error: "version_conflict",
            updatedAt: cur.length ? cur[0].updated_at : null,
            version: cur.length ? Number(cur[0].revision) : null });
        }
        return send(200, { ok: true, updatedAt: rows[0].updated_at,
          version: Number(rows[0].revision) });
      }
      res.setHeader("Allow", "GET, PUT");
      return send(405, { error: "method_not_allowed" });
    }catch(err){
      return send(500, { error: "database_error",
        code: String((err && err.code) || "").slice(0, 24) });
    }
  };
}

/* Read-only state load for server-side login-password checks
   (device-auth bootstrap). Returns state object or null. */
async function loadStateData(getSql){
  const sql = getSql && getSql();
  if(!sql) return null;
  const rows = await sql`SELECT data FROM masterkhata_state WHERE id = 1`;
  return rows.length ? rows[0].data : null;
}

export { createHandler, validateState, MAX_STATE_BYTES, verifyDeviceToken,
  loadStateData };
