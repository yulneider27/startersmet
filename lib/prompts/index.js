// lib/prompts/index.js
import { systemPrompt } from "./systemPrompt.js";
import { calibrationStarters } from "./calibrationStarters.js";
import { taskRubrics } from "./taskRubrics.js";

// Full system prompt sent to OpenAI: persona/format + calibration + rubrics.
export const starterWritingEvaluatorPrompt = `
${systemPrompt}

${calibrationStarters}

${taskRubrics}
`;

// Builds the user-turn message: the 4 prompts + the student's 4 responses.
export function buildUserMessage(tasks) {
  const studentSubmission = tasks
    .map((t, i) => {
      const label = t.type === "extended" ? "TASK 4 (Extended Response)" : `TASK ${i + 1} (Short Answer)`;
      const response = (t.response || "").trim();
      if (!response) {
        return `${label}:\nPrompt: ${t.prompt}\nStudent Response: (No response submitted)`;
      }
      return `${label}:\nPrompt: ${t.prompt}\nStudent Response:\n${response}`;
    })
    .join("\n\n---\n\n");

  return `Review this MET Starters Writing test. Follow the output format exactly. Be specific — quote the student's exact words when giving feedback. Respond entirely in English.\n\n${studentSubmission}`;
}
