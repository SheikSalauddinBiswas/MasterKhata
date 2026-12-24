/* Vercel serverless route: shop -> Master Admin bridge.
   Master Admin is md's separate private dashboard; no master control
   exists in this client software. Server-only env vars:
     MASTERKHATA_MASTER_URL   https endpoint of Master Admin
     MASTERKHATA_SHOP_SECRET  per-shop secret (never sent to browser)
     MASTERKHATA_API_KEY      shop API key (command polls need it)
   With master env unset this returns {linked:false} and the site
   works exactly as before. */
import { neon } from "@neondatabase/serverless";
import { createMasterHandler } from "./_masterCore.js";
import { loadStateData } from "./_stateCore.js";

let sqlClient = null;
function getSql(){
  const url = process.env.DATABASE_URL;
  if(!url) return null;
  if(!sqlClient) sqlClient = neon(url);
  return sqlClient;
}

/* Neon-backed login guard: one row per role+username(+IP),
   5 wrong = 15 minute lock (logic in _masterCore.js). */
let guardTableReady = null;
const loginGuardStore = {
  async ensure(sql){
    if(!guardTableReady){
      guardTableReady = sql`CREATE TABLE IF NOT EXISTS
        masterkhata_login_guard (
          guard_key text PRIMARY KEY,
          fails int NOT NULL DEFAULT 0,
          locked_until timestamptz,
          updated_at timestamptz NOT NULL DEFAULT now()
        )`.catch(err => { guardTableReady = null; throw err; });
    }
    return guardTableReady;
  },
  async get(key){
    const sql = getSql(); if(!sql) throw new Error("no_db");
    await this.ensure(sql);
    const rows = await sql`SELECT fails, locked_until
      FROM masterkhata_login_guard WHERE guard_key = ${key}`;
    if(!rows.length) return null;
    return { fails: Number(rows[0].fails) || 0,
      lockedUntil: rows[0].locked_until
        ? new Date(rows[0].locked_until).getTime() : 0 };
  },
  async set(key, rec){
    const sql = getSql(); if(!sql) throw new Error("no_db");
    await this.ensure(sql);
    const locked = rec.lockedUntil
      ? new Date(rec.lockedUntil).toISOString() : null;
    await sql`INSERT INTO masterkhata_login_guard
        (guard_key, fails, locked_until, updated_at)
      VALUES (${key}, ${rec.fails}, ${locked}, now())
      ON CONFLICT (guard_key) DO UPDATE
        SET fails = EXCLUDED.fails,
            locked_until = EXCLUDED.locked_until,
            updated_at = now()`;
  },
  async delete(key){
    const sql = getSql(); if(!sql) return;
    await this.ensure(sql);
    await sql`DELETE FROM masterkhata_login_guard
      WHERE guard_key = ${key}`;
  }
};

export default createMasterHandler({
  loginGuardStore,
  masterUrl: process.env.MASTERKHATA_MASTER_URL || "",
  shopSecret: process.env.MASTERKHATA_SHOP_SECRET || "",
  apiKey: process.env.MASTERKHATA_API_KEY || "",
  /* Bootstrap login: verify typed password against Neon state
     on this server before any device request is forwarded. */
  loadState: () => loadStateData(getSql)
});
