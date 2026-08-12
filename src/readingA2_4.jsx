import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const examDB = [
  {
    title: "Passage 1: The First Sandwich",
    level: "A2 — history / origin story",
    text: [
      "Today, people all over the world eat sandwiches for lunch. But where did this famous food come from? The story begins in England in the 1700s with a man named John Montagu. He was an important man, known as the 4th Earl of Sandwich.",
      "John Montagu loved to play card games with his friends. He played for many hours at a time. One day, he was very hungry, but he did not want to stop his game to eat a meal with a fork and knife. He also did not want to get his cards dirty with meat.",
      "So, John had a clever idea. He asked his cook to put a piece of meat between two pieces of bread. This way, he could hold his food in one hand and play cards with his other hand. His hands stayed perfectly clean. Soon, his friends saw this and asked the cook to give them \"the same as Sandwich.\" That is how the popular food got its name.",
    ],
    questions: [
      { q: "1. What is the main idea of the passage?", opts: ["English cooks in the 1700s were famous worldwide.", "A nobleman refused to ever eat meat again.", "A clever idea born from a card game created a famous food.", "It is important to always wash your hands before a meal."], ans: 2 },
      { q: "2. According to the passage, why didn't John Montagu want to stop playing cards?", opts: ["He was losing the game to his friends.", "He was waiting for his cook to buy more bread.", "He did not want to stop to eat with a fork and knife.", "He was not hungry enough to eat a big meal."], ans: 2 },
      { q: "3. In paragraph 2, the word clean most nearly means:", opts: ["freshly washed with soap", "not dirty", "very shiny and new", "completely empty"], ans: 1 },
      { q: "4. What did John's friends ask the cook to give them?", opts: ["A new card game to play.", "A clean fork and knife.", "A big piece of cooked meat.", "The same food as Sandwich."], ans: 3 },
      { q: "5. What can be inferred about the sandwich?", opts: ["It was the very first food ever prepared in England.", "It was designed to help busy people eat quickly and cleanly.", "It was meant to be eaten slowly over several hours.", "It could only be eaten by wealthy noblemen like Sandwich."], ans: 1 },
    ],
  },
  {
    title: "Passage 2: City Soccer Club",
    level: "A2 — notice / magazine article / interview set",
    sections: [
      {
        label: "Section A: Notice — City Soccer Club",
        paragraphs: [
          "Do you want to play sports and have fun? Join the City Soccer Club! We meet every Saturday morning at 10:00 AM at Central Park. Adults (18 years and older) of all levels are welcome to join. You do not need to be an expert to play with us. It is completely free to play every week, but if you want to join a team, you must pay $20 to buy the official blue club uniform. Send us an email today to sign up!",
        ],
      },
      {
        label: "Section B: The Benefits of Team Sports — Health Today Magazine",
        paragraphs: [
          "Playing a sport like soccer or basketball is a great way to exercise. Running and jumping help you build strong muscles and a healthy heart. But did you know that playing on a team is also very good for your mind?",
          "When you play a team sport, you learn how to work with other people to win a game. You cannot do everything alone. You have to pass the ball and communicate with your teammates. Also, joining a team is the easiest way to make new friends. Many adults feel lonely because they only go to work and go home. When you play on a team, you meet people who like the same things you do. You start to feel like you belong to a big family.",
        ],
      },
      {
        label: "Section C: Interview — Mike's New Friends",
        paragraphs: [
          "Mike is 30 years old. He moved to the city last year for a new job. I asked Mike about his first few months in the city. \"I didn't know anyone here,\" Mike said. \"I felt very lonely. I only went to the office and then watched TV at home. Then, I saw a notice for the City Soccer Club on the internet.\"",
          "Mike decided to send an email and join the club. \"It changed my life,\" he smiled. \"At first, I was a terrible player, but nobody cared. We just wanted to have fun. Now I have 15 new friends. We play soccer on Saturdays, and then we go eat pizza together. I finally feel at home in this city.\"",
        ],
      },
    ],
    questions: [
      { q: "1. (Section A) What is the main purpose of the notice?", opts: ["To warn residents about noise in Central Park.", "To recruit a professional coach for the team.", "To invite adults to join a casual soccer group.", "To sell soccer equipment to local schools."], ans: 2 },
      { q: "2. (Section A) According to Section A, what do people have to buy to join a team?", opts: ["A ticket for Central Park.", "A new soccer ball.", "A pair of new shoes.", "A blue uniform for $20."], ans: 3 },
      { q: "3. (Section B) What is the main idea of Section B?", opts: ["Team sports benefit both your physical health and your mental well-being.", "Only fast runners can have a healthy heart.", "Most adults are too exhausted after work to exercise.", "Soccer is a much better sport than basketball."], ans: 0 },
      { q: "4. (Section B) In paragraph 2, the word communicate most nearly means:", opts: ["talk and share information", "train alone every day", "wait quietly on the side", "compete against each other"], ans: 0 },
      { q: "5. (Section B) According to Section B, why do team sports help adults who feel lonely?", opts: ["They spend more time at the office.", "They meet people and make new friends.", "They learn how to play basketball alone.", "They can go home early from work."], ans: 1 },
      { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To explain the official rules of playing soccer.", "To review the television shows available in the city.", "To ask readers to donate money for team pizza nights.", "To share how joining a team helped a lonely man make friends."], ans: 3 },
      { q: "7. (Section C) Why was Mike lonely when he first arrived in the city?", opts: ["He moved to a new place and didn't know anyone.", "He lost his television.", "He hated his new job at the office.", "He was a terrible soccer player."], ans: 0 },
      { q: "8. (Section C) According to Mike, what does the team do after playing soccer?", opts: ["They go to the office to work.", "They practice for 15 more hours.", "They watch TV together at Mike's house.", "They go eat pizza together."], ans: 3 },
      { q: "9. (Texts B and C) What connects Mike's story in Section C to the ideas in Section B?", opts: ["Mike explains the exact rules for passing the ball during a match.", "Mike's experience shows how joining a team helped him overcome loneliness, as Section B describes.", "Mike shows that team sports are only enjoyable for expert players.", "Mike proves that working at an office is the best way to make friends."], ans: 1 },
      { q: "10. (Texts A and C) Based on the three sections, what did Mike buy when he joined a team in the club?", opts: ["A blue uniform for $20.", "A new television.", "A box of pizza.", "A ticket to the city."], ans: 0 },
    ],
  },
];

function pad(n) { return n < 10 ? "0" + n : String(n); }
function letter(i) { return String.fromCharCode(65 + i); }

export default function ReadingA2_4() {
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
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#fff", letterSpacing: .5 }}>A2 READING PRACTICE — TEST 4</h2>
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
