import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const examDB = [
  {
    title: "Passage 1: How Penguins Stay Warm",
    level: "A2 — science / animal story",
    text: [
      "Emperor penguins are amazing birds. They live in Antarctica, which is the coldest place on Earth. The wind is terrible, and the land is covered in ice. But these penguins do not freeze. How do they stay warm in such a dangerous place?",
      "First, penguins have special bodies. They have a thick layer of fat under their skin. They also have thousands of small, tight feathers that keep the cold water and wind away from their skin. It is like wearing a very warm, waterproof coat.",
      "However, their bodies are not enough when the winter wind is blowing hard. To survive, the penguins use a smart trick. Hundreds of penguins stand very close together in a large circle. This is called a \"huddle.\" By standing together, they share their body heat, making the middle of the circle very warm.",
      "The penguins on the outside of the circle take the cold wind. But they do not stay there forever. The penguins slowly move. The ones on the outside move to the warm inside, and the ones on the inside move out. By working together, the whole group survives the freezing winter.",
    ],
    questions: [
      { q: "1. What is the main idea of the passage?", opts: ["How penguins use their bodies and teamwork to stay warm in the cold.", "Emperor penguins are the only birds that can fly in Antarctica.", "Wind and ice are bad for penguin feathers.", "Antarctica is too dangerous for birds to live."], ans: 0 },
      { q: "2. According to the passage, what acts like a \"waterproof coat\" for the penguin?", opts: ["The warm wind in the winter.", "The thick ice on the ground.", "A special jacket made of fat.", "Their small, tight feathers."], ans: 3 },
      { q: "3. In paragraph 3, the word huddle most nearly means:", opts: ["spread far apart across the ice", "search underwater for food", "sleep alone away from the group", "stand very close together in a group"], ans: 3 },
      { q: "4. What happens to the penguins on the outside of the circle?", opts: ["They slowly move to the warm middle of the circle.", "They freeze because nobody helps them.", "They eat fish while the other penguins sleep.", "They leave the group and build a house."], ans: 0 },
      { q: "5. What can be inferred about Emperor penguins?", opts: ["They prefer to live in hot weather.", "They would die if they did not have thick fat and feathers.", "They hate being close to other penguins.", "They use the sun to stay warm in the winter."], ans: 1 },
    ],
  },
  {
    title: "Passage 2: The New Pool",
    level: "A2 — notice / magazine article / interview set",
    sections: [
      {
        label: "Section A: Notice — City Indoor Swimming Pool",
        paragraphs: [
          "Great news for the community! The new City Indoor Swimming Pool opens this Friday. Because the pool is indoors, the water is warm, and you can swim all year, even when it is snowing outside! The pool is open every day from 8:00 AM to 8:00 PM. A daily ticket for an adult is $5. Children under 10 years old swim for free. We also have a special area with shallow water for beginners. Remember to bring your own towel and swimming cap.",
        ],
      },
      {
        label: "Section B: The Best Exercise for Your Body — Health and Fitness News",
        paragraphs: [
          "Many people want to exercise, but running or lifting weights can hurt their knees or backs. For these people, swimming is the perfect solution. Doctors say that swimming is one of the best exercises you can do. When you swim, the water holds your body up. This means there is no heavy impact on your bones and joints. You can move your arms and legs without feeling pain. This makes swimming very safe for older people or people recovering from injuries.",
          "Also, swimming is a full-body workout. When you swim, you use your arms, back, stomach, and legs all at the same time. It makes your heart strong and builds healthy muscles. Because you are in the water, you don't feel sweaty, which makes the exercise feel very refreshing.",
        ],
      },
      {
        label: "Section C: Interview — Grandpa's New Routine",
        paragraphs: [
          "Mr. Benson is 68 years old. Walking used to be his favorite activity, but recently, his knees started to hurt. Last Friday, he visited the new City Indoor Pool with his 8-year-old grandson, Leo. \"I couldn't walk in the park anymore without pain,\" Mr. Benson said. \"But in the water, I feel like a young man. The warm water makes my knees feel great, and I can move without hurting.\"",
          "Mr. Benson loves the new facility. \"Leo and I go every Sunday now,\" he smiled. \"Leo plays in the shallow area, and I swim slowly in the deep area. It is a wonderful way to spend time with my grandson and get my exercise. I feel much stronger than I did a month ago.\"",
        ],
      },
    ],
    questions: [
      { q: "1. (Section A) What is the main purpose of the notice?", opts: ["To sell swimming caps and towels.", "To warn people about swimming when it is snowing.", "To ask adults for $5 to fix the old pool.", "To announce the opening of a new indoor pool."], ans: 3 },
      { q: "2. (Section A) According to Section A, who does not have to pay to swim?", opts: ["Children under 10 years old.", "Beginners in the shallow water.", "All adults.", "People who bring their own towel."], ans: 0 },
      { q: "3. (Section B) What is the main idea of Section B?", opts: ["Doctors recommend avoiding all forms of exercise after an injury.", "Running is the only exercise that builds strong muscles.", "Swimming is a safe, full-body exercise with many health benefits.", "You must already be very fit before you try swimming."], ans: 2 },
      { q: "4. (Section B) In paragraph 1, the word injuries most nearly means:", opts: ["physical damage or pain to the body", "a long-distance running race", "heavy equipment used at the gym", "a type of healthy exercise"], ans: 0 },
      { q: "5. (Section B) According to Section B, why is swimming safe for your joints?", opts: ["Because you have to wear a swimming cap.", "Because you don't use your legs when you swim.", "Because the water holds your body up and reduces impact.", "Because the water is always very hot."], ans: 2 },
      { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To explain how to build a swimming pool for a grandson.", "To share a grandfather's positive experience at the new pool.", "To argue that children should not play in the shallow area.", "To complain about the pain in Mr. Benson's knees."], ans: 1 },
      { q: "7. (Section C) Why did Mr. Benson stop walking in the park?", opts: ["He lost his favorite walking shoes.", "His knees started to hurt when he walked.", "The park was closed because of the snow.", "His grandson did not like the park."], ans: 1 },
      { q: "8. (Section C) According to Mr. Benson, what does he do on Sundays?", opts: ["He watches his grandson play soccer.", "He sleeps all day because his knees hurt.", "He goes swimming with his grandson, Leo.", "He goes walking in the park alone."], ans: 2 },
      { q: "9. (Sections B and C) How does Mr. Benson's story in Section C relate to the ideas in Section B?", opts: ["Mr. Benson proves that only children should use the shallow pool area.", "Mr. Benson explains why running is better exercise than swimming.", "Mr. Benson shows that swimming can be uncomfortable for older adults.", "Mr. Benson's experience shows how swimming reduces joint pain, just as Section B explains."], ans: 3 },
      { q: "10. (Sections A and C) Based on Section A, how much does a ticket cost for Leo, the 8-year-old grandson?", opts: ["$5", "He cannot enter the pool.", "It is free.", "$10"], ans: 2 },
    ],
  },
];

function pad(n) { return n < 10 ? "0" + n : String(n); }
function letter(i) { return String.fromCharCode(65 + i); }

export default function ReadingA2_7() {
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
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#fff", letterSpacing: .5 }}>A2 READING PRACTICE — TEST 7</h2>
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
