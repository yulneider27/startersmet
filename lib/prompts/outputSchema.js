// lib/prompts/outputSchema.js
// Defines the exact trailing block the model must produce, and the
// instructions text that goes into the system prompt. The actual parsing
// of this block happens client-side in WritingTestBase.jsx (mirroring
// ESY's proven MET Writing Coach pattern), using the same regex shape
// documented here.

export const scoreBlockInstructions = `
### ESY Score Estimate
IMPORTANT: You MUST include this exact block as the very last thing in your response, after all other sections.
Base it strictly on the Starters writing criteria (task achievement, basic grammar accuracy, connector use, vocabulary).
Scale: A1 = 0-34 · A2 = 35-59 · B1 = 60-100
If the student left every task blank or wrote fewer than 15 words total, the score MUST be 0-5.

ESTIMATED_SCORE: [low]-[high]/100
CEFR_BAND: [A1 / A2 / B1]

Example of a valid block:
ESTIMATED_SCORE: 42-48/100
CEFR_BAND: A2
`.trim();

// Kept here as the source of truth for the regex shape, even though the
// live parsing happens in the frontend — useful for tests / future reuse.
export const SCORE_BLOCK_REGEX = /ESTIMATED_SCORE:\s*(\d{1,3})\s*-\s*(\d{1,3})\s*\/\s*100[\s\S]{0,40}?CEFR_BAND:\s*(A1|A2|B1)/i;
