/**
 * Vercel serverless entry point.
 * Vercel calls the exported Express app for every request (see vercel.json).
 * Locally, keep using `npm run dev` / `npm start`, which run src/server.js.
 */
import app from "../src/app.js";

export default app;
