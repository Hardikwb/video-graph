import { app, connectToDatabase } from "../server/src/index.js";

export default async function handler(req, res) {
  try {
    await connectToDatabase();
  } catch (err) {
    console.error("Failed to connect to MongoDB:", err?.message || err);
    return res.status(503).json({ error: "Database unavailable" });
  }

  return app(req, res);
}
