import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const examDB = [
  {
    title: "Passage 1: Barry the Rescue Dog",
    level: "A2 — personal narrative / animal story",
    text: [
      "Many years ago, in the cold mountains of Switzerland, there was a special kind of dog called the St. Bernard. These dogs were very large and strong. Their job was to help travelers who got lost in the snow.",
      "The most famous of these dogs was named Barry. Barry lived in the mountains in the early 1800s. He had a very good nose and could smell people buried under thick snow. When Barry found a lost person, he barked loudly to call for help from the monks who lived nearby. He also lay down next to the cold person to give them warm body heat.",
      "During his life, Barry saved 40 different people in the mountains. One time, he found a young boy asleep in a dangerous ice cave. Barry woke the boy up and let the boy ride on his back all the way to safety. Today, Barry is remembered as a hero, and you can even see a statue of him in a museum.",
    ],
    questions: [
      { q: "1. What is the main idea of the passage?", opts: ["A brave dog named Barry saved many people in the snow.", "Monks in Switzerland trained dogs to find lost travelers.", "St. Bernard dogs are famous because of their thick, warm fur.", "A young boy got lost inside a dangerous ice cave."], ans: 0 },
      { q: "2. According to the passage, how did Barry find lost people?", opts: ["He listened carefully for their voices.", "He followed their footprints in the snow.", "He used his good nose to smell them.", "He waited for the monks to find them first."], ans: 2 },
      { q: "3. In paragraph 2, the word barked most nearly means:", opts: ["whined because he was hungry", "made a loud, sharp sound to get attention", "howled sadly at the moon", "growled quietly at strangers"], ans: 1 },
      { q: "4. How did Barry help the young boy in the ice cave?", opts: ["He woke the boy up and carried him on his back to safety.", "He guided the boy to walk carefully out of the cave.", "He warmed the boy with his body until morning came.", "He barked loudly and waited for the monks to arrive alone."], ans: 0 },
      { q: "5. What can be inferred about the monks who lived near Barry?", opts: ["They were afraid to go outside in the snow.", "They only traveled to Switzerland in summer.", "They depended on Barry's help to find lost travelers.", "They did not like dogs very much."], ans: 2 },
    ],
  },
  {
    title: "Passage 2: Mario's Cooking School & Cooking at Home",
    level: "A2 — ad / magazine article / interview set",
    sections: [
      {
        label: "Section A: Ad — Mario's Cooking School",
        paragraphs: [
          "Do you want to learn how to cook delicious Italian food? Come to Mario's Cooking School! We offer beginner classes every Tuesday evening from 6:00 PM to 8:00 PM. In our classes, you will learn how to make fresh pasta, tomato sauce, and homemade pizza. The cost is $30 per class, and all ingredients are included. You get to eat everything you make! Call us today to reserve your spot.",
        ],
      },
      {
        label: "Section B: Cooking at Home — Healthy Life Magazine",
        paragraphs: [
          "Many people love going to restaurants because it is easy and fast. However, cooking your own food at home has many big benefits. First, cooking at home saves you a lot of money. Restaurant food is expensive because you pay for the food, the cook, and the waiter. When you buy your own vegetables and meat at the supermarket, it costs much less.",
          "Second, homemade food is usually healthier. In a restaurant, cooks often use a lot of salt, sugar, and oil to make the food taste good. When you cook at home, you control exactly what goes into your meal. You can use fresh vegetables and less oil. Finally, cooking can be a fun and relaxing hobby after a long day at work.",
        ],
      },
      {
        label: "Section C: Interview — Tom's New Hobby",
        paragraphs: [
          "Tom is a 25-year-old mechanic. Last month, he started taking classes at Mario's Cooking School. \"Before the classes, I only ate fast food,\" Tom laughed. \"I tried to cook once, but I burned the chicken, and my house smelled terrible for a week. I was afraid of the kitchen.\"",
          "Now, Tom feels different. \"Mario is a great teacher. He showed me that making pasta is actually very easy. Last weekend, I didn't go to a restaurant. Instead, I invited my friends to my house and cooked pizza for them. They loved it! I save so much money now, and I feel much healthier.\"",
        ],
      },
    ],
    questions: [
      { q: "1. (Section A) What is the main purpose of the ad?", opts: ["To invite people to take a beginner cooking class.", "To offer free pasta delivery to homes.", "To find experienced chefs for a new kitchen.", "To advertise discounted meals at an Italian restaurant."], ans: 0 },
      { q: "2. (Section A) According to Section A, what do students do at the end of the class?", opts: ["They wash the pots and pans before leaving.", "They take the leftover food home in a box.", "They eat the food they made in class.", "They pay an extra fee for the ingredients."], ans: 2 },
      { q: "3. (Section B) What is the main idea of Section B?", opts: ["Restaurants always use the freshest vegetables available.", "Cooking at home saves money and is often healthier.", "Cooking at home takes too much time to be worthwhile.", "Waiters are the main reason restaurant food costs so much."], ans: 1 },
      { q: "4. (Section B) In paragraph 1, the word benefits most nearly means:", opts: ["difficult chores to finish", "good things or advantages", "extra costs you must pay", "small risks or dangers"], ans: 1 },
      { q: "5. (Section B) According to Section B, why is restaurant food often unhealthy?", opts: ["They cook the food more slowly than home cooks do.", "They buy their meat and vegetables at high prices.", "They do not let customers pick their own ingredients.", "They use large amounts of salt, sugar, and oil."], ans: 3 },
      { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To compare being a mechanic with being a chef.", "To share how a man learned to enjoy cooking.", "To criticize Mario's teaching methods.", "To advertise a new fast-food restaurant nearby."], ans: 1 },
      { q: "7. (Section C) Why was Tom afraid of the kitchen before his classes?", opts: ["He burned his chicken and the smell lasted a week.", "He did not enjoy the taste of Italian food.", "He could not afford a good stove.", "He once cut his hand badly while cooking."], ans: 0 },
      { q: "8. (Section C) According to Tom, what did he do last weekend?", opts: ["He burned another meal in his kitchen.", "He worked a double shift at the garage.", "He went to a restaurant with Mario.", "He made pizza at home for his friends."], ans: 3 },
      { q: "9. (Texts B and C) What connects Tom's story in Section C to the ideas in Section B?", opts: ["Tom shows that restaurant meals are healthier than home meals.", "Tom explains why restaurant staff need to use less salt.", "Tom describes how supermarkets choose their prices.", "Tom's experience shows that home cooking can save money and improve health, just as Section B describes."], ans: 3 },
      { q: "10. (Texts A and C) Based on the three sections, where did Tom learn how to make the pizza he served his friends?", opts: ["From an article in Healthy Life Magazine.", "From his friends who came to his house.", "From the Tuesday evening classes at Mario's.", "From eating at fast-food restaurants for years."], ans: 2 },
    ],
  },
];

function pad(n) { return n < 10 ? "0" + n : String(n); }
function letter(i) { return String.fromCharCode(65 + i); }

export default function ReadingA2_1() {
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
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#fff", letterSpacing: .5 }}>A2 READING PRACTICE — TEST 1</h2>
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
