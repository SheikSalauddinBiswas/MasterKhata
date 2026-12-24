/* MasterKhata device-authorization token verification.
   Master Admin issues a token after md approves one device for an
   admin/user. Approving a new device for the same ID replaces the
   old one in Master Admin; this shop server verifies the token
   signature locally so the approved phone never has to type the
   long shop API key.
   Token: v1.<base64url payload>.<base64url signature>
   payload: {shopId, role, username, deviceId, ver, exp}
   signing key = HMAC-SHA256(key=MASTERKHATA_SHOP_SECRET,
                             msg="masterkhata-device-token")
   signature   = HMAC-SHA256(key=signing key,
                             msg="v1." + payload segment)
   (Master Admin signs the version-prefixed segment; signing only
   the bare payload here made every approved token fail bridge
   verification, so the phone stayed on "pending" forever.)
   Master Admin stores only the derived signing key, never the
   shop secret itself for token signing. */
import { createHmac, timingSafeEqual } from "node:crypto";

const TOKEN_PREFIX = "v1";
const SIGNING_MSG = "masterkhata-device-token";

function deriveSigningKey(shopSecret){
  if(typeof shopSecret !== "string" || !shopSecret) return null;
  return createHmac("sha256", shopSecret).update(SIGNING_MSG).digest();
}
function signPayloadSegment(payloadSegment, shopSecret){
  const key = deriveSigningKey(shopSecret);
  if(!key || typeof payloadSegment !== "string" || !payloadSegment)
    return "";
  /* Canonical Master Admin form: sign "v1.<payload>", not the bare
     payload segment. */
  return createHmac("sha256", key)
    .update(TOKEN_PREFIX + "." + payloadSegment)
    .digest("base64url");
}
function legacySignPayloadSegment(payloadSegment, shopSecret){
  const key = deriveSigningKey(shopSecret);
  if(!key || typeof payloadSegment !== "string" || !payloadSegment)
    return "";
  return createHmac("sha256", key).update(payloadSegment)
    .digest("base64url");
}
function signatureMatches(given, expected){
  if(!expected || expected.length !== given.length) return false;
  try{
    return timingSafeEqual(Buffer.from(expected), Buffer.from(given));
  }catch(e){ return false; }
}
function decodePayload(segment){
  try{
    const obj = JSON.parse(Buffer.from(segment, "base64url")
      .toString("utf8"));
    return obj && typeof obj === "object" && !Array.isArray(obj)
      ? obj : null;
  }catch(e){ return null; }
}
/* Returns the payload when the token is well-formed, correctly
   signed for this shop, and unexpired; otherwise null.
   exp may be seconds or milliseconds since epoch. */
function verifyDeviceToken(token, shopSecret, nowMs){
  if(typeof token !== "string" || token.length > 2048) return null;
  const parts = token.trim().split(".");
  if(parts.length !== 3 || parts[0] !== TOKEN_PREFIX) return null;
  /* Accept the canonical Master Admin signature, plus the older
     bare-payload form some already-issued tokens may carry. Both
     are HMACs under the same derived signing key. */
  if(!signatureMatches(parts[2], signPayloadSegment(parts[1], shopSecret)) &&
     !signatureMatches(parts[2],
       legacySignPayloadSegment(parts[1], shopSecret)))
    return null;
  const payload = decodePayload(parts[1]);
  if(!payload) return null;
  if(typeof payload.shopId !== "string" || !payload.shopId) return null;
  if(payload.role !== "admin" && payload.role !== "user") return null;
  if(typeof payload.username !== "string" || !payload.username)
    return null;
  if(typeof payload.deviceId !== "string" || !payload.deviceId)
    return null;
  const exp = Number(payload.exp);
  if(!Number.isFinite(exp) || exp <= 0) return null;
  const expMs = exp > 1e12 ? exp : exp * 1000;
  if(expMs <= (typeof nowMs === "number" ? nowMs : Date.now()))
    return null;
  return payload;
}

export { verifyDeviceToken, signPayloadSegment, deriveSigningKey };
