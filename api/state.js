/* Vercel serverless route: GET/PUT the whole MasterKhata state JSON.
   Database: Neon Postgres, connected from the Vercel Marketplace, which
   injects DATABASE_URL. Optional MASTERKHATA_API_KEY env locks the API. */
import { neon } from "@neondatabase/serverless";
import { createHandler } from "./_stateCore.js";

let sqlClient = null;
function getSql(){
  const url = process.env.DATABASE_URL;
  if(!url) return null;
  if(!sqlClient) sqlClient = neon(url);
  return sqlClient;
}

export default createHandler({
  getSql,
  apiKey: process.env.MASTERKHATA_API_KEY || ""
});
