import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import saveTestResult from "./lib/saveTestResult";

// Shared logic for every Writing test (see master doc §4 — "base + config").
// Each writingN.jsx wrapper just passes testNumber/tasks here.
// Feedback rendering, scoring parse, and the .txt download mirror ESY's
// proven MET Writing Coach pattern — the student never leaves the software
// or touches ChatGPT manually (master doc §9.1).

const TOTAL_TIME = 2700; // 45 minutes

function wordCount(text) {
  if (!text || !text.trim()) return 0;
  return text.trim().split(/\s+/).filter((w) => w.length > 0).length;
}

function pad(n) {
  return n < 10 ? "0" + n : String(n);
}

// Extracts "ESTIMATED_SCORE: 42-48/100" and "CEFR_BAND: A2" from the AI's
// free-text feedback. Returns null if the block isn't found — per master
// doc §7.5, no score block means nothing gets saved to My Progress.
function parseWritingScore(feedbackText) {
  if (!feedbackText) return null;
  const scoreMatch = feedbackText.match(/ESTIMATED_SCORE:\s*(\d{1,3})\s*-\s*(\d{1,3})\s*\/\s*100/i);
  if (!scoreMatch) return null;
  const cefrMatch = feedbackText.match(/CEFR_BAND:\s*(A1|A2|B1)/i);
  const low = parseInt(scoreMatch[1], 10);
  const high = parseInt(scoreMatch[2], 10);
  return {
    scoreRaw: Math.round((low + high) / 2),
    scoreTotal: 100,
    cefrLevel: cefrMatch ? cefrMatch[1].toUpperCase() : null,
  };
}

