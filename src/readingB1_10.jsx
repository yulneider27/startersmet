import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const examDB = [
  {
    title: "Passage 1: The Tomato Timer Strategy",
    level: "B1 — self-help / productivity story",
    text: [
      "Do you ever sit down to study or work, but find yourself checking your phone or watching videos instead? Staying focused is a major challenge in the modern world. In the late 1980s, a university student named Francesco Cirillo was struggling to study for his exams. He felt easily distracted and overwhelmed by the amount of work he had to do. To fix his problem, he invented a time-management system that is now used by millions of people: The Pomodoro Technique.",
      "The word \"pomodoro\" means tomato in Italian. Cirillo named his system after the small, tomato-shaped kitchen timer he used to track his work. The technique is incredibly simple. You set a timer for 25 minutes and work on a single task with zero distractions. You cannot check your email or look at your phone. When the timer rings, you take a short, 5-minute break to rest your brain.",
      "This 30-minute cycle is called one \"Pomodoro.\" After completing four Pomodoros, you take a longer break of 15 to 30 minutes. The psychology behind the technique is highly effective. Looking at three hours of studying can feel impossible, making you want to procrastinate. However, anyone can focus for just 25 minutes. By breaking a massive project into small, manageable pieces, the Pomodoro Technique reduces anxiety and trains the brain to ignore distractions.",
    ],
    questions: [
      { q: "1. What is the main idea of the passage?", opts: ["University exams in the 1980s were much harder than they are today.", "Tomatoes are the best food to eat when studying for an exam.", "Cell phones have completely destroyed the human ability to learn.", "A student invented a simple, time-based strategy to improve focus and productivity."], ans: 3 },
      { q: "2. According to the passage, what exactly is one \"Pomodoro\"?", opts: ["A 25-minute period of focused work followed by a 5-minute break.", "A 3-hour study session with no breaks allowed.", "A small tomato eaten before taking a difficult university exam.", "A 5-minute period of intense studying followed by a 25-minute break."], ans: 0 },
      { q: "3. In paragraph 3, the word procrastinate most nearly means:", opts: ["delay or put off doing something", "study efficiently", "complain loudly", "finish quickly"], ans: 0 },
      { q: "4. How does the Pomodoro Technique help reduce anxiety?", opts: ["It completely eliminates the need to take exams.", "It requires students to study with their friends in groups.", "It breaks a massive project down into small, manageable pieces.", "It allows students to check their phones every five minutes."], ans: 2 },
      { q: "5. What can be inferred about Francesco Cirillo before he invented the technique?", opts: ["He was struggling with his attention and avoiding his work.", "He was already a famous psychologist working at a university.", "He was completely failing all of his classes.", "He was an expert at cooking Italian food."], ans: 0 },
    ],
  },
  {
    title: "Passage 2: The Tiny House Expo",
    level: "B1 — festival announcement / article / interview set",
    sections: [
      {
        label: "Section A: Festival Announcement — The Tiny House Expo",
        paragraphs: [
          "Have you ever dreamed of living a simpler life? Come to the County Fairgrounds this weekend for the 3rd Annual \"Tiny House Expo.\" Explore over 30 fully built tiny homes, all measuring under 400 square feet. Walk inside to see how clever design allows for a kitchen, bathroom, and bed in such a small space. Builders will be available to answer your questions about construction, plumbing, and legal parking rules. Tickets are $10 at the gate. Food trucks and live music will be available all afternoon.",
        ],
      },
      {
        label: "Section B: The Tiny House Movement — Modern Living Magazine",
        paragraphs: [
          "In recent years, a growing number of people are rejecting the idea that \"bigger is better.\" They are joining the Tiny House Movement, choosing to live in homes that are often the size of a standard parking space. But why would someone voluntarily live in such a cramped environment?",
          "For most, the main reason is financial freedom. Traditional houses are very expensive, requiring large mortgages that take 30 years to pay off. Tiny houses cost a fraction of the price, allowing owners to live without heavy debt. Because the space is so small, utility bills for electricity and heating are incredibly low. Additionally, tiny living forces people to declutter. You cannot buy unnecessary clothes, gadgets, or furniture because there is simply no room for them. Proponents of the movement argue that owning fewer things leads to a more peaceful, stress-free life, where experiences matter more than physical possessions.",
        ],
      },
      {
        label: "Section C: Interview — Living Large in a Small Space",
        paragraphs: [
          "Mark and Lisa are a married couple who sold their large suburban home two years ago to build a 250-square-foot tiny house on wheels. I visited them to see what tiny living is really like. \"The first month was really difficult,\" Lisa admitted. \"We bumped into each other constantly, and I missed having a large bathtub. We had to learn how to communicate better and give each other space by stepping outside.\"",
          "Despite the initial challenges, the couple loves their new lifestyle. \"We are debt-free,\" Mark explained. \"Because our house is on wheels, we can travel the country. If we get tired of the mountains, we just attach the house to our truck and drive to the beach.\" Lisa added, \"When you have a big house, you spend all weekend cleaning it. Now, it takes me 15 minutes to clean the entire house. It gives us so much free time to actually go outside and enjoy our lives.\"",
        ],
      },
    ],
    questions: [
      { q: "1. (Section A) What is the primary purpose of the announcement?", opts: ["To explain the legal process required to build a traditional house.", "To warn visitors that parking a tiny house in the city is illegal.", "To compare the price of tiny houses with the price of apartments.", "To invite the public to an event showcasing very small, fully built homes."], ans: 3 },
      { q: "2. (Section A) According to Section A, what is the maximum size of the homes at the Expo?", opts: ["Under 10 square feet.", "Under 400 square feet.", "Over 1,000 square feet.", "Exactly 10 square feet."], ans: 1 },
      { q: "3. (Section B) What is the main idea of Section B?", opts: ["Electricity bills are getting too expensive for modern families to pay.", "Traditional large houses are the only way to be happy.", "People should throw away all their clothes and furniture immediately.", "People are choosing to live in tiny houses for financial and psychological benefits."], ans: 3 },
      { q: "4. (Section B) In paragraph 2, the word fraction most nearly means:", opts: ["a mathematical test", "a completely broken piece", "a small part or amount", "an expensive error"], ans: 2 },
      { q: "5. (Section B) According to Section B, how does a tiny house change a person's shopping habits?", opts: ["They buy fewer unnecessary things because there is no room to put them.", "They are forced to buy expensive, custom-made clothes.", "They buy more furniture to fill up the empty spaces.", "They stop shopping completely because stores are too far away."], ans: 0 },
      { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To explain the legal process of attaching a house to a truck.", "To share a real couple's experiences, both good and bad, of living in a tiny house.", "To argue that married couples should never live in small spaces.", "To complain about the difficulty of cleaning large suburban homes."], ans: 1 },
      { q: "7. (Section C) What was one of the challenges Lisa faced during her first month in the tiny house?", opts: ["She could not figure out how to drive the truck.", "She had to pay a very large mortgage to the bank.", "She spent all weekend cleaning the house.", "She constantly bumped into Mark due to the small space."], ans: 3 },
      { q: "8. (Section C) According to Mark, what is a major advantage of having a house on wheels?", opts: ["They can hide from their annoying neighbors.", "They can travel to different locations easily.", "They can drive the house directly into the supermarket.", "They can avoid paying for electricity."], ans: 1 },
      { q: "9. (Cross-Text) How does the interview in Section C support the points made in Section B?", opts: ["It explains the specific materials used to build a house on wheels.", "It proves that tiny houses are too small for more than one person to live in comfortably.", "Mark and Lisa's debt-free lifestyle is a real-life example of the financial freedom described in Section B.", "It shows that couples always disagree about giving up a traditional home."], ans: 2 },
      { q: "10. (Cross-Text) Based on the three sections, if Mark and Lisa went to the event in Section A, what could they do?", opts: ["They could buy a massive 1,000-square-foot house.", "They could answer people's questions about living in a space under 400 square feet.", "They could complain to the builders about their large mortgage.", "They could learn how to play live music."], ans: 1 },
    ],
  },
];

function pad(n) { return n < 10 ? "0" + n : String(n); }
function letter(i) { return String.fromCharCode(65 + i); }

export default function ReadingB1_10() {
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
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#fff", letterSpacing: .5 }}>B1 READING PRACTICE — TEST 10</h2>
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
