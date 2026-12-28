/* Shared Neon connection for MasterKhata serverless routes.
   Vercel's Neon integration injects several aliases depending on
   how the database was connected (pooled / unpooled / Postgres
   names). Accept every alias so a reconnected database or an env
   rename can never silently turn cloud save into 503s while a
   perfectly good connection string sits in another variable. */
import { neon } from "@neondatabase/serverless";

const DB_URL_VARS = [
  "DATABASE_URL",
  "DATABASE_URL_UNPOOLED",
  "POSTGRES_URL",
  "POSTGRES_URL_NON_POOLING",
  "POSTGRES_PRISMA_URL"
];

function databaseUrl(env){
  const e = env || process.env;
  for(const name of DB_URL_VARS){
    const v = e[name];
    if(typeof v === "string" && /^postgres(ql)?:\/\//.test(v.trim()))
      return v.trim();
  }
  return "";
}

let sqlClient = null, sqlClientUrl = "";
function getSql(){
  const url = databaseUrl();
  if(!url) return null;
  if(!sqlClient || sqlClientUrl !== url){
    sqlClient = neon(url);
    sqlClientUrl = url;
  }
  return sqlClient;
}

export { databaseUrl, getSql, DB_URL_VARS };
