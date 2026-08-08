import { useState, useRef, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import saveTestResult from "./lib/saveTestResult";

// Shared logic for every Speaking test (see master doc §4 — "base + config").
// Each speakingN.jsx wrapper just passes testNumber/theme/questions here.
// Never edit test logic in a wrapper file — changes go here.

const MAX_TIME = 60; // seconds per question

function formatTime(t) {
  const mins = Math.floor(t / 60);
  const secs = t % 60;
  return `0${mins}:${secs < 10 ? "0" + secs : secs}`;
}

export default function SpeakingTestBase({ testNumber, theme, questions }) {
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [timeLeft, setTimeLeft] = useState(MAX_TIME);
  const [savedAudios, setSavedAudios] = useState({ 0: null, 1: null, 2: null });
  const [audioExt, setAudioExt] = useState({ 0: "mp4", 1: "mp4", 2: "mp4" });
  const [micError, setMicError] = useState(false);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const timerRef = useRef(null);

  // Refs mirror state that's read inside the setInterval / MediaRecorder
  // closures, which otherwise capture stale values.
  const isPausedRef = useRef(false);
  const isRecordingRef = useRef(false);
  const currentQRef = useRef(0);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);
  useEffect(() => {
    isRecordingRef.current = isRecording;
  }, [isRecording]);
  useEffect(() => {
    currentQRef.current = currentQ;
  }, [currentQ]);

  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  const requestMicAccess = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        const mimeType = recorder.mimeType || "audio/mp4";
        const ext = mimeType.includes("webm") ? "webm" : "mp4";
        const blob = new Blob(audioChunksRef.current, { type: mimeType });
        const url = URL.createObjectURL(blob);
        const qIndex = currentQRef.current;
        setAudioExt((prev) => ({ ...prev, [qIndex]: ext }));
        setSavedAudios((prev) => ({ ...prev, [qIndex]: url }));
      };

      mediaRecorderRef.current = recorder;
    } catch (err) {
      setMicError(true);
    }
  }, []);

  const startTest = () => {
    setStarted(true);
    requestMicAccess();
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
    clearInterval(timerRef.current);
    setIsRecording(false);
    setIsPaused(false);
  };

  const startTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      if (isPausedRef.current) return;
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          if (isRecordingRef.current) stopRecording();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const toggleRecording = () => {
    if (!mediaRecorderRef.current) {
      alert("Microphone not ready. Please allow permissions.");
      return;
    }

    if (!isRecording) {
      audioChunksRef.current = [];
      setTimeLeft(MAX_TIME);
      setIsPaused(false);
      mediaRecorderRef.current.start(250);
      setIsRecording(true);
      startTimer();
    } else {
      stopRecording();
    }
  };

  const togglePause = () => {
    if (!isRecording || !mediaRecorderRef.current) return;

    if (mediaRecorderRef.current.state === "recording") {
      mediaRecorderRef.current.pause();
      setIsPaused(true);
    } else if (mediaRecorderRef.current.state === "paused") {
      mediaRecorderRef.current.resume();
      setIsPaused(false);
    }
  };

  const goToQuestion = (index) => {
    if (isRecording) {
      alert("Please stop your current recording before moving to another question.");
      return;
    }
    clearInterval(timerRef.current);
    setTimeLeft(MAX_TIME);
    setIsPaused(false);
    setCurrentQ(index);
  };

  const downloadCurrentAudio = () => {
    if (!savedAudios[currentQ]) return;
    const a = document.createElement("a");
    a.style.display = "none";
    a.href = savedAudios[currentQ];
    a.download = `Test${testNumber}_Speaking_Q${currentQ + 1}.${audioExt[currentQ]}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const finishPractice = () => {
    if (isRecording) {
      alert("Please stop your current recording before finishing the practice.");
      return;
    }
    setFinished(true);

    const answeredCount = Object.values(savedAudios).filter(Boolean).length;
    // Speaking has no AI score (§9.2) — this logs completion only. Whether
    // Speaking should write to test_results at all is still open (§7.5).
    saveTestResult({
      module: "speaking",
      testNumber,
      questionDetails: { answeredCount, totalQuestions: questions.length },
    });
  };

  const restart = () => {
    setFinished(false);
    setStarted(false);
    setCurrentQ(0);
    setIsRecording(false);
    setIsPaused(false);
    setTimeLeft(MAX_TIME);
    setSavedAudios({ 0: null, 1: null, 2: null });
    setAudioExt({ 0: "mp4", 1: "mp4", 2: "mp4" });
    audioChunksRef.current = [];
    mediaRecorderRef.current = null;
  };

  const q = questions[currentQ];
  const hasAudio = Boolean(savedAudios[currentQ]);
  const recordLabel = isRecording ? "STOP" : hasAudio ? "RE-RECORD" : "RECORD";
  const recordIcon = isRecording ? "⬛" : "🔴";
  const progressPct = ((MAX_TIME - timeLeft) / MAX_TIME) * 100;
  const timeIsLow = timeLeft <= 10 && timeLeft > 0;

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", maxWidth: 900, margin: "auto" }}>
      <Link
        to="/speaking"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          color: "#0c1c2e",
          textDecoration: "none",
          fontWeight: "bold",
          fontSize: 14,
          margin: "0 0 12px 4px",
        }}
      >
        ← Back to menu
      </Link>
      <div
        aria-label={theme ? `Speaking test ${testNumber}: ${theme}` : `Speaking test ${testNumber}`}
        style={{
          background: "#ffffff",
          borderRadius: 20,
          overflow: "hidden",
          boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
          border: "1px solid #e0e6ed",
        }}
      >
      <style>{`
        .nav-tab { flex: 1; padding: 15px; border: none; background: #f1f2f6; color: #7f8c8d; cursor: pointer; font-weight: bold; transition: 0.3s; border-right: 1px solid #e0e6ed; font-size: 16px; }
        .nav-tab:hover { background: #dfe6e9; }
        .nav-tab.active { background: white; color: #0c1c2e; border-bottom: 4px solid #e8c96b; }
        @keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.4; } 100% { opacity: 1; } }
        @media (max-width: 600px) {
          .mobile-padding { padding: 25px 15px !important; }
          .question-area h2 { font-size: 20px !important; margin-bottom: 10px !important; }
          .record-controls button { padding: 12px 20px !important; font-size: 16px !important; }
          .nav-tab { padding: 12px 5px !important; font-size: 14px !important; }
        }
      `}</style>

      {!started && (
        <div
          className="mobile-padding"
          style={{
            padding: "60px 40px",
            textAlign: "center",
            background: "#f8f9fa",
            minHeight: 400,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <h1 style={{ color: "#2c3e50", fontSize: 32, marginBottom: 10 }}>
            Starters Speaking Practice: Test {testNumber}
          </h1>
          <p style={{ color: "#7f8c8d", fontSize: 18, maxWidth: 500, marginBottom: 30, lineHeight: 1.6 }}>
            Welcome to the Soft Mode Speaking Practice. You can practice the 3 questions in any order. Read the
            prompt, take your time, and press record when you are ready. You have up to 60 seconds per question.
          </p>
          <button
            onClick={startTest}
            style={{
              background: "#0c1c2e",
              color: "#e8c96b",
              border: "none",
              padding: "18px 40px",
              borderRadius: 12,
              fontSize: 18,
              fontWeight: "bold",
              cursor: "pointer",
              boxShadow: "0 10px 20px rgba(12,28,46,0.3)",
              letterSpacing: ".02em",
            }}
          >
            🎙️ START PRACTICE
          </button>
        </div>
      )}

      {started && !finished && (
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              background: "#0c1c2e",
              color: "white",
              padding: "20px 30px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <h1 style={{ margin: 0, fontSize: 22, letterSpacing: 1 }}>SPEAKING: TEST {testNumber}</h1>
              <span style={{ fontSize: 12, color: "rgba(255,255,255,.5)", textTransform: "uppercase", letterSpacing: ".08em" }}>Time Limit: 60 Seconds</span>
            </div>
            <div style={{ background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.2)", color: "#e8c96b", padding: "8px 20px", borderRadius: 8, fontWeight: "bold", fontSize: 14 }}>
              Free Practice Mode
            </div>
          </div>

          <div style={{ display: "flex", background: "#f1f2f6", borderBottom: "1px solid #e0e6ed" }}>
            {questions.map((_, i) => (
              <button
                key={i}
                className={i === currentQ ? "nav-tab active" : "nav-tab"}
                onClick={() => goToQuestion(i)}
              >
                Question {i + 1}
              </button>
            ))}
          </div>

          <div
            className="mobile-padding"
            style={{
              padding: "40px 40px",
              textAlign: "center",
              background: "#fafafa",
              minHeight: 400,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div className="question-area" style={{ minHeight: 200, marginBottom: 30, width: "100%" }}>
              {q.type === "image" ? (
                <>
                  <h2 style={{ color: "#2c3e50", fontSize: 24, marginBottom: 20 }}>{q.prompt}</h2>
                  <img
                    src={q.content}
                    alt={`Speaking test ${testNumber} question ${currentQ + 1}`}
                    style={{
                      width: "100%",
                      maxWidth: 700,
                      height: "auto",
                      maxHeight: 450,
                      objectFit: "contain",
                      borderRadius: 12,
                      boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
                      border: "2px solid #e0e6ed",
                      margin: "0 auto",
                      display: "block",
                    }}
                  />
                </>
              ) : (
                <h2
                  style={{
                    color: "#2c3e50",
                    fontSize: 28,
                    margin: 0,
                    minHeight: 150,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {q.content}
                </h2>
              )}
            </div>

            <div style={{ maxWidth: 500, margin: "0 auto 20px auto", width: "100%" }}>
              <div
                style={{
                  fontSize: 28,
                  fontWeight: "bold",
                  color: timeIsLow ? "#e74c3c" : "#2c3e50",
                  fontFamily: "monospace",
                  marginBottom: 10,
                }}
              >
                {formatTime(timeLeft)}
              </div>
              <div style={{ width: "100%", background: "#dfe6e9", height: 12, borderRadius: 10, overflow: "hidden" }}>
                <div
                  style={{
                    width: `${progressPct}%`,
                    background: timeIsLow ? "#e74c3c" : "#0c1c2e",
                    height: "100%",
                    borderRadius: 10,
                    transition: "width 1s linear",
                  }}
                />
              </div>
            </div>

            <div className="record-controls" style={{ marginBottom: 10, display: "flex", justifyContent: "center", gap: 15, flexWrap: "wrap" }}>
              <button
                onClick={toggleRecording}
                style={{
                  background: isRecording ? "#2c3e50" : "#e74c3c",
                  color: "white",
                  border: "none",
                  padding: "15px 30px",
                  borderRadius: 50,
                  fontSize: 18,
                  fontWeight: "bold",
                  cursor: "pointer",
                  boxShadow: "0 10px 20px rgba(231,76,60,0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                }}
              >
                <span>{recordIcon}</span> <span>{recordLabel}</span>
              </button>

              {isRecording && (
                <button
                  onClick={togglePause}
                  style={{
                    background: isPaused ? "#27ae60" : "#f39c12",
                    color: "white",
                    border: "none",
                    padding: "15px 30px",
                    borderRadius: 50,
                    fontSize: 18,
                    fontWeight: "bold",
                    cursor: "pointer",
                    boxShadow: "0 10px 20px rgba(243,156,18,0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                  }}
                >
                  <span>{isPaused ? "▶️" : "⏸️"}</span> <span>{isPaused ? "RESUME" : "PAUSE"}</span>
                </button>
              )}
            </div>

            {isRecording && (
              <div
                style={{
                  color: isPaused ? "#f39c12" : "#e74c3c",
                  fontWeight: "bold",
                  marginTop: 15,
                  fontSize: 16,
                  animation: isPaused ? "none" : "pulse 1.5s infinite",
                }}
              >
                {isPaused ? "Paused. Press resume to continue." : "Recording... Speak now."}
              </div>
            )}

            {micError && (
              <div style={{ color: "#e74c3c", fontWeight: "bold", marginTop: 15, fontSize: 14 }}>
                Microphone access is required for this practice. Please allow microphone permissions in your browser
                settings and reload.
              </div>
            )}

            {hasAudio && !isRecording && (
              <div
                style={{
                  marginTop: 20,
                  background: "#fff",
                  padding: 20,
                  borderRadius: 12,
                  border: "1px solid #dfe6e9",
                  maxWidth: 500,
                  marginLeft: "auto",
                  marginRight: "auto",
                }}
              >
                <p style={{ margin: "0 0 10px 0", color: "#636e72", fontWeight: "bold", fontSize: 14 }}>
                  Listen to your answer:
                </p>
                <audio controls src={savedAudios[currentQ]} style={{ width: "100%", outline: "none", marginBottom: 15 }} />
                <button
                  onClick={downloadCurrentAudio}
                  style={{
                    background: "#27ae60",
                    color: "white",
                    border: "none",
                    padding: "10px 20px",
                    borderRadius: 8,
                    fontSize: 14,
                    fontWeight: "bold",
                    cursor: "pointer",
                    width: "100%",
                  }}
                >
                  💾 DOWNLOAD THIS ANSWER
                </button>
              </div>
            )}
          </div>

          <div
            style={{
              padding: "20px 30px",
              background: "#f1f2f6",
              borderTop: "1px solid #e0e6ed",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ color: "#7f8c8d", fontSize: 14 }}>Feel free to practice in any order.</span>
            <button
              onClick={finishPractice}
              style={{
                background: "#0c1c2e",
                color: "#e8c96b",
                border: "none",
                padding: "12px 35px",
                borderRadius: 8,
                fontSize: 16,
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              FINISH PRACTICE ✔️
            </button>
          </div>
        </div>
      )}

      {finished && (
        <div
          className="mobile-padding"
          style={{
            padding: "60px 40px",
            textAlign: "center",
            background: "#f8f9fa",
            minHeight: 400,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <h1 style={{ color: "#0c1c2e", fontSize: 36, marginBottom: 10 }}>Great Job! 🎉</h1>
          <p style={{ color: "#7f8c8d", fontSize: 16, maxWidth: 500, marginBottom: 20, lineHeight: 1.6 }}>
            You have completed your Starters Speaking Practice. You can download your answers below to send them to
            your teacher!
          </p>

          <div style={{ marginBottom: 30, width: "100%", maxWidth: 400 }}>
            {questions.map((_, i) =>
              savedAudios[i] ? (
                <div
                  key={i}
                  style={{
                    margin: "10px 0",
                    padding: 15,
                    background: "white",
                    borderRadius: 8,
                    border: "1px solid #dfe6e9",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontWeight: "bold", color: "#2c3e50" }}>Question {i + 1}</span>
                  <a
                    href={savedAudios[i]}
                    download={`Test${testNumber}_Speaking_Q${i + 1}.${audioExt[i]}`}
                    style={{
                      background: "#27ae60",
                      color: "white",
                      padding: "8px 15px",
                      borderRadius: 6,
                      textDecoration: "none",
                      fontSize: 14,
                      fontWeight: "bold",
                    }}
                  >
                    💾 DOWNLOAD
                  </a>
                </div>
              ) : null
            )}
            {Object.values(savedAudios).every((v) => !v) && (
              <p style={{ color: "#e74c3c", fontWeight: "bold" }}>You didn&apos;t record any answers.</p>
            )}
          </div>

          <button
            onClick={restart}
            style={{
              background: "#0c1c2e",
              color: "#e8c96b",
              border: "none",
              padding: "15px 35px",
              borderRadius: 12,
              fontSize: 16,
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            START OVER
          </button>
        </div>
      )}
      </div>
    </div>
  );
}
