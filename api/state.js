/* Vercel serverless route: GET/PUT the whole MasterKhata state JSON.
   Database: Neon Postgres, connected from the Vercel Marketplace, which
   injects DATABASE_URL. Optional MASTERKHATA_API_KEY env locks the API;
   a Master-Admin-approved device token (signed with the shop secret)
   is accepted instead of typing that key. */
import { createHandler } from "./_stateCore.js";
import { getSql } from "./_db.js";

export default createHandler({
  getSql,
  apiKey: process.env.MASTERKHATA_API_KEY || "",
  shopSecret: process.env.MASTERKHATA_SHOP_SECRET || ""
});
