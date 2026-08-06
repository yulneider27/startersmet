const { buildSystemPrompt } = require("./systemPrompt");
const { parseModelOutput } = require("./outputSchema");

// Builds the user-turn message sent to OpenAI: the 4 prompts + the
// student's 4 responses, clearly labeled by task number and type.
function buildUserMessage(tasks) {
  const sections = tasks.map((t, i) => {
    const label = t.type === "extended" ? "Task 4 (Extended Response)" : `Task ${i + 1} (Short Answer)`;
    const response = (t.response || "").trim() || "(No response provided)";
    return `${label}\nPrompt: ${t.prompt}\nStudent's response: ${response}`;
  });

  return `Here is the student's Writing test. Evaluate all 4 tasks together and follow the instructions exactly.\n\n${sections.join("\n\n")}`;
}

module.exports = { buildSystemPrompt, buildUserMessage, parseModelOutput };
