import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import saveTestResult from "./lib/saveTestResult";

// Shared logic for every Writing test (see master doc §4 — "base + config").
// Each writingN.jsx wrapper just passes testNumber/tasks here.
// Unlike the old landing pages, the student never leaves the software or
// touches ChatGPT manually — finishing the test calls /api/review.js, which
// grades it with OpenAI on the server (master doc §9.1).

const TOTAL_TIME = 2700; // 45 minutes

export default function WritingTestBase({ testNumber, tasks }) {
  const [started, setStarted] = useState(false);
  const [isTimedMode, setIsTimedMode] = useState(true);
  const [currentTask, setCurrentTask] = useState(0);
  const [responses, setResponses] = useState({ 0: "", 1: "", 2: "", 3: "" });
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [finished, setFinished] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const timerRef = useRef(null);
  const finishedRef = useRef(false);

  useEffect(() => {
    finishedRef.current = finished;
  }, [finished]);

  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  const startTest = (timed) => {
    setIsTimedMode(timed);
    setStarted(true);
    if (timed) {
      timerRef.current = setInterval(() => {
        if (finishedRef.current) return;
        setTimeLeft((prev) => {
          if (prev <= 1) {
            finishTest(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
  };

  const formatTime = (t) => {
    const m = Math.floor(t / 60);
    const s = t % 60;
    return `${m}:${s < 10 ? "0" + s : s}`;
  };

  const wordCount = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).filter(Boolean).length;
  };

  const updateResponse = (index, text) => {
    if (finished) return;
    setResponses((prev) => ({ ...prev, [index]: text }));
  };

  const finishTest = async (timeExpired) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearInterval(timerRef.current);
    setFinished(true);
    setSubmitting(true);
    setError(null);

    const payloadTasks = tasks.map((t, i) => ({
      type: t.type,
      prompt: t.prompt,
      response: responses[i] || "",
    }));

    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tasks: payloadTasks }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "The AI evaluator is unavailable right now.");
      }

      const data = await res.json();
      setResult(data);

      // Master doc §7.5: only save a score if the model's output parsed
      // cleanly. A failed parse should never write a broken score.
      if (data.estimatedScore !== null && data.estimatedScore !== undefined) {
        saveTestResult({
          module: "writing",
          testNumber,
          scoreRaw: data.estimatedScore,
          scoreTotal: 100,
          percentage: data.estimatedScore,
          cefrLevel: data.cefrBand,
          questionDetails: { responses: payloadTasks },
          durationSeconds: isTimedMode ? TOTAL_TIME - timeLeft : null,
        });
      }
    } catch (err) {
      setError(err.message || "Something went wrong while grading your test.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleFinishClick = () => {
    if (window.confirm("Are you sure you want to finish? You won't be able to edit your answers after submitting.")) {
      finishTest(false);
    }
  };

  const task = tasks[currentTask];
  const timeIsLow = isTimedMode && timeLeft <= 300 && timeLeft > 0;

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", maxWidth: 1000, margin: "auto" }}>
      <Link
        to="/writing"
        style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#2b2b52", textDecoration: "none", fontWeight: "bold", fontSize: 14, margin: "0 0 12px 4px" }}
      >
        ← Back to menu
      </Link>

      <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0 15px 40px rgba(0,0,0,0.1)", border: "1px solid #e0e6ed", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <style>{`
          .writing-tab { flex: 1; min-width: 80px; padding: 15px; border: none; background: #f1f2f6; color: #7f8c8d; cursor: pointer; font-weight: bold; font-size: 15px; transition: 0.3s; border-right: 1px solid #dfe6e9; border-bottom: 3px solid transparent; }
          .writing-tab:hover { background: #e0e6ed; }
          .writing-tab.active { background: white; color: #2b2b52; border-bottom: 3px solid #2b2b52; }
          .writing-area:focus { outline: none; border-color: #3498db; box-shadow: 0 0 8px rgba(52,152,219,0.2); }
          @media (max-width: 600px) {
            .writing-tab { padding: 12px 5px; font-size: 13px; }
          }
        `}</style>

        {!started && (
          <div style={{ padding: "60px 40px", textAlign: "center", background: "#f8f9fa", minHeight: 450, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
            <h1 style={{ color: "#2b2b52", fontSize: 32, marginBottom: 10 }}>Starters Writing Practice: Test {testNumber}</h1>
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
                style={{ background: "#4a90e2", color: "white", border: "none", padding: "18px 35px", borderRadius: 10, fontSize: 16, fontWeight: "bold", cursor: "pointer", boxShadow: "0 8px 15px rgba(74,144,226,0.3)" }}
              >
                📝 FREE PRACTICE (NO TIMER)
              </button>
            </div>
          </div>
        )}

        {started && (
          <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
            <div style={{ background: "#2b2b52", color: "white", padding: "20px 30px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 15 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: 20, letterSpacing: 1 }}>MET STARTERS WRITING: TEST {testNumber}</h2>
                <span style={{ fontSize: 13, opacity: 0.8 }}>4 Tasks</span>
              </div>
              <div style={{ background: "rgba(255,255,255,0.1)", padding: "8px 25px", borderRadius: 6, border: "1px solid rgba(255,255,255,0.2)", textAlign: "center", minWidth: 120 }}>
                <span style={{ fontSize: 11, textTransform: "uppercase", display: "block" }}>{isTimedMode ? "Time Remaining" : "Mode"}</span>
                <div style={{ fontSize: isTimedMode ? 24 : 20, fontWeight: "bold", fontFamily: "monospace", color: timeIsLow ? "#e74c3c" : "white" }}>
                  {isTimedMode ? formatTime(timeLeft) : "FREE"}
                </div>
              </div>
            </div>

            <div style={{ display: "flex", background: "#f1f2f6", borderBottom: "1px solid #e0e6ed", flexWrap: "wrap" }}>
              {tasks.map((t, i) => (
                <button key={i} className={i === currentTask ? "writing-tab active" : "writing-tab"} onClick={() => setCurrentTask(i)}>
                  TASK {i + 1}
                </button>
              ))}
            </div>

            <div style={{ padding: 30, background: "#fafafa", minHeight: 400 }}>
              {!finished && (
                <div>
                  <div style={{ background: "#e8f4f8", borderLeft: "5px solid #3498db", padding: 20, borderRadius: 4, marginBottom: 20, color: "#2c3e50", fontSize: 16, lineHeight: 1.6 }}>
                    <strong style={{ fontSize: 16 }}>{task.type === "extended" ? "Task 4 (Extended Response)" : `Task ${currentTask + 1} (Short Question)`}</strong>
                    <br />
                    <br />
                    {task.prompt}
                  </div>
                  <textarea
                    value={responses[currentTask]}
                    onChange={(e) => updateResponse(currentTask, e.target.value)}
                    className="writing-area"
                    spellCheck={false}
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    placeholder={`Start typing your response for Task ${currentTask + 1} here...`}
                    style={{ width: "100%", height: 280, padding: 20, border: "1px solid #bdc3c7", borderRadius: 8, fontFamily: "'Segoe UI', sans-serif", fontSize: 16, lineHeight: 1.6, resize: "vertical", boxSizing: "border-box", color: "#2c3e50", background: "#ffffff" }}
                  />
                  <div style={{ textAlign: "right", marginTop: 10, fontSize: 14, color: "#7f8c8d" }}>
                    Word count: <span style={{ fontWeight: "bold", color: "#2b2b52" }}>{wordCount(responses[currentTask])}</span>
                  </div>
                </div>
              )}

              {finished && (
                <div>
                  <div style={{ background: "#e8f4f8", borderLeft: "5px solid #3498db", padding: 20, borderRadius: 4, marginBottom: 20, color: "#2c3e50", fontSize: 16, lineHeight: 1.6, opacity: 0.85 }}>
                    <strong style={{ fontSize: 16 }}>{task.type === "extended" ? "Task 4 (Extended Response)" : `Task ${currentTask + 1} (Short Question)`}</strong>
                    <br />
                    <br />
                    {task.prompt}
                  </div>
                  <div style={{ width: "100%", minHeight: 280, padding: 20, border: "1px solid #dfe6e9", borderRadius: 8, background: "#f1f2f6", color: "#34495e", fontSize: 16, lineHeight: 1.6, whiteSpace: "pre-wrap" }}>
                    {responses[currentTask] || "(No response provided)"}
                  </div>

                  <div style={{ marginTop: 30, background: "#e8f4f8", padding: 25, borderRadius: 8, borderLeft: "5px solid #27ae60", boxShadow: "0 4px 15px rgba(0,0,0,0.05)" }}>
                    {submitting && (
                      <p style={{ margin: 0, color: "#2c3e50", fontSize: 16 }}>⏳ Grading your test with AI, this takes a few seconds...</p>
                    )}

                    {!submitting && error && (
                      <div>
                        <p style={{ margin: 0, color: "#c0392b", fontWeight: "bold" }}>⚠ {error}</p>
                        <button
                          onClick={() => finishTest(false)}
                          style={{ marginTop: 15, background: "#4a90e2", color: "white", border: "none", padding: "10px 20px", borderRadius: 6, fontWeight: "bold", cursor: "pointer" }}
                        >
                          Try Again
                        </button>
                      </div>
                    )}

                    {!submitting && !error && result && (
                      <div>
                        <h3 style={{ marginTop: 0, color: "#2b2b52", fontSize: 20 }}>🎉 Here's your feedback</h3>
                        {result.estimatedScore !== null && result.estimatedScore !== undefined && (
                          <div style={{ display: "flex", gap: 20, marginBottom: 15, flexWrap: "wrap" }}>
                            <div style={{ background: "white", padding: "10px 20px", borderRadius: 8, border: "1px solid #dfe6e9" }}>
                              <div style={{ fontSize: 11, color: "#7f8c8d", textTransform: "uppercase" }}>Estimated Score</div>
                              <div style={{ fontSize: 22, fontWeight: "bold", color: "#2b2b52" }}>{result.estimatedScore}/100</div>
                            </div>
                            <div style={{ background: "white", padding: "10px 20px", borderRadius: 8, border: "1px solid #dfe6e9" }}>
                              <div style={{ fontSize: 11, color: "#7f8c8d", textTransform: "uppercase" }}>CEFR Band</div>
                              <div style={{ fontSize: 22, fontWeight: "bold", color: "#2b2b52" }}>{result.cefrBand}</div>
                            </div>
                          </div>
                        )}
                        <p style={{ color: "#2c3e50", fontSize: 16, lineHeight: 1.7, whiteSpace: "pre-wrap", margin: 0 }}>{result.feedbackText}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div style={{ padding: "20px 30px", background: "#e0e6ed", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 15 }}>
              <span style={{ fontSize: 14, color: "#2c3e50" }}>
                {finished ? "Practice finished. Feedback is above." : "You can navigate between tabs. Your text will not be deleted."}
              </span>
              <button
                onClick={handleFinishClick}
                disabled={finished}
                style={{
                  background: finished ? "#95a5a6" : "#27ae60",
                  color: "white",
                  border: "none",
                  padding: "12px 30px",
                  borderRadius: 6,
                  fontWeight: "bold",
                  fontSize: 16,
                  cursor: finished ? "not-allowed" : "pointer",
                  boxShadow: finished ? "none" : "0 5px 15px rgba(39,174,96,0.3)",
                }}
              >
                {finished ? "PRACTICE COMPLETED" : "FINISH & GET FEEDBACK"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
