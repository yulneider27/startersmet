// api/review.js — Vercel Serverless Function
// ESY Starters Writing Coach
//
// Same contract as ESY's proven MET Writing Coach endpoint: returns raw
// feedback text, and the frontend (WritingTestBase.jsx) parses the trailing
// ESTIMATED_SCORE/CEFR_BAND block itself. The OpenAI key never reaches the
// browser (master doc §10 rule 7) — the student never touches ChatGPT.

import { starterWritingEvaluatorPrompt, buildUserMessage } from "../lib/prompts/index.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "OPENAI_API_KEY is not configured on the server." });
  }

  const { tasks } = req.body || {};
  if (!tasks || !Array.isArray(tasks) || tasks.length === 0) {
    return res.status(400).json({ error: "No tasks submitted." });
  }

  const hasAnyResponse = tasks.some((t) => (t.response || "").trim().length > 0);
  if (!hasAnyResponse) {
    return res.status(400).json({ error: "No responses were submitted for any task." });
  }

  const userMessage = buildUserMessage(tasks);

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o",
        max_tokens: 2500,
        temperature: 0.3,
        messages: [
          { role: "system", content: starterWritingEvaluatorPrompt },
          { role: "user", content: userMessage },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenAI error:", data);
      return res.status(500).json({ error: data.error?.message || "OpenAI API error." });
    }

    const feedback = data.choices?.[0]?.message?.content || "No feedback received.";
    return res.status(200).json({ feedback });
  } catch (err) {
    console.error("review.js failed:", err);
    return res.status(500).json({ error: "Server error. Please try again." });
  }
}
