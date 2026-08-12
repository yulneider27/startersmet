import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const examDB = [
  {
    title: "Passage 1: The First Hot Air Balloon",
    level: "A2 — history / invention story",
    text: [
      "Today, many people fly in airplanes to travel around the world. But before airplanes were invented, two brothers in France built something amazing: the first hot air balloon.",
      "In 1783, two brothers named Joseph and Jacques Montgolfier built a huge balloon made of paper and cloth. They filled it with hot air from a fire. Hot air is lighter than cold air, so the balloon slowly rose up into the sky.",
      "The brothers wanted to test if it was safe before a human tried it. So, for the very first flight, they did not send a person. Instead, they put a sheep, a duck, and a rooster inside a basket under the balloon. The animals flew for about eight minutes before landing safely in a field.",
      "The King of France watched the flight and was very impressed. A few months later, two brave men flew in a hot air balloon for the first time. This exciting invention showed the world that humans could finally travel through the sky.",
    ],
    questions: [
      { q: "1. What is the main idea of the passage?", opts: ["Burning wood inside a basket is extremely dangerous.", "Sheep and ducks are naturally better at flying than other animals.", "Two brothers built the world's very first airplane.", "Animals safely completed the first-ever flight in a hot air balloon."], ans: 3 },
      { q: "2. According to the passage, why did the balloon rise into the sky?", opts: ["The animals inside made it lighter.", "Hot air is lighter than cold air.", "The paper material floats naturally.", "The King of France pushed it upward."], ans: 1 },
      { q: "3. Who flew in the very first hot air balloon flight?", opts: ["The King of France and his family.", "A sheep, a duck, and a rooster.", "Two brave men from the village.", "The Montgolfier brothers themselves."], ans: 1 },
      { q: "4. In paragraph 3, the phrase basket under the balloon most nearly means:", opts: ["a container that hung below the balloon", "a type of cloth used to make the balloon", "a fire used to heat the air inside", "a field where the balloon landed"], ans: 0 },
      { q: "5. What can be inferred about why the brothers used animals first?", opts: ["Animals were lighter and easier to fit inside the basket.", "The King of France ordered them to use animals instead.", "They did not have enough money to find a human passenger.", "They wanted to know if flying was safe before risking a person."], ans: 3 },
    ],
  },
  {
    title: "Passage 2: Town Cake Contest",
    level: "A2 — notice / blog article / interview set",
    sections: [
      {
        label: "Section A: Notice — Sweet Town Baking Contest",
        paragraphs: [
          "Do you love to bake? Join our Sweet Town Baking Contest! Bakers of all ages and skill levels are welcome to enter. Bring your best homemade cake to the Town Hall before 10:00 AM on Saturday. Our friendly judges will taste every cake and choose three winners. The first-place winner will receive a $100 prize and a trophy. This is a fun way to share your baking with the whole community!",
        ],
      },
      {
        label: "Section B: The Joy of Baking — Home Life Magazine",
        paragraphs: [
          "Many people say that baking is more than just making food. It is a relaxing hobby that helps people forget about their busy lives. When you bake, you must measure your sugar and flour very carefully. This careful process helps your mind slow down and focus on one simple task.",
          "Baking also brings people together. A homemade cake is something special that you can share with your family, friends, or neighbors. Giving someone a slice of your cake is a small act of kindness. Many bakers say that seeing someone smile after eating their cake makes all the hard work worth it.",
        ],
      },
      {
        label: "Section C: Interview — The Young Baker",
        paragraphs: [
          "I spoke with Emily, a sixteen-year-old student, about her hobby. \"I started baking last year when I was stressed about school exams,\" Emily said. \"Measuring the sugar and flour carefully helped me relax and stop worrying for a while.\"",
          "Emily recently entered the Sweet Town Baking Contest with her chocolate cake. \"I was so surprised when they called my name as the winner! I shared a big piece of my winning cake with all my friends at school the next day. Seeing them enjoy it made me even happier than winning the prize money.\"",
        ],
      },
    ],
    questions: [
      { q: "1. (Section A) What is the main purpose of the notice?", opts: ["To complain about how contest judges are chosen.", "To invite bakers of all levels to enter a contest.", "To ask the supermarket to lower its prices.", "To sell homemade cakes to the community."], ans: 1 },
      { q: "2. (Section A) According to Section A, when must bakers bring their cakes?", opts: ["Before the judges arrive on Sunday.", "Any time during the week.", "Before 10:00 AM on Saturday.", "After 10:00 PM on Friday."], ans: 2 },
      { q: "3. (Section B) What is the main idea of Section B?", opts: ["A cake should never be shared with more than one person.", "Baking is a relaxing hobby that also makes people happy.", "Cooking dinner is always more enjoyable than baking.", "Sugar and flour are unhealthy ingredients to use often."], ans: 1 },
      { q: "4. (Section B) In paragraph 2, the word sharing most nearly means:", opts: ["buying something at a store", "throwing something in the trash", "giving part of something to others", "keeping something only for yourself"], ans: 2 },
      { q: "5. (Section B) According to Section B, what helps a baker's mind slow down?", opts: ["Measuring ingredients carefully.", "Watching cooking videos.", "Baking as fast as possible.", "Eating cake while baking."], ans: 0 },
      { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To interview the teenager who won the baking contest.", "To complain about waking up early on weekends.", "To advertise Emily's cake for sale at the supermarket.", "To explain study tips for stressful school exams."], ans: 0 },
      { q: "7. (Section C) According to Section C, what kind of cake did Emily bake?", opts: ["Lemon cake.", "Strawberry cake.", "Chocolate cake.", "Vanilla cake."], ans: 2 },
      { q: "8. (Section C) How did Emily feel when they called her name as the winner?", opts: ["A little angry.", "Completely calm.", "Very surprised.", "Slightly bored."], ans: 2 },
      { q: "9. (Sections B and C) What connects Emily's story in Section C to the ideas in Section B?", opts: ["Emily explains why sugar and flour must be measured exactly.", "Emily proves that baking is too stressful for teenagers.", "Emily shows that cooking dinner is easier than baking a cake.", "Emily shared her winning cake with friends, reflecting Section B's idea about sharing."], ans: 3 },
      { q: "10. (Texts A and C) Based on Section A, was Emily's cake ready before the contest deadline?", opts: ["No, she arrived after the judges had already left.", "No, she forgot to bring her cake at all.", "Yes, but the judges did not taste it.", "Yes, she brought it in time and it won a prize."], ans: 3 },
    ],
  },
];

function pad(n) { return n < 10 ? "0" + n : String(n); }
function letter(i) { return String.fromCharCode(65 + i); }

export default function ReadingA2_6() {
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
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#fff", letterSpacing: .5 }}>A2 READING PRACTICE — TEST 6</h2>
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
