import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const examDB = [
  {
    title: "Passage 1: The Accidental Invention",
    level: "B1 — history / invention story",
    text: [
      "Percy Spencer was an engineer working with radar technology in 1945. One day, while he was standing next to a machine that sent out radio waves, he noticed something strange. A chocolate bar in his pocket had completely melted.",
      "Curious about what happened, Spencer decided to do an experiment. He brought some corn kernels and placed them near the machine. Within minutes, the corn began to pop, creating the world's first microwave popcorn. He realized that the invisible radio waves were producing heat inside the food.",
      "Soon after, Spencer's company built the first microwave oven. However, it did not look like the microwaves we use today. The first model was almost six feet tall, weighed over 700 pounds, and cost about $5,000. Because it was so huge and expensive, only large restaurants and ships bought it.",
      "It took many years of improvements to make the machine smaller and cheaper. By the 1970s, smaller microwaves were finally sold for family kitchens. Today, this accidental discovery has become one of the most common and necessary appliances in the world.",
    ],
    questions: [
      { q: "1. What is the main purpose of the passage?", opts: ["To warn people about the dangers of radio waves.", "To explain how to make popcorn safely in a microwave.", "To tell the story of how the microwave oven was discovered and changed over time.", "To describe the life of Percy Spencer as a radar engineer."], ans: 2 },
      { q: "2. What caused Percy Spencer to start experimenting with radio waves?", opts: ["He needed a faster way to cook his family's dinner.", "He wanted to invent a cooking machine for large restaurants.", "He realized that a candy bar had melted in his pocket.", "His boss told him to create a new kitchen appliance."], ans: 2 },
      { q: "3. In paragraph 3, the word huge most nearly means:", opts: ["remarkably wide", "extremely tall", "extremely narrow", "very big"], ans: 3 },
      { q: "4. What can be inferred about the first microwave oven?", opts: ["It was created intentionally to cook chocolate.", "It was very popular in regular family kitchens in 1945.", "It was much smaller than the radar machines.", "It was too large and costly for normal people to buy."], ans: 3 },
      { q: "5. According to the passage, what did Spencer test immediately after the chocolate bar?", opts: ["He tested a new radar machine.", "He tested corn to see if it would pop.", "He tested an expensive machine on a ship.", "He tested a small microwave for his house."], ans: 1 },
    ],
  },
  {
    title: "Passage 2: A Greener Way to Travel",
    level: "B1 — notice / article / interview set",
    sections: [
      {
        label: "Section A: City Announcement — Ride the City!",
        paragraphs: [
          "Welcome to CityWheels, the new public bicycle program in our town! Starting next Monday, you can find our bright blue bicycles at 50 different stations across the city. Using CityWheels is easy. Just download our mobile app, scan the code on the bicycle, and start riding. The first 30 minutes of every ride are completely free! After that, it costs just $1 per hour. When you are finished, simply park the bike at any official station. Leave your car at home and enjoy the ride!",
        ],
      },
      {
        label: "Section B: Why You Should Ride a Bike",
        paragraphs: [
          "Riding a bicycle is becoming very popular in modern cities, and for good reasons. First, it is an excellent way to exercise. Biking every day strengthens your heart, builds muscle, and helps you stay in shape without paying for an expensive gym. Second, bicycles are great for the environment. Cars produce a lot of air pollution, which makes the air dirty and unhealthy to breathe. Bicycles do not need gas and produce zero pollution. Finally, biking saves money. Drivers have to pay for gas, car repairs, and parking spaces. A bicycle requires very little maintenance, and parking is usually free. By choosing a bike, you protect your health, the planet, and your wallet.",
        ],
      },
      {
        label: "Section C: A Commuter's Story — Sarah's Morning",
        paragraphs: [
          "For five years, Sarah drove her car to work every morning. \"The traffic was terrible,\" Sarah explains. \"It took me 45 minutes to drive just a few miles. I always arrived at the office feeling stressed and tired.\" Last month, Sarah decided to change her routine. She stopped driving and started riding a bicycle to work. \"Now, my trip only takes 20 minutes,\" she says with a smile. \"I use the bike lanes, so I never get stuck in traffic.\" Sarah also noticed a change in how she feels. \"I have more energy during the day, and I am saving a lot of money. I don't think I will ever go back to driving to work.\"",
        ],
      },
    ],
    questions: [
      { q: "1. (Section A) What is the main purpose of Section A?", opts: ["To list the bike lanes that are currently closed for repairs.", "To compare the price of bicycles with the price of gym memberships.", "To explain the steps for repairing a bicycle at an official station.", "To introduce a new public bicycle-sharing system to city residents."], ans: 3 },
      { q: "2. (Section A) According to Section A, how much does a 20-minute ride cost?", opts: ["It is completely free.", "It depends on where you park the bike.", "It costs the price of the mobile app.", "It costs exactly $1."], ans: 0 },
      { q: "3. (Section B) What is the main idea of Section B?", opts: ["The best ways to avoid traffic jams in modern cities.", "The physical, environmental, and financial benefits of riding a bike.", "The negative health effects of driving cars in the city.", "The reasons why gym memberships are too expensive."], ans: 1 },
      { q: "4. (Section B) In Section B, paragraph 2, the word pollution most nearly means:", opts: ["dirty and harmful air", "loud city noises", "heavy traffic", "expensive gas"], ans: 0 },
      { q: "5. (Section B) According to Section B, why do bicycle riders save money?", opts: ["Because they do not have to buy gas or pay for parking spaces.", "Because bicycle parking is very expensive.", "Because bicycles are always faster than cars.", "Because gyms are giving free memberships to bikers."], ans: 0 },
      { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To advertise a new type of car that avoids traffic.", "To share a personal story about switching from driving to biking.", "To explain how to build safe bike lanes.", "To complain about the bad drivers in Sarah's city."], ans: 1 },
      { q: "7. (Section C) How long does Sarah's trip to work take now?", opts: ["One hour", "30 minutes", "20 minutes", "45 minutes"], ans: 2 },
      { q: "8. (Section C) What can be inferred about Sarah?", opts: ["She feels much happier and healthier since she started biking.", "She works in an office that is 45 miles away.", "She plans to buy a faster car next month.", "She misses driving to work in the morning."], ans: 0 },
      { q: "9. (Cross-Text) What does Sarah's story in Section C add to the claims made in Section B?", opts: ["It shows that biking only works for people who live extremely close to their office.", "It shows that gym memberships are actually cheaper than owning a bicycle.", "It gives a concrete, personal example of the time, money, and energy benefits described in Section B.", "It proves that bike lanes are more dangerous than the main road."], ans: 2 },
      { q: "10. (Cross-Text) Based on the three sections, what is the most likely way Sarah gets her bicycle?", opts: ["She borrows it from a coworker.", "She bought it from a large car company.", "She found a broken bike and fixed it.", "She uses the mobile app mentioned in Section A."], ans: 3 },
    ],
  },
];

function pad(n) { return n < 10 ? "0" + n : String(n); }
function letter(i) { return String.fromCharCode(65 + i); }

export default function ReadingB1_1() {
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
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#fff", letterSpacing: .5 }}>B1 READING PRACTICE — TEST 1</h2>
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
