// POST /api/save
// The recruiter demo needs no database: the frontend already persists
// routines in the browser (localStorage), so this endpoint validates the
// payload and acknowledges it. If cross-device saving is ever needed,
// plug a free MongoDB Atlas cluster in here behind MONGODB_URI.
export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  const routine = req.body?.routine;
  if (!routine || !Array.isArray(routine.days)) {
    return res.status(400).json({ error: "Invalid routine data" });
  }
  return res.status(200).json({
    id: `browser-${Date.now()}`,
    storage: "browser",
    message: "Routine saved in this browser.",
  });
}
