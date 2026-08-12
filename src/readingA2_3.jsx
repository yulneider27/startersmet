import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const examDB = [
  {
    title: "Passage 1: The Ice Hotel",
    level: "A2 — travel / unusual places story",
    text: [
      "If you want a very unusual vacation, you can visit Jukkasjärvi, a small village in Sweden. Every winter, artists build a massive hotel there. However, they do not use wood, bricks, or metal. They build the entire hotel out of snow and ice.",
      "The Ice Hotel has bedrooms, a restaurant, and even a cinema. Everything inside, including the chairs, tables, and beds, is carved from blocks of ice taken from the nearby river. Because the hotel is made of ice, the temperature inside is always very cold, usually around -5 degrees Celsius. To stay warm at night, guests sleep inside thick sleeping bags placed on top of animal skins.",
      "The most interesting thing about the Ice Hotel is that it does not last forever. When spring arrives in April and the sun gets warmer, the hotel slowly melts. The ice turns back into water and flows into the river. Then, the next winter, artists return to the village and build a brand-new Ice Hotel with a completely different design.",
    ],
    questions: [
      { q: "1. What is the main idea of the passage?", opts: ["Sweden is famous for its warm weather in spring.", "Sleeping in a cold climate can be dangerous for tourists.", "Artists in Sweden are known for making wooden furniture.", "A hotel in Sweden is rebuilt from ice and snow every winter."], ans: 3 },
      { q: "2. According to the passage, what happens to the hotel in April?", opts: ["It is taken apart piece by piece by the artists.", "It slowly melts and flows back into the nearby river.", "It becomes too crowded for new guests to visit.", "It is covered with a special protective paint."], ans: 1 },
      { q: "3. In paragraph 2, the word carved most nearly means:", opts: ["cut and shaped", "melted into a new form", "polished until shiny", "painted a bright color"], ans: 0 },
      { q: "4. How do guests stay warm when they sleep in the Ice Hotel?", opts: ["They stay awake all night drinking hot drinks.", "They sleep in thick sleeping bags placed on animal skins.", "They use small electric heaters next to their beds.", "They wear heavy winter coats and boots to sleep."], ans: 1 },
      { q: "5. What can be inferred about the Ice Hotel?", opts: ["The hotel cannot be visited once summer arrives.", "It looks exactly the same design every single year.", "It is built in the middle of a large, busy city.", "The ice used comes from the ocean nearby."], ans: 0 },
    ],
  },
  {
    title: "Passage 2: The LingoFast App",
    level: "A2 — ad / magazine article / user review set",
    sections: [
      {
        label: "Section A: Ad — The LingoFast App",
        paragraphs: [
          "Do you want to learn a new language, but don't have time for a school class? Download LingoFast today! Our mobile app makes learning Spanish, French, or Japanese easy and fun. With LingoFast, you play short, 10-minute games on your phone. You can practice speaking, reading, and listening while you are on the bus or waiting in line. The app is free to download, but the \"Premium\" version with no ads costs $5 a month. Start learning today and talk to the world!",
        ],
      },
      {
        label: "Section B: Why Learn Another Language? — Global Travel Magazine",
        paragraphs: [
          "Learning a second language is hard work, but it changes your life. When you only speak one language, you can only communicate with people from your own culture. When you learn a new language, a whole new world opens up. The biggest benefit is for travel. If you visit a foreign country and speak the local language, your trip is much easier. You can ask for directions, read restaurant menus, and buy train tickets without feeling confused.",
          "Also, speaking a second language helps you make new friends. Local people always appreciate it when tourists try to speak their language. It shows respect. Even if you make mistakes, they will smile and help you. Learning a language is not just about words; it is about connecting with people.",
        ],
      },
      {
        label: "Section C: User Review — My Trip to Mexico",
        paragraphs: [
          "I always wanted to visit Mexico, but I didn't know any Spanish. Three months before my trip, I downloaded the LingoFast app. I used the free version and played the games for 15 minutes every morning while eating breakfast. When I arrived in Mexico City last week, I was nervous.",
          "I walked into a small cafe to buy lunch. Instead of pointing at the pictures, I ordered my food in Spanish. The waiter smiled and asked me where I was from in Spanish. I understood him! We had a short conversation. My Spanish wasn't perfect, but I felt so proud. The app didn't make me an expert, but it gave me the confidence to talk. It was the best part of my vacation. — Mark, LingoFast User",
        ],
      },
    ],
    questions: [
      { q: "1. (Section A) What is the main purpose of the ad?", opts: ["To hire new teachers for an online course.", "To advertise in-person classes at a language school.", "To complain about the high price of cell phones.", "To promote a mobile app for learning new languages."], ans: 3 },
      { q: "2. (Section A) According to Section A, how much does the Premium version cost?", opts: ["$5 a month for the version without ads.", "It is completely free, like the basic version.", "$10 a month, twice the price of the basic app.", "$50 a year, paid all at once."], ans: 0 },
      { q: "3. (Section B) What is the main idea of Section B?", opts: ["Without a translator, it is impossible to travel abroad.", "Learning a language makes travel easier and helps you connect with people.", "Tourists must speak perfectly or local people get upset.", "Reading restaurant menus is the main reason to learn a language."], ans: 1 },
      { q: "4. (Section B) In paragraph 1, the word confused most nearly means:", opts: ["feeling embarrassed in public", "missing home very much", "not understanding what is happening", "feeling impatient to leave"], ans: 2 },
      { q: "5. (Section B) According to Section B, how do local people feel when tourists try to speak their language?", opts: ["They appreciate it and try to help.", "They ignore the tourists completely.", "They get very angry at the mistakes.", "They tell the tourists to go home."], ans: 0 },
      { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To request a refund for the Premium subscription.", "To complain about the quality of Mexican food.", "To explain the technical steps of downloading an app.", "To share a positive experience using the language app before a trip."], ans: 3 },
      { q: "7. (Section C) How did Mark practice Spanish before his trip?", opts: ["He talked to his friends in Spanish every night.", "He went to a night class at his local school.", "He played games on the app for 15 minutes every morning.", "He read large grammar books at the library."], ans: 2 },
      { q: "8. (Section C) According to Mark, what happened in the cafe?", opts: ["He only pointed at the pictures on the menu.", "He got angry because the waiter didn't understand him.", "He dropped his phone on the floor.", "He ordered his food in Spanish and talked to the waiter."], ans: 3 },
      { q: "9. (Texts B and C) What connects Mark's experience in Section C to the ideas in Section B?", opts: ["Mark shows that local people get upset when tourists make mistakes.", "Mark explains the technical price difference between app versions.", "Mark's short conversation shows how a little language skill helps you connect with people, as Section B describes.", "Mark complains that ordering food in Spanish felt too difficult."], ans: 2 },
      { q: "10. (Texts A and C) Based on the three sections, did Mark see ads while practicing his Spanish?", opts: ["No, because the app has no ads at all.", "Yes, because he was watching TV while eating breakfast.", "Yes, because he used the free version of the app.", "No, because he paid $5 a month for the Premium version."], ans: 2 },
    ],
  },
];

function pad(n) { return n < 10 ? "0" + n : String(n); }
function letter(i) { return String.fromCharCode(65 + i); }

export default function ReadingA2_3() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab]   = useState(0);
  const [answers, setAnswers]       = useState({});
  const [finished, setFinished]     = useState(false);
  const [timeLeft, setTimeLeft]     = useState(2700);
  const [score, setScore]           = useState(null);
  const timerRef  = useRef(null);
  const finishedRef = useRef(false);
  const answersRef  = useRef({});

  useEffect(() => { answersRef.current = answers; }, [answers]);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timerRef.current); if (!finishedRef.current) triggerFinish(true); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  const triggerFinish = (auto = false) => {
    if (finishedRef.current) return;
    if (!auto && !window.confirm("Are you sure you want to finish? Unanswered questions will be marked as missed.")) return;
    finishedRef.current = true;
    clearInterval(timerRef.current);
    setFinished(true);
    const ans = answersRef.current;
    let s = 0, total = 0;
    examDB.forEach((p, pi) => p.questions.forEach((q, qi) => { total++; if (ans[`${pi}-${qi}`] === q.ans) s++; }));
    setScore({ s, total });
    if (!auto) alert(`Exam finished!\nYour score: ${s} / ${total}\n\nReview your answers by switching tabs.`);
  };

  const selectAnswer = (pi, qi, oi) => {
    if (finished) return;
    setAnswers(prev => ({ ...prev, [`${pi}-${qi}`]: oi }));
  };

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const timerWarning = timeLeft <= 300;

  const passage = examDB[activeTab];
  const tabLabels = ["PART 1: SHORT PASSAGE", "PART 2: MULTIPLE TEXTS"];

  const renderText = () => {
    if (passage.sections) {
      return passage.sections.map((sec, si) => (
        <div key={si} style={{ marginBottom: 28, background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "20px 24px" }}>
          <div style={{ display: "inline-block", background: "#0c1c2e", color: "#e8c96b", padding: "4px 14px", borderRadius: 5, fontWeight: 700, fontSize: 13, marginBottom: 14, letterSpacing: ".03em" }}>{sec.label}</div>
          {sec.paragraphs.map((p, pi) => (
            <p key={pi} style={{ fontSize: 16, lineHeight: 1.85, color: "#2c3e50", margin: "0 0 12px", whiteSpace: "pre-line", textAlign: "left" }}>{p}</p>
          ))}
        </div>
      ));
    }
    return passage.text.map((p, i) => (
      <p key={i} style={{ fontSize: 16, lineHeight: 1.85, color: "#2c3e50", margin: "0 0 18px", textAlign: "left" }}>{p}</p>
    ));
  };

  const optStyle = (pi, qi, oi) => {
    const base = { display: "flex", alignItems: "flex-start", gap: 12, padding: "13px 16px", background: "#fff", border: "1.5px solid #e0e6ed", borderRadius: 8, cursor: finished ? "default" : "pointer", marginBottom: 10, fontSize: 15, color: "#2c3e50", lineHeight: 1.5, transition: ".15s", position: "relative", textAlign: "left" };
    const saved = answers[`${pi}-${qi}`];
    const correct = examDB[pi].questions[qi].ans;
    if (!finished) {
      if (saved === oi) return { ...base, borderColor: "#0c1c2e", background: "#eef0f4" };
      return base;
    }
    if (oi === correct && saved === oi)   return { ...base, borderColor: "#27ae60", background: "#eafaf1" };
    if (oi === correct && saved !== oi)   return { ...base, borderColor: "#f39c12", background: "#fffaf0" };
    if (oi !== correct && saved === oi)   return { ...base, borderColor: "#e74c3c", background: "#fdedec" };
    return base;
  };

  const badge = (pi, qi, oi) => {
    if (!finished) return null;
    const saved = answers[`${pi}-${qi}`];
    const correct = examDB[pi].questions[qi].ans;
    if (oi === correct && saved === oi)   return <span style={{ marginLeft: "auto", fontSize: 11, fontWeight: 700, color: "#27ae60", flexShrink: 0 }}>✔ Correct</span>;
    if (oi === correct && saved !== oi)   return <span style={{ marginLeft: "auto", fontSize: 11, fontWeight: 700, color: "#f39c12", flexShrink: 0 }}>⚠ Missed</span>;
    if (oi !== correct && saved === oi)   return <span style={{ marginLeft: "auto", fontSize: 11, fontWeight: 700, color: "#e74c3c", flexShrink: 0 }}>✘ Wrong</span>;
    return null;
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden", fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#f1f2f6" }}>

      <div style={{ background: "#0c1c2e", padding: "14px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <button onClick={() => navigate("/reading")} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 500, color: "rgba(255,255,255,.4)", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>Back
          </button>
          <div style={{ width: 1, height: 24, background: "rgba(255,255,255,.1)" }} />
          <div>
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#fff", letterSpacing: .5 }}>A2 READING PRACTICE — TEST 3</h2>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,.5)", letterSpacing: ".1em" }}>2 Parts | 45 Minutes</span>
          </div>
        </div>
        <div style={{ background: "rgba(255,255,255,.08)", border: `1px solid ${timerWarning ? "#e8c96b" : "rgba(255,255,255,.2)"}`, borderRadius: 8, padding: "6px 20px", textAlign: "center", transition: "border .3s" }}>
          <span style={{ fontSize: 9, fontWeight: 600, color: "rgba(255,255,255,.45)", textTransform: "uppercase", letterSpacing: ".12em", display: "block", marginBottom: 1 }}>Time Left</span>
          <span style={{ fontSize: 22, fontWeight: 700, color: timerWarning ? "#e8c96b" : "#fff", fontVariantNumeric: "tabular-nums", display: "block" }}>{pad(mins)}:{pad(secs)}</span>
        </div>
      </div>

      <div style={{ display: "flex", background: "#f1f2f6", borderBottom: "1px solid #e0e6ed", flexShrink: 0 }}>
        {examDB.map((p, i) => (
          <button key={i} onClick={() => setActiveTab(i)}
            style={{ flex: 1, padding: "14px 8px", border: "none", borderRight: "1px solid #dfe6e9", borderBottom: `3px solid ${activeTab === i ? "#e8c96b" : "transparent"}`, background: activeTab === i ? "#fff" : "#f1f2f6", color: activeTab === i ? "#0c1c2e" : "#7f8c8d", cursor: "pointer", fontWeight: "bold", fontSize: 13.5, fontFamily: "inherit", transition: ".2s" }}>
            {tabLabels[i]}
          </button>
        ))}
      </div>

      <div style={{ flex: 1, display: "flex", overflow: "hidden", minHeight: 0 }}>

        <div style={{ width: "50%", overflowY: "auto", padding: "32px 36px", background: "#fafafa", borderRight: "1px solid #e0e6ed", position: "relative" }}>
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%) rotate(-30deg)", fontSize: 36, color: "rgba(12,28,46,.025)", whiteSpace: "nowrap", pointerEvents: "none", userSelect: "none", zIndex: 0 }}>ESY ACADEMY · MET PRACTICE</div>
          <div style={{ position: "relative", zIndex: 1 }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0c1c2e", borderBottom: "2px solid #e8c96b", paddingBottom: 10, marginBottom: 4 }}>{passage.title}</h2>
            {renderText()}
          </div>
        </div>

        <div style={{ width: "50%", overflowY: "auto", padding: "32px 36px", background: "#fff" }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#7f8c8d", textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 20 }}>
            {passage.questions.length} Questions — {tabLabels[activeTab]}
          </div>
          {passage.questions.map((q, qi) => (
            <div key={qi} style={{ marginBottom: 28, padding: "22px 24px", border: "1px solid #f0f4f8", borderRadius: 12, background: "#fafafa" }}>
              <p style={{ fontSize: 16, fontWeight: 600, color: "#2c3e50", lineHeight: 1.55, marginBottom: 16, textAlign: "left" }}>{q.q}</p>
              {q.opts.map((opt, oi) => (
                <div key={oi} style={optStyle(activeTab, qi, oi)} onClick={() => selectAnswer(activeTab, qi, oi)}>
                  <input type="radio" name={`q-${activeTab}-${qi}`} value={oi} checked={answers[`${activeTab}-${qi}`] === oi} onChange={() => selectAnswer(activeTab, qi, oi)} disabled={finished}
                    style={{ marginTop: 2, width: 15, height: 15, flexShrink: 0, accentColor: "#0c1c2e" }} />
                  <span style={{ fontWeight: 700, color: "#0c1c2e", flexShrink: 0 }}>{letter(oi)}.</span>
                  <span style={{ flex: 1 }}>{opt}</span>
                  {badge(activeTab, qi, oi)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "16px 28px", background: "#0c1c2e", borderTop: "1px solid rgba(255,255,255,.08)", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: "#e8c96b" }}>
          {score !== null ? `Final Score: ${score.s} / ${score.total}` : ""}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {finished && (
            <button onClick={() => navigate("/reading")}
              style={{ background: "rgba(255,255,255,.08)", color: "rgba(255,255,255,.7)", border: "1px solid rgba(255,255,255,.15)", padding: "11px 24px", borderRadius: 7, fontFamily: "inherit", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>
              ← Back to Reading Menu
            </button>
          )}
          <button onClick={() => !finished && triggerFinish(false)} disabled={finished}
            style={{ background: finished ? "#95a5a6" : "#e8c96b", color: finished ? "#fff" : "#0c1c2e", border: "none", padding: "11px 36px", borderRadius: 7, fontFamily: "inherit", fontWeight: 700, fontSize: 14, cursor: finished ? "not-allowed" : "pointer", letterSpacing: ".04em" }}>
            {finished ? "EXAM COMPLETED — REVIEW MODE" : "FINISH EXAM"}
          </button>
        </div>
      </div>
    </div>
  );
}
