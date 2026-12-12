// GET /api/health - lets anyone verify the AI backend is wired up,
// without exposing the key itself.
export default function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  return res.status(200).json({
    status: "ok",
    timestamp: new Date().toISOString(),
    service: "RehaBot AI (Vercel)",
    aiConfigured: Boolean(process.env.GEMINI_API_KEY),
  });
}
