// Defines the exact trailing block the model must produce, and parses it
// back out. Keeping this in one place means the prompt and the parser can
// never drift apart.

const SCORE_BLOCK_INSTRUCTIONS = `
At the very end of your response, after all written feedback, add this exact block on its own lines (no extra text after it):

---
ESTIMATED_SCORE: <a whole number from 0 to 100>
CEFR_BAND: <A1, A2, B1, or B1+>
---
`.trim();

const SCORE_BLOCK_REGEX = /---\s*ESTIMATED_SCORE:\s*(\d{1,3})\s*CEFR_BAND:\s*(A1|A2|B1\+?|B1)\s*---/i;

// Returns { feedbackText, estimatedScore, cefrBand } or null if the block
// wasn't found / didn't parse. Per master doc §7.5: if parsing fails, the
// caller must not save a score — better no score than a broken one.
function parseModelOutput(rawText) {
  if (!rawText || typeof rawText !== "string") return null;

  const match = rawText.match(SCORE_BLOCK_REGEX);
  if (!match) return null;

  const estimatedScore = parseInt(match[1], 10);
  const cefrBand = match[2].toUpperCase();

  if (Number.isNaN(estimatedScore) || estimatedScore < 0 || estimatedScore > 100) return null;

  const feedbackText = rawText.slice(0, match.index).trim();
  if (!feedbackText) return null;

  return { feedbackText, estimatedScore, cefrBand };
}

module.exports = { SCORE_BLOCK_INSTRUCTIONS, parseModelOutput };
