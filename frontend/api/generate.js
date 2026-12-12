// Vercel serverless function: POST /api/generate
// Same prompt and routine shape as backend/src/services/gemini.ts,
// but runs inside the single Vercel deployment. The Gemini key stays
// server-side in the GEMINI_API_KEY environment variable.

const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const TYPES = ["motivational", "exercise", "cognitive"];
const DIFFICULTIES = ["easy", "medium", "hard"];

function clean(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function validateInput(body) {
  const data = {
    injuryType: clean(body?.injuryType, 200),
    mobilityLevel: clean(body?.mobilityLevel, 60),
    dailyTime: clean(String(body?.dailyTime ?? ""), 10),
    intensity: clean(body?.intensity, 60),
    goals: clean(body?.goals, 600),
  };
  if (!data.injuryType || !data.mobilityLevel || !data.dailyTime || !data.intensity || !data.goals) {
    return null;
  }
  if (!/^\d{1,3}$/.test(data.dailyTime)) return null;
  return data;
}

function buildPrompt(request) {
  const tone =
    request.intensity === "gentle"
      ? "encouraging and gentle"
      : request.intensity === "moderate"
        ? "supportive and steady"
        : "motivating and challenging";
  return `You are a rehabilitation and recovery assistant. Generate a personalized 3-day recovery routine in JSON format.

User Profile:
- Recovery Type: ${request.injuryType}
- Mobility Level: ${request.mobilityLevel}
- Daily Time Available: ${request.dailyTime} minutes
- Intensity Preference: ${request.intensity}
- Goals: ${request.goals}

Generate a routine with exactly 3 days. Each day should have 3 blocks: one motivational, one exercise, and one cognitive activity. The total duration of all blocks should not exceed ${request.dailyTime} minutes per day.

Return ONLY valid JSON matching this exact schema (no markdown, no explanations):

{
  "days": [
    {
      "day": 1,
      "blocks": [
        {
          "id": "day1-motivational",
          "type": "motivational",
          "title": "Activity Title",
          "durationMinutes": 10,
          "difficulty": "easy",
          "progress": 0,
          "steps": [
            { "title": "Step name", "duration": 5, "voiceCue": "Optional encouraging message" }
          ]
        }
      ]
    }
  ]
}

Requirements:
- Exactly 3 days, each with exactly 3 blocks: one "motivational", one "exercise", one "cognitive"
- Each block must have a unique id (use descriptive names like "day1-motivational", "day1-exercise", etc.)
- Difficulty must be exactly "easy", "medium", or "hard"
- Progress should always be 0
- Each block should have 2-5 steps
- Step durations should add up roughly to the block's durationMinutes
- Make activities specific to the user's ${request.injuryType} and ${request.mobilityLevel}
- Tone should be ${tone}
- Include helpful voice cues for exercises and motivational activities
- Keep exercises safe and gentle; this is general wellness guidance, not medical advice`;
}

function normalizeRoutine(raw) {
  if (!raw || !Array.isArray(raw.days) || raw.days.length === 0) return null;
  const days = raw.days.slice(0, 3).map((day, dayIndex) => {
    const blocks = (Array.isArray(day?.blocks) ? day.blocks : []).slice(0, 3).map((block, blockIndex) => ({
      id: clean(block?.id, 80) || `day${dayIndex + 1}-block${blockIndex + 1}`,
      type: TYPES.includes(block?.type) ? block.type : TYPES[blockIndex] || "exercise",
      title: clean(block?.title, 120) || "Recovery activity",
      durationMinutes: Math.min(120, Math.max(1, Math.round(Number(block?.durationMinutes) || 10))),
      difficulty: DIFFICULTIES.includes(block?.difficulty) ? block.difficulty : "easy",
      progress: 0,
      steps: (Array.isArray(block?.steps) ? block.steps : []).slice(0, 5).map((step) => ({
        title: clean(step?.title, 160) || "Step",
        duration: Math.min(60, Math.max(1, Math.round(Number(step?.duration) || 5))),
        ...(clean(step?.voiceCue, 300) ? { voiceCue: clean(step.voiceCue, 300) } : {}),
      })),
    }));
    return { day: dayIndex + 1, blocks: blocks.filter((b) => b.steps.length > 0) };
  });
  if (days.some((d) => d.blocks.length === 0)) return null;
  return { days };
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: "AI is not configured yet. Add GEMINI_API_KEY in the Vercel project settings, then redeploy.",
    });
  }
  const data = validateInput(req.body || {});
  if (!data) {
    return res.status(400).json({ error: "Invalid input data. Please complete all five questions." });
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          contents: [{ parts: [{ text: buildPrompt(data) }] }],
          generationConfig: { responseMimeType: "application/json", temperature: 0.7 },
        }),
      }
    );
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      const message = payload?.error?.message || "Gemini request failed";
      const status = response.status === 429 ? 429 : 502;
      return res.status(status).json({
        error:
          status === 429
            ? "AI free quota is busy right now. Please wait a minute and try again."
            : `AI generation failed: ${message}`,
      });
    }
    const text = payload?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("") || "";
    if (!text) return res.status(502).json({ error: "Empty response from Gemini. Please try again." });
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      return res.status(502).json({ error: "AI returned an unreadable routine. Please try again." });
    }
    const routine = normalizeRoutine(parsed);
    if (!routine) return res.status(502).json({ error: "AI returned an incomplete routine. Please try again." });
    return res.status(200).json(routine);
  } catch (error) {
    console.error("Gemini API error:", error);
    return res.status(502).json({ error: "Could not reach the AI service. Please try again." });
  }
}
