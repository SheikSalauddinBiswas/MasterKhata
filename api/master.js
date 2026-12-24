/* Vercel serverless route: shop -> Master Admin bridge.
   Master Admin is md's separate private dashboard; no master control
   exists in this client software. Server-only env vars:
     MASTERKHATA_MASTER_URL   https endpoint of Master Admin
     MASTERKHATA_SHOP_SECRET  per-shop secret (never sent to browser)
     MASTERKHATA_API_KEY      shop API key (command polls need it)
   With master env unset this returns {linked:false} and the site
   works exactly as before. */
import { createMasterHandler } from "./_masterCore.js";

export default createMasterHandler({
  masterUrl: process.env.MASTERKHATA_MASTER_URL || "",
  shopSecret: process.env.MASTERKHATA_SHOP_SECRET || "",
  apiKey: process.env.MASTERKHATA_API_KEY || ""
});