function renderFeedback(text) {
  if (!text) return null;
  return text.split("\n").map((line, i) => {
    if (!line.trim()) return <div key={i} style={{ height: 8 }} />;

    if (line.startsWith("###")) {
      return (
        <div
          key={i}
          style={{ fontSize: 17, fontWeight: 700, color: "#0c1c2e", marginTop: 22, marginBottom: 8, paddingBottom: 6, borderBottom: "1px solid rgba(12,28,46,.08)" }}
        >
          {line.replace(/^###\s*/, "").replace(/\*\*/g, "")}
        </div>
      );
    }

    if (line.match(/^[✅⚠️❌]/)) {
      const isGood = line.startsWith("✅");
      const isWarn = line.startsWith("⚠️");
      const bg = isGood ? "rgba(39,174,96,.07)" : isWarn ? "rgba(232,201,107,.1)" : "rgba(231,76,60,.07)";
      const border = isGood ? "#27ae60" : isWarn ? "#e8c96b" : "#e74c3c";
      return (
        <div key={i} style={{ marginBottom: 10, padding: "10px 14px", background: bg, borderLeft: `3px solid ${border}`, borderRadius: 4, fontSize: 15, lineHeight: 1.65, color: "#0c1c2e", textAlign: "left" }}>
          {line}
        </div>
      );
    }

    if (line.includes("Replace:") || (line.includes("→") && line.includes("«"))) {
      return (
        <div key={i} style={{ marginBottom: 8, padding: "8px 14px", background: "rgba(12,28,46,.04)", borderRadius: 4, fontSize: 14, fontFamily: "monospace", color: "#0c1c2e", lineHeight: 1.6, textAlign: "left" }}>
          {line}
        </div>
      );
    }

    const parts = line.split(/(\*\*.*?\*\*)/g);
    return (
      <div key={i} style={{ fontSize: 15, lineHeight: 1.75, color: "rgba(12,28,46,.78)", marginBottom: 3, textAlign: "left" }}>
        {parts.map((p, j) => (p.startsWith("**") && p.endsWith("**") ? <strong key={j} style={{ color: "#0c1c2e" }}>{p.slice(2, -2)}</strong> : p))}
      </div>
    );
  });
}

export default function WritingTestBase({ testNumber, tasks }) {
  const [started, setStarted] = useState(false);
  const [isTimedMode, setIsTimedMode] = useState(true);
  const [activeTab, setActiveTab] = useState(0);
  const [texts, setTexts] = useState({ 0: "", 1: "", 2: "", 3: "" });
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [finished, setFinished] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const timerRef = useRef(null);
  const feedbackRef = useRef(null);
  const finishedRef = useRef(false);
  const textsRef = useRef(texts);
  const timeLeftRef = useRef(TOTAL_TIME);

  useEffect(() => {
    textsRef.current = texts;
  }, [texts]);
  useEffect(() => {
    timeLeftRef.current = timeLeft;
  }, [timeLeft]);
  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  const startTest = (timed) => {
    setIsTimedMode(timed);
    setStarted(true);
    if (timed) {
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearInterval(timerRef.current);
            if (!finishedRef.current) triggerFinish();
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
  };

  const triggerFinish = () => handleFinish(textsRef.current, timeLeftRef.current);

  const handleFinish = async (currentTexts, currentTimeLeft) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearInterval(timerRef.current);
    setFinished(true);
    setLoading(true);

    setTimeout(() => {
      feedbackRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 300);

    const allTasks = tasks.map((t, i) => ({
      index: i,
      type: t.type,
      prompt: t.prompt,
      response: (currentTexts[i] || "").trim(),
    }));

    const hasAnyResponse = allTasks.some((t) => t.response.length > 0);
    if (!hasAnyResponse) {
      setFeedback({ error: "No responses were submitted for any task." });
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tasks: allTasks }),
      });

      const data = await response.json();

      if (!response.ok) {
        setFeedback({ error: data.error || "Could not connect to the AI evaluator." });
        setLoading(false);
        return;
      }

      setFeedback({ raw: data.feedback });
      generateDownload(currentTexts, data.feedback, isTimedMode ? TOTAL_TIME - currentTimeLeft : null);

      const parsed = parseWritingScore(data.feedback);
      if (parsed) {
        saveTestResult({
          module: "writing",
          testNumber,
          scoreRaw: parsed.scoreRaw,
          scoreTotal: parsed.scoreTotal,
          percentage: parsed.scoreRaw,
          cefrLevel: parsed.cefrLevel,
          questionDetails: { responses: allTasks },
          durationSeconds: isTimedMode ? TOTAL_TIME - currentTimeLeft : null,
        });
      }
    } catch (err) {
      setFeedback({ error: "Connection error. Please try again." });
    }
    setLoading(false);
  };

  const onClickFinish = () => {
    if (finished || loading) return;
    if (window.confirm("Are you sure you want to finish? You won't be able to edit your answers after submitting.")) {
      handleFinish(textsRef.current, timeLeftRef.current);
    }
  };

  const generateDownload = (currentTexts, feedbackText, timeSpentSecs) => {
    let content = `=======================================\n`;
    content += `   MET STARTERS WRITING — TEST ${testNumber}\n`;
    content += `=======================================\n\n`;
    if (timeSpentSecs !== null) {
      const mins = Math.floor(timeSpentSecs / 60);
      const secs = timeSpentSecs % 60;
      content += `TIME SPENT: ${mins} minutes and ${secs} seconds\n\n`;
    } else {
      content += `MODE: Free practice (untimed)\n\n`;
    }
    tasks.forEach((t, i) => {
      const txt = currentTexts[i] || "";
      content += `---------------------------------------\n`;
      content += ` TASK ${i + 1}\n`;
      content += ` Prompt: ${t.prompt}\n`;
      content += ` Word Count: ${wordCount(txt)}\n`;
      content += `---------------------------------------\n`;
      content += `Student's Response:\n${txt || "(No response submitted)"}\n\n`;
    });
    content += `=======================================\n`;
    content += `ESY Starters Writing Coach — AI FEEDBACK\n`;
    content += `=======================================\n\n`;
    content += feedbackText;
    content += `\n\n=======================================\nEnd of Submission.\n`;

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Test${testNumber}_Writing_Answers.txt`;
    document.body.appendChild(a);
    a.click();
    URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const timerWarning = isTimedMode && timeLeft <= 300;

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", maxWidth: 1000, margin: "auto" }}>
      <Link to="/writing" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#0c1c2e", textDecoration: "none", fontWeight: "bold", fontSize: 14, margin: "0 0 12px 4px" }}>
        ← Back to menu
      </Link>

      <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0 15px 40px rgba(0,0,0,0.1)", border: "1px solid #e0e6ed", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <style>{`
          @keyframes writing-spin { to { transform: rotate(360deg); } }
          .writing-textarea::placeholder { color: #aab0bc; opacity: 1; }
        `}</style>

        {!started && (
          <div style={{ padding: "60px 40px", textAlign: "center", background: "#f8f9fa", minHeight: 450, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
            <h1 style={{ color: "#0c1c2e", fontSize: 32, marginBottom: 10 }}>Starters Writing Practice: Test {testNumber}</h1>
            <p style={{ color: "#7f8c8d", fontSize: 18, maxWidth: 600, marginBottom: 40, lineHeight: 1.6 }}>
              You will complete 4 tasks. In the real exam, you have 45 minutes. Choose how you want to practice today:
            </p>
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center" }}>
              <button
                onClick={() => startTest(true)}
                style={{ background: "#e74c3c", color: "white", border: "none", padding: "18px 35px", borderRadius: 10, fontSize: 16, fontWeight: "bold", cursor: "pointer", boxShadow: "0 8px 15px rgba(231,76,60,0.3)" }}
              >
                ⏱️ TIMED MODE (45 MIN)
              </button>
              <button
                onClick={() => startTest(false)}
                style={{ background: "#0c1c2e", color: "#e8c96b", border: "2px solid #e8c96b", padding: "18px 35px", borderRadius: 10, fontSize: 16, fontWeight: "bold", cursor: "pointer" }}
              >
                📝 FREE PRACTICE (NO TIMER)
              </button>
            </div>
          </div>
        )}

        {started && (
          <>
            <div style={{ background: "#0c1c2e", color: "#fff", padding: "20px 30px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 15 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>MET STARTERS WRITING: TEST {testNumber}</h2>
                <span style={{ fontSize: 13, color: "rgba(255,255,255,.5)" }}>{tasks.length} Tasks</span>
              </div>
              <div style={{ background: "rgba(255,255,255,.08)", padding: "10px 28px", borderRadius: 8, border: `1px solid ${timerWarning ? "#e8c96b" : "rgba(255,255,255,.15)"}`, textAlign: "center", minWidth: 120 }}>
                <span style={{ fontSize: 12, textTransform: "uppercase", display: "block", color: "rgba(255,255,255,.45)" }}>{isTimedMode ? "Time Remaining" : "Mode"}</span>
                <div style={{ fontSize: isTimedMode ? 24 : 20, fontWeight: 700, fontFamily: "monospace", color: timerWarning ? "#e8c96b" : "#fff" }}>
                  {isTimedMode ? `${pad(mins)}:${pad(secs)}` : "FREE"}
                </div>
              </div>
            </div>

            <div style={{ display: "flex", background: "#f1f2f6", borderBottom: "1px solid #e0e6ed", flexWrap: "wrap" }}>
              {tasks.map((t, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(i)}
                  style={{
                    flex: 1,
                    minWidth: 80,
                    padding: 15,
                    border: "none",
                    borderRight: "1px solid #dfe6e9",
                    borderBottom: `3px solid ${activeTab === i ? "#0c1c2e" : "transparent"}`,
                    background: activeTab === i ? "#fff" : "#f1f2f6",
                    color: activeTab === i ? "#0c1c2e" : "#7f8c8d",
                    cursor: "pointer",
                    fontWeight: "bold",
                    fontSize: 15,
                    fontFamily: "inherit",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  TASK {i + 1}
                  {texts[i]?.trim() && <span style={{ width: 8, height: 8, borderRadius: "50%", background: finished ? "#e8c96b" : "#27ae60", flexShrink: 0 }} />}
                </button>
              ))}
            </div>

            <div style={{ padding: 30, background: "#fafafa" }}>
              {tasks.map((t, i) => (
                <div key={i} style={{ display: activeTab === i ? "block" : "none" }}>
                  <div style={{ background: "#e8f4f8", borderLeft: "5px solid #0c1c2e", padding: "20px 24px", borderRadius: 4, marginBottom: 20, color: "#2c3e50", fontSize: 16, lineHeight: 1.65 }}>
                    <strong style={{ fontSize: 16 }}>{t.type === "extended" ? "Task 4 (Extended Response)" : `Task ${i + 1} (Short Question)`}</strong>
                    <br />
                    <br />
                    {t.prompt}
                  </div>
                  <textarea
                    value={texts[i]}
                    onChange={(e) => !finished && setTexts((prev) => ({ ...prev, [i]: e.target.value }))}
                    readOnly={finished}
                    className="writing-textarea"
                    spellCheck={false}
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    placeholder={`Start typing your response for Task ${i + 1} here...`}
                    style={{
                      width: "100%",
                      height: 280,
                      padding: 20,
                      border: "1px solid #bdc3c7",
                      borderRadius: 8,
                      fontFamily: "'Segoe UI', sans-serif",
                      fontSize: 16,
                      lineHeight: 1.6,
                      resize: "vertical",
                      boxSizing: "border-box",
                      background: finished ? "#f1f2f6" : "#ffffff",
                      color: "#2c3e50",
                      cursor: finished ? "default" : "text",
                      outline: "none",
                    }}
                  />
                  <div style={{ textAlign: "right", marginTop: 10, fontSize: 14, color: "#7f8c8d" }}>
                    Word count: <strong style={{ color: "#0c1c2e" }}>{wordCount(texts[i])}</strong>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ padding: "20px 30px", background: "#e0e6ed", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 15 }}>
              <span style={{ fontSize: 14, color: "#2c3e50" }}>
                {finished ? "✅ Submitted — scroll down to see your ESY feedback." : "You can navigate between tabs. Your text will not be deleted."}
              </span>
              <button
                onClick={onClickFinish}
                disabled={finished || loading}
                style={{
                  background: finished ? "#95a5a6" : "#0c1c2e",
                  color: finished ? "#fff" : "#e8c96b",
                  border: `2px solid ${finished ? "transparent" : "#e8c96b"}`,
                  padding: "12px 30px",
                  borderRadius: 8,
                  fontWeight: "bold",
                  fontSize: 16,
                  cursor: finished ? "not-allowed" : "pointer",
                  opacity: loading ? 0.7 : 1,
                }}
              >
                {loading ? "⏳ ESY Coach is reviewing..." : finished ? "PRACTICE COMPLETED" : "✦ CHECK MY WRITING"}
              </button>
            </div>

            {(loading || feedback) && (
              <div ref={feedbackRef}>
                <div style={{ background: "#0c1c2e", padding: "18px 30px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 9, height: 9, borderRadius: "50%", background: "#e8c96b" }} />
                    <span style={{ color: "#fff", fontWeight: 600, fontSize: 15, letterSpacing: ".06em", textTransform: "uppercase" }}>ESY Starters Writing Coach</span>
                  </div>
                  {!loading && feedback?.raw && (
                    <span style={{ fontSize: 13, color: "rgba(255,255,255,.4)" }}>Use the TASK tabs above to compare your writing</span>
                  )}
                </div>

                <div style={{ padding: "28px 30px", minHeight: 200, maxHeight: 560, overflowY: "auto", background: "#fff" }}>
                  {loading && (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 180, gap: 18 }}>
                      <div style={{ width: 40, height: 40, border: "3px solid #e8c96b", borderTop: "3px solid transparent", borderRadius: "50%", animation: "writing-spin 1s linear infinite" }} />
                      <p style={{ color: "rgba(12,28,46,.4)", fontSize: 15, margin: 0 }}>ESY Coach is reviewing all your tasks…</p>
                    </div>
                  )}
                  {!loading && feedback?.error && (
                    <div style={{ color: "#c0392b", fontSize: 15, background: "#fff0f0", border: "1px solid rgba(220,50,50,.15)", borderRadius: 6, padding: "14px 18px" }}>{feedback.error}</div>
                  )}
                  {!loading && feedback?.raw && <div style={{ textAlign: "left" }}>{renderFeedback(feedback.raw)}</div>}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
