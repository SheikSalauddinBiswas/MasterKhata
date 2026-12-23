/* MasterKhata cloud-state handler core.
   Pure logic with injected SQL so it can be unit-tested without a database.
   The Vercel route in api/state.js wires this to Neon via DATABASE_URL. */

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

/* createHandler({ getSql, apiKey })
   getSql: () => neon sql tagged-template function, or null when no DATABASE_URL.
   apiKey: optional shared key; when set, requests must send x-masterkhata-key. */
function createHandler({ getSql, apiKey }){
  let tableReady = null;
  async function ensureTable(sql){
    if(!tableReady){
      tableReady = sql`CREATE TABLE IF NOT EXISTS masterkhata_state (
        id int PRIMARY KEY,
        data jsonb NOT NULL,
        updated_at timestamptz NOT NULL DEFAULT now()
      )`.catch(err => { tableReady = null; throw err; });
    }
    return tableReady;
  }

  return async function handler(req, res){
    res.setHeader("Cache-Control", "no-store");
    const send = (code, obj) => res.status(code).json(obj);

    if(apiKey && !keyMatches(req.headers && req.headers["x-masterkhata-key"], apiKey)){
      return send(401, { error: "unauthorized" });
    }
    const sql = getSql();
    if(!sql) return send(503, { error: "database_not_configured" });

    try{
      await ensureTable(sql);
      if(req.method === "GET" && req.query && req.query.ping){
        /* Heartbeat for online-only data entry: proves the server +
           database are reachable without shipping the whole state. */
        const rows = await sql`SELECT updated_at FROM masterkhata_state WHERE id = 1`;
        return send(200, { ok: true, ping: true,
          updatedAt: rows.length ? rows[0].updated_at : null });
      }
      if(req.method === "GET"){
        const rows = await sql`SELECT data, updated_at FROM masterkhata_state WHERE id = 1`;
        if(!rows.length) return send(200, { data: null, updatedAt: null });
        return send(200, { data: rows[0].data, updatedAt: rows[0].updated_at });
      }
      if(req.method === "PUT"){
        let body = req.body;
        if(typeof body === "string"){
          try{ body = JSON.parse(body); }catch(e){ return send(400, { error: "invalid_json" }); }
        }
        const data = isPlainObject(body) && "data" in body ? body.data : body;
        const problem = validateState(data);
        if(problem) return send(400, { error: problem });
        const rows = await sql`
          INSERT INTO masterkhata_state (id, data, updated_at)
          VALUES (1, ${JSON.stringify(data)}::jsonb, now())
          ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()
          RETURNING updated_at`;
        return send(200, { ok: true, updatedAt: rows[0] && rows[0].updated_at });
      }
      res.setHeader("Allow", "GET, PUT");
      return send(405, { error: "method_not_allowed" });
    }catch(err){
      return send(500, { error: "database_error" });
    }
  };
}

export { createHandler, validateState, MAX_STATE_BYTES };
