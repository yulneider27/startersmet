import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const examDB = [
  {
    title: "Passage 1: The Clever Crows",
    level: "A2 — nature / animal behavior story",
    text: [
      "Crows are black birds that live all over the world. Most people think birds are not very smart, but crows are highly intelligent. They can solve problems, play games, and even use tools, which is something very few animals can do.",
      "In Japan, scientists watched crows do something amazing. The crows found nuts with very hard shells. The birds wanted to eat the nuts, but they could not break the shells with their beaks. So, the crows flew to a busy street and dropped the nuts onto the road. They waited for cars to drive over the nuts and break the shells.",
      "However, walking on the street to eat the broken nut was dangerous because of the traffic. To stay safe, the crows learned to wait next to a pedestrian crosswalk. When the traffic light turned red and the cars stopped, the crows walked onto the street with the people, safely ate their food, and flew away before the light turned green again.",
    ],
    questions: [
      { q: "1. What is the main idea of the passage?", opts: ["Crosswalks were built in Japan to protect birds.", "Crows are intelligent birds that solve problems using their environment.", "Nuts with hard shells cannot be eaten by any bird.", "Crows in Japan are afraid of moving cars."], ans: 1 },
      { q: "2. According to the passage, what was the crows' problem?", opts: ["They did not know which nuts were safe to eat.", "They could not find enough nuts to eat in the city.", "They could not break open the hard shells of the nuts.", "They were afraid to fly near busy streets."], ans: 2 },
      { q: "3. In paragraph 3, the word safely most nearly means:", opts: ["without being seen by anyone", "without being hurt or harmed", "with a lot of difficulty", "very slowly and carefully"], ans: 1 },
      { q: "4. How did the crows make sure they didn't get hit by cars?", opts: ["They only dropped their nuts very early in the morning.", "They asked pedestrians to carry the nuts for them.", "They built small nests in the middle of the road.", "They waited beside the crosswalk until the traffic light turned red."], ans: 3 },
      { q: "5. What can be inferred about crows from this story?", opts: ["Crows cannot see the color red at all.", "Crows are the only birds that live in Japanese cities.", "Crows learned to understand a pattern in human traffic signals.", "Crows dislike the taste of nuts compared to other food."], ans: 2 },
    ],
  },
  {
    title: "Passage 2: City Park Garden Club",
    level: "A2 — notice / blog article / interview set",
    sections: [
      {
        label: "Section A: Notice — City Park Garden Club",
        paragraphs: [
          "Do you love plants? Join the new City Park Garden Club! The city has given us a large piece of land next to the library to start a community garden. We will plant tomatoes, carrots, flowers, and much more. The club meets every Saturday morning at 9:00 AM. Membership is $10 a month, which pays for the seeds and water. Whether you are an expert gardener or a complete beginner, everyone is welcome. Come get your hands dirty and grow fresh food with your neighbors!",
        ],
      },
      {
        label: "Section B: The Magic of Growing Food — Green Earth Blog",
        paragraphs: [
          "Today, most people buy their vegetables in a plastic bag at the supermarket. But starting your own garden is becoming very popular again. Growing your own food has two main benefits. First, home-grown vegetables usually taste much better than supermarket vegetables. Tomatoes from a store are picked early and travel in trucks for many days. A tomato from your garden is fresh and full of flavor.",
          "Second, gardening is great exercise and good for your mind. Digging in the dirt and watering plants helps people relax and forget about their stress. Doctors say that spending time outside in the sun and fresh air makes people happier.",
        ],
      },
      {
        label: "Section C: Interview — Sarah's Big Carrots",
        paragraphs: [
          "Sarah is a 30-year-old nurse. Her job is very busy and stressful. Two months ago, she joined the City Park Garden Club. \"I didn't know anything about plants,\" Sarah smiled. \"But the other people in the club helped me. I decided to plant carrots. I went to the park every Saturday to water them and pull out the bad weeds.\"",
          "Last week, Sarah finally pulled her carrots out of the ground. \"They were huge!\" she said. \"I took them home and made a salad. They were the sweetest carrots I have ever eaten. But the best part is how I feel. After a long week at the hospital, digging in the quiet garden makes all my stress disappear.\"",
        ],
      },
    ],
    questions: [
      { q: "1. (Section A) What is the main purpose of the notice?", opts: ["To sell fresh vegetables grown in the park.", "To ask for money to build a bigger library.", "To warn visitors about wild animals in the park.", "To invite neighbors to join a new community garden."], ans: 3 },
      { q: "2. (Section A) According to Section A, what does the $10 fee pay for?", opts: ["Seeds and water for the plants.", "The piece of land next to the library.", "Garden tools and gloves for members.", "Books borrowed from the library."], ans: 0 },
      { q: "3. (Section B) What is the main idea of Section B?", opts: ["Only expert gardeners can grow good tomatoes at home.", "Supermarkets should stop selling fresh vegetables.", "Vegetables from trucks always taste better than home-grown ones.", "Growing your own food tastes better and is good for your health."], ans: 3 },
      { q: "4. (Section B) In paragraph 1, the word flavor most nearly means:", opts: ["how something smells", "how something tastes", "how something looks", "how heavy something is"], ans: 1 },
      { q: "5. (Section B) According to Section B, why do store tomatoes taste different?", opts: ["They are transported in very cold trucks.", "They are grown using only artificial light.", "They are picked early and travel for many days before selling.", "They are picked only during the winter season."], ans: 2 },
      { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To share how gardening helped a busy nurse relax.", "To compare carrots with other vegetables.", "To complain about the weeds in the community garden.", "To explain the daily duties of a hospital nurse."], ans: 0 },
      { q: "7. (Section C) Why did Sarah join the garden club?", opts: ["She wanted to sell vegetables to her neighbors.", "She wanted to relax and reduce stress from her job.", "She wanted to save money on groceries.", "She wanted to learn how to become a chef."], ans: 1 },
      { q: "8. (Section C) According to Sarah, how did her carrots taste?", opts: ["They had almost no flavor at all.", "They tasted similar to store-bought carrots.", "They were bitter and hard to eat.", "They were the sweetest she had ever eaten."], ans: 3 },
      { q: "9. (Texts B and C) What connects Sarah's experience in Section C to the ideas in Section B?", opts: ["Sarah shows that carrots are harder to grow than tomatoes.", "Sarah explains why supermarket vegetables travel in trucks.", "Sarah's stress disappeared while gardening, just as Section B describes.", "Sarah proves that gardening makes people more tired at work."], ans: 2 },
      { q: "10. (Texts A and C) Based on the three sections, where did Sarah grow her big carrots?", opts: ["On the piece of land next to the library.", "In a large field outside the city.", "At the hospital where she works.", "Inside her small apartment."], ans: 0 },
    ],
  },
];

function pad(n) { return n < 10 ? "0" + n : String(n); }
function letter(i) { return String.fromCharCode(65 + i); }

export default function ReadingA2_2() {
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
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#fff", letterSpacing: .5 }}>A2 READING PRACTICE — TEST 2</h2>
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
