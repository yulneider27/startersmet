// Scoring rubric for MET Starters Writing tasks.
// Built fresh for the Starters level (A1–B1 range) — not copied from MET's
// rubric, per master doc §9.1 ("recalibrar para el nivel Starters").
//
// Two task shapes appear in every Starters Writing test:
//   - "short": Tasks 1-3, one or two sentences expected (roughly 10-30 words)
//   - "extended": Task 4, an opinion paragraph with reasons/examples (roughly 60-120 words)

const TASK_RUBRICS = {
  short: {
    label: "Short Answer",
    expectedLength: "10-30 words",
    criteria: [
      "Relevance: does the response actually answer the question asked?",
      "Basic grammar: simple present/past tense, subject-verb agreement, articles.",
      "Vocabulary: everyday, high-frequency words appropriate for a beginner.",
      "A one-sentence answer is completely acceptable here — do not penalize brevity if the sentence is complete and relevant.",
    ],
  },
  extended: {
    label: "Extended Response (Opinion Paragraph)",
    expectedLength: "60-120 words",
    criteria: [
      "Task achievement: states an opinion clearly and supports it with at least one reason or example.",
      "Organization: ideas follow a logical order (opinion, reason, example/conclusion) — perfect paragraph structure is not required at this level.",
      "Grammar range: attempts to use connectors (because, but, so, for example) and a mix of simple/compound sentences.",
      "Vocabulary range: some variety beyond the most basic words, occasional errors are expected and should not dominate the feedback.",
    ],
  },
};

module.exports = { TASK_RUBRICS };
