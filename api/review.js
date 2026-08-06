const { buildSystemPrompt, buildUserMessage, parseModelOutput } = require("../lib/prompts");

// POST /api/review
// Body: { tasks: [{ type: "short"|"extended", prompt: string, response: string }, ...] }
// Never called directly by the student — the frontend (WritingTestBase.jsx)
// calls this automatically when they finish a test. The OpenAI key never
// reaches the browser (master doc §10 rule 7).
module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: "OPENAI_API_KEY is not configured on the server." });
    return;
  }

  const { tasks } = req.body || {};
  if (!Array.isArray(tasks) || tasks.length === 0) {
    res.status(400).json({ error: "Missing or invalid 'tasks' in request body." });
    return;
  }

  try {
    const systemPrompt = buildSystemPrompt();
    const userMessage = buildUserMessage(tasks);

    const openaiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o",
        temperature: 0.4,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage },
        ],
      }),
    });

    if (!openaiResponse.ok) {
      const errText = await openaiResponse.text();
      console.error("OpenAI error:", openaiResponse.status, errText);
      res.status(502).json({ error: "The AI evaluator is unavailable right now. Please try again in a moment." });
      return;
    }

    const data = await openaiResponse.json();
    const rawText = data.choices?.[0]?.message?.content || "";

    const parsed = parseModelOutput(rawText);

    if (parsed) {
      res.status(200).json({
        ok: true,
        feedbackText: parsed.feedbackText,
        estimatedScore: parsed.estimatedScore,
        cefrBand: parsed.cefrBand,
      });
    } else {
      // Still show the student something useful, but the caller must not
      // save a score when parsing fails (master doc §7.5).
      res.status(200).json({
        ok: true,
        feedbackText: rawText.trim() || "We couldn't generate feedback this time. Please try finishing the test again.",
        estimatedScore: null,
        cefrBand: null,
      });
    }
  } catch (err) {
    console.error("review.js failed:", err);
    res.status(500).json({ error: "Something went wrong while grading your test. Please try again." });
  }
};
