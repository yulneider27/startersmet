import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getMetResult } from "./metScore";
import { saveTestResult } from "./lib/saveTestResult";

const grammarDB = [
  { q: "The research team ______ this vaccine trial for almost two years now.", opts: ["A. has been running", "B. has run", "C. was running", "D. is running"], ans: 0 },
  { q: "Had the ferry departed on schedule, the tourists ______ the sunset cruise.", opts: ["A. will not miss", "B. would not miss", "C. had not missed", "D. would not have missed"], ans: 3 },
  { q: "Rarely ______ such enthusiasm from first-year students during orientation week.", opts: ["A. have professors seen", "B. professors seen have", "C. professors have seen", "D. have seen professors"], ans: 0 },
  { q: "The committee is responsible for ______ the scholarship recipients each spring.", opts: ["A. selected", "B. select", "C. selecting", "D. to select"], ans: 2 },
  { q: "By the time inspectors arrived, the damaged pipeline ______ already.", opts: ["A. has been repaired", "B. had been repaired", "C. repaired", "D. was repaired"], ans: 1 },
  { q: "The passenger asked the gate agent ______ the delayed flight would depart.", opts: ["A. what", "B. why", "C. that", "D. when"], ans: 3 },
  { q: "The engineer ______ design won the competition works at a local firm.", opts: ["A. whose", "B. which", "C. who", "D. that"], ans: 0 },
  { q: "______ the traffic became, the later commuters arrived at the office.", opts: ["A. Worse", "B. Worsely", "C. The worse", "D. The worst"], ans: 2 },
  { q: "______ of the tourists bothered to read the museum's safety notices.", opts: ["A. Some", "B. Much", "C. Few", "D. Little"], ans: 2 },
  { q: "This laptop charger is broken; can I borrow ______ from the front desk?", opts: ["A. another", "B. other", "C. others", "D. the other"], ans: 0 },
  { q: "The two lifeguards signaled to ______ whenever a swimmer drifted too far.", opts: ["A. each other", "B. the other one", "C. themselves", "D. the others"], ans: 0 },
  { q: "The hike was exhausting; ______, the group reached the summit before dusk.", opts: ["A. provided that", "B. therefore", "C. in that it", "D. nevertheless"], ans: 3 },
  { q: "The professor insisted that the deadline ______ extended for the whole class.", opts: ["A. was", "B. be", "C. is", "D. were"], ans: 1 },
  { q: "The trail was muddy, so the hikers ______ through the storm earlier.", opts: ["A. must walk", "B. must have walked", "C. would walk", "D. should walk"], ans: 1 },
  { q: "Of all the trails in the park, this one is ______ for beginners.", opts: ["A. safer", "B. the most safe", "C. as safe", "D. the safest"], ans: 3 },
  { q: "The detectives are still ______ the strange disappearance of the ferry captain.", opts: ["A. looking for", "B. looking up", "C. looking into", "D. looking after"], ans: 2 },
  { q: "Every recruit must be capable ______ handling stressful situations calmly.", opts: ["A. for", "B. of", "C. with", "D. in"], ans: 1 },
  { q: "This year's harvest was far more abundant ______ anyone had predicted.", opts: ["A. like", "B. as", "C. than", "D. that"], ans: 2 },
  { q: "The captain, along with the entire crew, ______ praised for the rescue.", opts: ["A. have been", "B. are", "C. were", "D. was"], ans: 3 },
  { q: "By next spring, the volunteers ______ over three thousand trees in the reserve.", opts: ["A. planted", "B. will have planted", "C. will plant", "D. have planted"], ans: 1 },
];

function pad(n) { return n < 10 ? "0" + n : String(n); }

const MODULE = "grammar";
const TEST_NUMBER = 1;

