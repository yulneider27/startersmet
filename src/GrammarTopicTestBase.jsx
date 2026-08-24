import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import saveTestResult from "./lib/saveTestResult";

// Shared logic for every "Grammar by Topic" test (6 units, one per grammar
// point: presente simple, pasado simple, futuro con will, going to, modal
// verbs, connectors). This is a sibling of GrammarTestBase.jsx, NOT a
// replacement — the original 20 level blocks keep using GrammarTestBase.jsx
// untouched. The only real difference from GrammarTestBase.jsx is the
// "explain" panel shown under each question once the test is finished, so
// students get a short reason for the correct answer, not just a highlight.
// Each grammarTopicN.jsx wrapper just passes topicNumber/title/timeLimitSeconds/questions here.
// Never edit test logic in a wrapper file — changes go here.

export default function GrammarTopicTestBase({ topicNumber, title, timeLimitSeconds, questions }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [userAns, setUserAns] = useState({});
  const [isFinished, setIsFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timeLimitSeconds);

  const timerRef = useRef(null);
  const isFinishedRef = useRef(false);

  useEffect(() => {
    isFinishedRef.current = isFinished;
  }, [isFinished]);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      if (isFinishedRef.current) return;
      setTimeLeft((prev) => {
        if (prev <= 1) {
          finishExam(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const calculateScore = (answers) => {
    let score = 0;
    questions.forEach((question, index) => {
      if (answers[index] === question.ans) score++;
    });
    return score;
  };

  const finishExam = (timeExpired, answersOverride) => {
    if (isFinishedRef.current) return;
    const answers = answersOverride || userAns;

    if (!timeExpired) {
      const confirmFinish = window.confirm(
        "Are you sure you want to finish this section? You will not be able to change your answers after submitting."
      );
      if (!confirmFinish) return;
    }

    clearInterval(timerRef.current);
    isFinishedRef.current = true;
    setIsFinished(true);

    const score = calculateScore(answers);

    saveTestResult({
      module: "grammar_topics",
      testNumber: topicNumber,
      scoreRaw: score,
      scoreTotal: questions.length,
      percentage: Math.round((score / questions.length) * 100),
      questionDetails: { userAnswers: answers },
      durationSeconds: timeLimitSeconds - timeLeft,
    });

    const finalMessage = timeExpired
      ? `Time's up! You scored ${score} out of ${questions.length}.\n\nYou can now review your answers.`
      : `Exam completed! You scored ${score} out of ${questions.length}.\n\nYou can now review your answers.`;
    window.alert(finalMessage);
  };

  const selectOption = (optionIndex) => {
    if (isFinished) return;
    setUserAns((prev) => ({ ...prev, [currentQ]: optionIndex }));
  };

  const goTo = (index) => setCurrentQ(index);
  const next = () => setCurrentQ((q) => Math.min(q + 1, questions.length - 1));
  const prev = () => setCurrentQ((q) => Math.max(q - 1, 0));

  const formatTime = (t) => {
    const safe = Math.max(t, 0);
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return `${mins}:${secs < 10 ? "0" + secs : secs}`;
  };

  const score = isFinished ? calculateScore(userAns) : null;
  const data = questions[currentQ];
  const selected = userAns[currentQ];

  return (
    <div style={{ fontFamily: "'Segoe UI', Arial, sans-serif", maxWidth: 1100, margin: "auto" }}>
      <Link
        to="/grammar/topics"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          color: "#2c3e50",
          textDecoration: "none",
          fontWeight: "bold",
          fontSize: 14,
          margin: "0 0 12px 4px",
        }}
      >
        ← Back to topics
      </Link>

      <div
        style={{
          background: "#ffffff",
          borderRadius: 14,
          boxShadow: "0 15px 40px rgba(0,0,0,0.10)",
          border: "1px solid #e0e6ed",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <style>{`
          .grammar-opt:hover { background: #f8f9fa; border-color: #bdc3c7; }
          .grammar-nav-btn:hover:not(:disabled) { background: #ecf0f1; }
          .grammar-nav-btn:disabled { opacity: .35; cursor: not-allowed; }
          .grammar-p-btn:hover { background: #f1f2f6; border-color: #bdc3c7; }
          .grammar-finish-btn:hover:not(:disabled) { background: #219150; }
          .grammar-finish-btn:disabled { background: #95a5a6; cursor: not-allowed; }
          @media (max-width: 768px) {
            .grammar-layout { flex-direction: column !important; min-height: auto !important; }
            .grammar-question-panel { padding: 25px 18px !important; border-right: none !important; border-bottom: 1px solid #e0e6ed; }
            .grammar-side-panel { width: 100% !important; box-sizing: border-box; }
            .grammar-palette-grid { grid-template-columns: repeat(5, 1fr) !important; }
            .grammar-nav-row { flex-direction: column !important; }
            .grammar-nav-row button { width: 100%; }
          }
        `}</style>

        <div
          style={{
            background: "#2c3e50",
            color: "#ffffff",
            padding: "16px 30px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 20,
            flexWrap: "wrap",
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: 18, letterSpacing: 1, lineHeight: 1.3 }}>{title}</h2>
            <span style={{ fontSize: 12, opacity: 0.75 }}>{questions.length} Questions | Computer-Based Format</span>
          </div>
          <div
            style={{
              background: "rgba(255,255,255,0.1)",
              padding: "8px 20px",
              borderRadius: 8,
              border: "1px solid rgba(255,255,255,0.2)",
              minWidth: 110,
              textAlign: "center",
            }}
          >
            <span style={{ fontSize: 11, textTransform: "uppercase", display: "block", marginBottom: 2 }}>Time Left</span>
            <div style={{ fontSize: 21, fontWeight: 700, fontFamily: "monospace" }}>{formatTime(timeLeft)}</div>
          </div>
        </div>

        <div className="grammar-layout" style={{ display: "flex", minHeight: 550 }}>
          <div
            className="grammar-question-panel"
            style={{ flex: 1, minWidth: 0, padding: 40, overflowY: "auto", background: "#f8f9fa", borderRight: "1px solid #e0e6ed", display: "flex", flexDirection: "column" }}
          >
            <div style={{ flexGrow: 1 }}>
              <h3 style={{ color: "#2c3e50", margin: "0 0 30px 0", fontSize: 18, lineHeight: 1.5 }}>{data.q}</h3>

              <div>
                {data.options.map((optionText, optionIndex) => {
                  let bg = "#ffffff";
                  let border = "1px solid #e0e6ed";
                  let fontWeight = "normal";

                  if (isFinished) {
                    if (optionIndex === data.ans) {
                      bg = "#eaffea";
                      border = selected === undefined ? "2px dashed #e67e22" : "2px solid #27ae60";
                      fontWeight = 700;
                      if (selected === undefined) bg = "#fffaf0";
                    } else if (selected === optionIndex) {
                      bg = "#fdedec";
                      border = "2px solid #c0392b";
                    }
                  }

                  return (
                    <label
                      key={optionIndex}
                      className="grammar-opt"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        padding: 15,
                        marginBottom: 10,
                        background: bg,
                        border,
                        borderRadius: 9,
                        cursor: isFinished ? "default" : "pointer",
                        transition: "0.2s",
                        lineHeight: 1.4,
                        fontWeight,
                      }}
                    >
                      <input
                        type="radio"
                        name={`grammar-topic-${topicNumber}-q-${currentQ}`}
                        checked={selected === optionIndex}
                        disabled={isFinished}
                        onChange={() => selectOption(optionIndex)}
                        style={{ marginRight: 15, transform: "scale(1.2)", flexShrink: 0 }}
                      />
                      {optionText}
                    </label>
                  );
                })}
              </div>

              {isFinished && (
                <div style={{ fontWeight: 700, marginTop: 15, lineHeight: 1.4, color: selected === undefined ? "#d35400" : selected === data.ans ? "#27ae60" : "#c0392b" }}>
                  {selected === undefined
                    ? "⚠ You missed this question. The highlighted answer is correct."
                    : selected === data.ans
                    ? "✔ Correct!"
                    : "✘ Incorrect. Review the highlighted correct answer."}
                </div>
              )}

              {isFinished && data.explain && (
                <div
                  style={{
                    marginTop: 14,
                    padding: "14px 16px",
                    background: "#eef6fb",
                    border: "1px solid #d3e6f0",
                    borderRadius: 9,
                    display: "flex",
                    gap: 10,
                    alignItems: "flex-start",
                  }}
                >
                  <span style={{ fontSize: 16, lineHeight: 1.4 }}>💡</span>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#2c3e50", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>
                      Why?
                    </div>
                    <div style={{ fontSize: 13.5, color: "#34495e", lineHeight: 1.55 }}>{data.explain}</div>
                  </div>
                </div>
              )}
            </div>

            <div className="grammar-nav-row" style={{ marginTop: 20, display: "flex", justifyContent: "space-between", gap: 12, borderTop: "1px solid #e0e6ed", paddingTop: 20 }}>
              <button
                type="button"
                className="grammar-nav-btn"
                onClick={prev}
                disabled={currentQ === 0}
                style={{ padding: "10px 20px", background: "#ffffff", border: "1px solid #bdc3c7", borderRadius: 7, fontWeight: 600, color: "#2c3e50", cursor: "pointer" }}
              >
                ← Previous
              </button>
              <button
                type="button"
                className="grammar-nav-btn"
                onClick={next}
                disabled={currentQ === questions.length - 1}
                style={{ padding: "10px 20px", background: "#ffffff", border: "1px solid #bdc3c7", borderRadius: 7, fontWeight: 600, color: "#2c3e50", cursor: "pointer" }}
              >
                Next →
              </button>
            </div>
          </div>

          <div className="grammar-side-panel" style={{ width: 280, background: "#ffffff", padding: 20, display: "flex", flexDirection: "column", overflowY: "auto" }}>
            <h4 style={{ margin: "0 0 15px 0", color: "#7f8c8d", fontSize: 13, textTransform: "uppercase", borderBottom: "2px solid #ecf0f1", paddingBottom: 10 }}>
              Question Navigator
            </h4>

            <div className="grammar-palette-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
              {questions.map((question, index) => {
                let style = { background: "#ffffff", border: "1px solid #dfe6e9", color: "#7f8c8d" };

                if (index === currentQ) {
                  style = { background: "#ebf5fb", border: "2px solid #3498db", color: "#3498db" };
                }

                if (isFinished) {
                  if (userAns[index] === undefined) {
                    style = { background: "#e67e22", color: "#fff", border: "1px solid #d35400" };
                  } else if (userAns[index] === question.ans) {
                    style = { background: "#27ae60", color: "#fff", border: "1px solid #219150" };
                  } else {
                    style = { background: "#c0392b", color: "#fff", border: "1px solid #a93226" };
                  }
                } else if (userAns[index] !== undefined) {
                  style = { background: "#34495e", color: "#fff", border: "1px solid #2c3e50" };
                }

                return (
                  <button
                    key={index}
                    type="button"
                    className="grammar-p-btn"
                    onClick={() => goTo(index)}
                    style={{
                      width: "100%",
                      aspectRatio: "1",
                      borderRadius: 7,
                      cursor: "pointer",
                      fontWeight: 700,
                      fontSize: 14,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      ...style,
                    }}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>

            {isFinished && (
              <div style={{ marginTop: 20, padding: 15, background: "#f1f2f6", borderRadius: 9, textAlign: "center" }}>
                <div style={{ fontSize: 12, color: "#7f8c8d", marginBottom: 5 }}>FINAL SCORE</div>
                <div style={{ fontSize: 28, fontWeight: 800, color: "#2c3e50" }}>
                  {score} / {questions.length}
                </div>
                <div style={{ fontSize: 11, marginTop: 5, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 8 }}>
                  <span style={{ color: "#27ae60", fontWeight: 700 }}>● Correct</span>
                  <span style={{ color: "#c0392b", fontWeight: 700 }}>● Wrong</span>
                  <span style={{ color: "#e67e22", fontWeight: 700 }}>● Missed</span>
                </div>
              </div>
            )}

            <div style={{ marginTop: "auto", paddingTop: 20 }}>
              <button
                type="button"
                className="grammar-finish-btn"
                onClick={() => finishExam(false)}
                disabled={isFinished}
                style={{ width: "100%", background: "#27ae60", color: "#ffffff", border: "none", padding: 13, borderRadius: 7, fontWeight: 800, cursor: "pointer" }}
              >
                {isFinished ? "EXAM COMPLETED (REVIEW MODE)" : "FINISH SECTION"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
