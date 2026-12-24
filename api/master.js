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

export default createMasterHandler({
  masterUrl: process.env.MASTERKHATA_MASTER_URL || "",
  shopSecret: process.env.MASTERKHATA_SHOP_SECRET || "",
  apiKey: process.env.MASTERKHATA_API_KEY || "",
  /* Bootstrap login: verify typed password against Neon state
     on this server before any device request is forwarded. */
  loadState: () => loadStateData(getSql)
});