export default function Grammar11() {
  const navigate = useNavigate();
  const [currentQ,  setCurrentQ]  = useState(0);
  const [answers,   setAnswers]   = useState({});
  const [finished,  setFinished]  = useState(false);
  const [timeLeft,  setTimeLeft]  = useState(1200);
  const [scoreText, setScoreText] = useState("—/20");
  const [showScore, setShowScore] = useState(false);
  const [metResult, setMetResult] = useState(null);
  const timerRef = useRef(null);
  const startTimeRef = useRef(Date.now());

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timerRef.current); triggerFinish(true); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  const timerColor   = timeLeft <= 300 ? "#ff7675" : timeLeft <= 600 ? "#f5c842" : "#fff";
  const timerDisplay = `${Math.floor(timeLeft / 60)}:${pad(timeLeft % 60)}`;
  const progress     = ((currentQ + 1) / grammarDB.length) * 100;

  const selectOpt = (oi) => {
    if (finished) return;
    setAnswers(prev => ({ ...prev, [currentQ]: oi }));
  };

  const prevQ = () => { if (currentQ > 0) setCurrentQ(q => q - 1); };
  const nextQ = () => { if (currentQ < grammarDB.length - 1) setCurrentQ(q => q + 1); };

  const triggerFinish = (auto = false) => {
    if (finished) return;
    if (!auto && !window.confirm("Are you sure you want to finish? Unanswered questions will be marked as missed.")) return;
    clearInterval(timerRef.current);
    setFinished(true);
    setAnswers(prev => {
      let score = 0;
      const questionDetails = [];
      grammarDB.forEach((q, i) => {
        const selectedIdx = prev[i];
        const isCorrect = selectedIdx === q.ans;
        if (isCorrect) score++;
        questionDetails.push({
          id: i, question: q.q,
          selectedAnswer: selectedIdx !== undefined ? q.opts[selectedIdx] : null,
          correctAnswer: q.opts[q.ans], isCorrect,
        });
      });
      setScoreText(`${score} / 20`);
      setShowScore(true);
      const met = getMetResult(score, grammarDB.length);
      setMetResult(met);
      const durationSeconds = Math.round((Date.now() - startTimeRef.current) / 1000);
      saveTestResult({
        module: MODULE, testNumber: TEST_NUMBER, scoreRaw: score, scoreTotal: grammarDB.length,
        cefrLevel: met?.level ?? null, questionDetails, durationSeconds,
      });
      if (!auto) alert(`Exam finished!\nYour score: ${score} / 20\n\nYou can now review your answers using the navigator.`);
      return prev;
    });
    setCurrentQ(0);
  };

  const data  = grammarDB[currentQ];
  const saved = answers[currentQ];

  const paletteBtnStyle = (i) => {
    const base = { width:"100%", aspectRatio:"1", border:"1.5px solid #dfe6e9", borderRadius:7, cursor:"pointer", fontFamily:"inherit", fontWeight:700, color:"#7f8c8d", fontSize:14, display:"flex", alignItems:"center", justifyContent:"center", transition:".18s" };
    if (finished) {
      const a = answers[i];
      if (a === undefined)        return { ...base, background:"#f39c12", color:"#fff", borderColor:"#d35400" };
      if (a === grammarDB[i].ans) return { ...base, background:"#27ae60", color:"#fff", borderColor:"#1e8449" };
      return { ...base, background:"#e74c3c", color:"#fff", borderColor:"#c0392b" };
    }
    if (i === currentQ)          return { ...base, background:"#eef0f4", border:"2.5px solid #0c1c2e", color:"#0c1c2e" };
    if (answers[i] !== undefined) return { ...base, background:"#0c1c2e", color:"#fff", borderColor:"#0c1c2e" };
    return { ...base, background:"#fff" };
  };

  const optStyle = (oi) => {
    const base = { display:"flex", alignItems:"center", gap:13, padding:"13px 16px", background:"#fff", border:"1.5px solid #e0e6ed", borderRadius:8, cursor: finished ? "default" : "pointer", marginBottom:9, fontSize:15, color:"#2c3e50", transition:".18s" };
    if (finished) {
      if (oi === data.ans && saved === undefined) return { ...base, borderColor:"#f39c12", background:"#fffaf0" };
      if (oi === data.ans)  return { ...base, borderColor:"#27ae60", background:"#eafaf1" };
      if (oi === saved)     return { ...base, borderColor:"#e74c3c", background:"#fdedec" };
      return base;
    }
    if (oi === saved) return { ...base, borderColor:"#0c1c2e", background:"#eef0f4" };
    return base;
  };

  const optSpanStyle = (oi) => {
    if (finished) {
      if (oi === data.ans) return { fontWeight:700, color:"#1e8449" };
      if (oi === saved)    return { textDecoration:"line-through", color:"#c0392b" };
    }
    if (oi === saved) return { fontWeight:600, color:"#0c1c2e" };
    return {};
  };

  const badgeStyle = (type) => ({ fontSize:11, fontWeight:700, marginLeft:"auto", flexShrink:0, color: type === "c" ? "#27ae60" : type === "w" ? "#e74c3c" : "#f39c12" });

  const reviewNote = () => {
    if (!finished) return null;
    if (saved === undefined) return <div style={{ fontSize:13, fontWeight:700, marginTop:12, color:"#d35400" }}>⚠ You missed this question.</div>;
    if (saved === data.ans)  return <div style={{ fontSize:13, fontWeight:700, marginTop:12, color:"#27ae60" }}>✔ Correct!</div>;
    return <div style={{ fontSize:13, fontWeight:700, marginTop:12, color:"#c0392b" }}>✘ Incorrect. The correct answer is highlighted.</div>;
  };

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100vh", overflow:"hidden", fontFamily:"'Inter',sans-serif", background:"#f1f2f6" }}>

      {/* HEADER */}
      <div style={{ background:"#0c1c2e", padding:"15px 28px", display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:20 }}>
          <button
            onClick={() => navigate("/grammar")}
            style={{ display:"flex", alignItems:"center", gap:6, fontSize:12, fontWeight:500, color:"rgba(255,255,255,.4)", background:"none", border:"none", cursor:"pointer", padding:0 }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
            Back
          </button>
          <div style={{ width:1, height:24, background:"rgba(255,255,255,.1)" }} />
          <div>
            <h2 style={{ fontSize:17, fontWeight:700, color:"#fff", letterSpacing:.5, marginBottom:2 }}>MET GRAMMAR PRACTICE — BLOCK 11</h2>
            <span style={{ fontSize:11, color:"rgba(255,255,255,.55)", letterSpacing:".1em" }}>20 Questions | Computer-Based Format</span>
          </div>
        </div>
        <div style={{ background:"rgba(255,255,255,.1)", border:"1px solid rgba(255,255,255,.2)", borderRadius:7, padding:"6px 18px", textAlign:"center" }}>
          <span style={{ fontSize:9, fontWeight:600, color:"rgba(255,255,255,.5)", textTransform:"uppercase", letterSpacing:".12em", display:"block", marginBottom:1 }}>Time Left</span>
          <span style={{ fontSize:22, fontWeight:700, color:timerColor, fontVariantNumeric:"tabular-nums", letterSpacing:".04em", display:"block" }}>{timerDisplay}</span>
        </div>
      </div>

      {/* BODY */}
      <div style={{ flex:1, display:"flex", overflow:"hidden", minHeight:0 }}>

        {/* LEFT: question area */}
        <div style={{ flex:1, overflowY:"auto", padding:"32px 36px", background:"#f8f9fa", display:"flex", flexDirection:"column", gap:0 }}>
          <div style={{ height:3, background:"#ecf0f1", marginBottom:20, borderRadius:99, overflow:"hidden", flexShrink:0 }}>
            <div style={{ height:"100%", width:`${progress}%`, background:"#0c1c2e", borderRadius:99, transition:"width .3s" }} />
          </div>

          <div style={{ background:"#fff", border:"1px solid #e0e6ed", borderRadius:10, padding:"28px 32px", boxShadow:"0 2px 6px rgba(0,0,0,.04)" }}>
            <div style={{ fontSize:11, fontWeight:600, color:"#7f8c8d", textTransform:"uppercase", letterSpacing:".1em", marginBottom:10 }}>
              Question {currentQ + 1} of {grammarDB.length}
            </div>
            <div style={{ fontSize:18, fontWeight:600, color:"#2c3e50", lineHeight:1.55, marginBottom:24 }}>
              {currentQ + 1}. {data.q}
            </div>
            <div style={{ pointerEvents: finished ? "none" : "auto" }}>
              {data.opts.map((opt, oi) => {
                let badge = null;
                if (finished) {
                  if (oi === data.ans && saved === undefined) badge = <span style={badgeStyle("m")}>⚠ Correct answer</span>;
                  else if (oi === data.ans) badge = <span style={badgeStyle("c")}>✔ Correct</span>;
                  else if (oi === saved)    badge = <span style={badgeStyle("w")}>✘ Your answer</span>;
                }
                return (
                  <label key={oi} style={optStyle(oi)} onClick={() => selectOpt(oi)}>
                    <input type="radio" name="gq" value={oi} checked={saved === oi} onChange={() => selectOpt(oi)} disabled={finished}
                      style={{ width:16, height:16, flexShrink:0, accentColor:"#0c1c2e" }} />
                    <span style={optSpanStyle(oi)}>{opt}</span>
                    {badge}
                  </label>
                );
              })}
            </div>
            {reviewNote()}
          </div>

          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", paddingTop:20, marginTop:4, borderTop:"1px solid #e0e6ed", flexShrink:0 }}>
            <button onClick={prevQ} disabled={currentQ === 0}
              style={{ padding:"10px 22px", background:"#fff", border:"1.5px solid #bdc3c7", borderRadius:7, cursor: currentQ === 0 ? "not-allowed" : "pointer", fontFamily:"inherit", fontWeight:600, fontSize:13.5, color:"#2c3e50", opacity: currentQ === 0 ? .3 : 1 }}>
              ← Previous
            </button>
            <span style={{ fontSize:13, color:"#7f8c8d", fontWeight:500 }}>{currentQ + 1} / {grammarDB.length}</span>
            <button onClick={nextQ} disabled={currentQ === grammarDB.length - 1}
              style={{ padding:"10px 22px", background:"#fff", border:"1.5px solid #bdc3c7", borderRadius:7, cursor: currentQ === grammarDB.length - 1 ? "not-allowed" : "pointer", fontFamily:"inherit", fontWeight:600, fontSize:13.5, color:"#2c3e50", opacity: currentQ === grammarDB.length - 1 ? .3 : 1 }}>
              Next →
            </button>
          </div>
        </div>

        {/* RIGHT: navigator */}
        <div style={{ width:260, flexShrink:0, background:"#fff", borderLeft:"1px solid #e0e6ed", display:"flex", flexDirection:"column", padding:20, overflowY:"auto" }}>
          <div style={{ fontSize:11, fontWeight:700, color:"#7f8c8d", textTransform:"uppercase", letterSpacing:".12em", borderBottom:"2px solid #ecf0f1", paddingBottom:10, marginBottom:14 }}>
            Question Navigator
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:8 }}>
            {grammarDB.map((_, i) => (
              <button key={i} onClick={() => setCurrentQ(i)} style={paletteBtnStyle(i)}>{i + 1}</button>
            ))}
          </div>
                    {showScore && metResult && (
            <div style={{marginTop:14,padding:"18px 14px",background:"#0c1c2e",borderRadius:10,textAlign:"center",border:"2px solid #e8c96b"}}>
              <div style={{fontSize:11,color:"rgba(255,255,255,.6)",fontWeight:700,textTransform:"uppercase",letterSpacing:".1em",marginBottom:8}}>MET Estimated Level</div>
              <div style={{fontSize:34,fontWeight:800,color:"#e8c96b",lineHeight:1}}>{metResult.score}/80</div>
              <div style={{fontSize:16,fontWeight:700,color:"#fff",marginTop:6}}>{metResult.level}</div>
            </div>
          )}
                    {showScore && (
            <div style={{marginTop:14,padding:14,background:"#f1f2f6",borderRadius:8,textAlign:"center"}}>
              <div style={{fontSize:11,color:"#7f8c8d",fontWeight:600,textTransform:"uppercase",letterSpacing:".08em",marginBottom:4}}>Final Score</div>
              <div style={{fontSize:26,fontWeight:700,color:"#0c1c2e"}}>{scoreText}</div>
            </div>
          )}
<div style={{ display:"flex", flexDirection:"column", gap:6, marginTop:14, paddingTop:14, borderTop:"1px solid #ecf0f1" }}>
            {[["#0c1c2e","Answered"],["#27ae60","Correct"],["#e74c3c","Incorrect"],["#f39c12","Missed"]].map(([c, l]) => (
              <div key={l} style={{ display:"flex", alignItems:"center", gap:7, fontSize:12, color:"#636e72" }}>
                <div style={{ width:12, height:12, borderRadius:3, background:c, flexShrink:0 }} />
                {l}
              </div>
            ))}
          </div>
          <div style={{ marginTop:"auto", paddingTop:14, display:"flex", flexDirection:"column", gap:8 }}>
            <button onClick={() => triggerFinish(false)} disabled={finished}
              style={{ width:"100%", background: finished ? "#95a5a6" : "#0c1c2e", color: finished ? "#fff" : "#e8c96b", border: finished ? "none" : "2px solid rgba(232,201,107,.3)", padding:12, borderRadius:7, fontFamily:"inherit", fontWeight:700, fontSize:14, cursor: finished ? "not-allowed" : "pointer", letterSpacing:".04em" }}>
              {finished ? "REVIEW MODE" : "FINISH SECTION"}
            </button>
            {finished && (
              <button onClick={() => navigate("/grammar")}
                style={{ width:"100%", background:"#fff", color:"#0c1c2e", border:"1.5px solid rgba(12,28,46,.2)", padding:12, borderRadius:7, fontFamily:"inherit", fontWeight:600, fontSize:13.5, cursor:"pointer", letterSpacing:".03em" }}>
                ← Back to Grammar Menu
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
