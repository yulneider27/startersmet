import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const examDB = [
  {
    title: "Passage 1: The City Farmers",
    level: "B1 — science / agriculture",
    text: [
      "By the year 2050, scientists predict that the world's population will reach almost 10 billion people. To feed everyone, we will need much more food. However, traditional farming requires massive amounts of land and water, and we are running out of both. To solve this problem, engineers have developed a completely new way to grow food: vertical farming.",
      "Instead of planting crops in wide, open fields, vertical farms grow food indoors, stacking plants on shelves that reach up to the ceiling. Because these farms are located inside large buildings or warehouses, farmers do not have to worry about bad weather, insects, or changing seasons. They can grow fresh vegetables 24 hours a day, 365 days a year.",
      "Vertical farms use special LED lights instead of the sun. They also use a system called hydroponics, which grows plants in nutrient-rich water instead of soil. This method is incredibly efficient. A vertical farm uses 90% less water than a traditional outdoor farm.",
      "Furthermore, vertical farms can be built right in the middle of large cities. This means the food does not have to be transported in trucks for thousands of miles. The vegetables can go straight from the indoor farm to the local supermarket in just a few hours. While it is currently expensive to build these high-tech farms, many experts believe they are the future of human agriculture.",
    ],
    questions: [
      { q: "1. What is the main purpose of the passage?", opts: ["To explain a modern solution to the problem of food production and limited space.", "To warn people about the dangerous chemicals used in indoor farms.", "To describe the health benefits of eating fresh vegetables every day.", "To argue that traditional farmers should lose their jobs by 2050."], ans: 0 },
      { q: "2. In paragraph 2, what does the word stacking most nearly mean?", opts: ["placing things on top of each other", "throwing things away", "painting with bright colors", "destroying completely"], ans: 0 },
      { q: "3. According to the passage, why do vertical farms use 90% less water?", opts: ["They recycle rainwater that falls on the roof of the building.", "They use a system called hydroponics instead of traditional soil.", "They do not give the plants water during the winter months.", "They only grow plants that naturally live in dry deserts."], ans: 1 },
      { q: "4. What is one major benefit of building vertical farms inside cities?", opts: ["It helps reduce traffic noise in busy neighborhoods.", "It reduces the need to transport food over long distances.", "It forces city residents to work in agriculture.", "It makes the city buildings look more attractive to tourists."], ans: 1 },
      { q: "5. What can be inferred about vertical farming from the text?", opts: ["It completely relies on natural sunlight and heavy rain to succeed.", "It produces vegetables that taste worse than traditional vegetables.", "It is a highly controlled environment that ignores external weather.", "It is a very cheap and simple method that anyone can do at home."], ans: 2 },
    ],
  },
  {
    title: "Passage 2: Beach Clean-Up and Plastic Pollution",
    level: "B1 — local news / article / interview set",
    sections: [
      {
        label: "Section A: Local News — Beach Clean-Up Day",
        paragraphs: [
          "The Coastal Protection Society is hosting a \"Beach Clean-Up Day\" this Saturday at Sunny Cove Beach. Over the last month, recent storms have washed tons of plastic trash and ocean debris onto our shores. We need at least 200 volunteers to help collect the garbage. The event runs from 8:00 AM to 12:00 PM. Garbage bags and protective gloves will be provided to all volunteers. After the clean-up, there will be a free barbecue lunch for everyone who participated. Let's work together to make our beach safe for families and marine life again!",
        ],
      },
      {
        label: "Section B: The Problem with Plastic — Environmental Weekly",
        paragraphs: [
          "Walking along the beach, it is common to find plastic bottles, bags, and food wrappers mixed in with the seashells. Ocean pollution is one of the biggest environmental challenges of our time. Millions of tons of plastic enter the ocean every year, mostly blowing in from city streets or flowing down rivers. Unlike paper or wood, plastic does not break down quickly. A single plastic bottle can last in the ocean for over 400 years.",
          "As the sun and waves hit the plastic, it breaks into tiny pieces called \"microplastics.\" These microplastics are extremely dangerous to marine life. Fish, sea turtles, and seabirds often mistake the bright pieces of plastic for food. When they eat the plastic, it makes them sick and can cause them to starve. Cleaning up the beaches is an excellent first step, but experts say the real solution is for humans to drastically reduce the amount of plastic they use every day.",
        ],
      },
      {
        label: "Section C: Interview — Making a Difference",
        paragraphs: [
          "Emma Hayes is an 18-year-old student who organizes clean-up events in her town. Last Saturday, Emma and her friends filled 30 bags with plastic trash. \"It can be depressing when you see how much garbage is on the sand,\" Emma says. \"We found toothbrushes, plastic bags, and hundreds of bottle caps. But doing something about it feels empowering. You realize that your actions have an immediate result.\"",
          "Emma knows that picking up trash is not the final answer. \"My friends and I stopped using single-use plastics,\" she explains. \"We carry reusable water bottles and cloth bags for shopping. If everyone made small changes in their daily habits, we wouldn't have to clean the beach every weekend.\"",
        ],
      },
    ],
    questions: [
      { q: "1. (Section A) What is the primary purpose of the announcement?", opts: ["To describe the different types of storms that hit the coast.", "To explain the long-term chemical effects of plastic on the human body.", "To ask the community to help remove trash from Sunny Cove Beach.", "To compare the cost of plastic bags to the cost of reusable ones."], ans: 2 },
      { q: "2. (Section A) According to Section A, what will the volunteers receive for their help?", opts: ["A financial payment of $200.", "A free pair of beach shoes.", "A membership to the Coastal Protection Society.", "A free barbecue lunch."], ans: 3 },
      { q: "3. (Section B) What is the main idea of Section B?", opts: ["The history of how plastic bottles were invented.", "The different types of birds that live near the ocean.", "The negative impacts of plastic pollution on the ocean and marine life.", "The chemical process of turning paper into ocean debris."], ans: 2 },
      { q: "4. (Section B) In paragraph 2, what does the phrase break down most nearly mean?", opts: ["stop working", "start crying", "decompose or disappear", "build up quickly"], ans: 2 },
      { q: "5. (Section B) According to Section B, why are microplastics dangerous to sea turtles?", opts: ["They are very sharp and cut the turtles' feet.", "They make the ocean water too hot for the turtles.", "They trap the turtles so they cannot swim.", "The turtles mistake them for food and eat them."], ans: 3 },
      { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To share the perspective of a teenager fighting against ocean pollution.", "To explain the scientific reasons why plastic breaks into microplastics.", "To advertise a new brand of reusable water bottles.", "To complain about the lack of government funding for beaches."], ans: 0 },
      { q: "7. (Section C) How does Emma feel when she actually cleans the beach?", opts: ["She feels extremely angry at her friends for leaving trash on the sand.", "She feels exhausted and wants to quit organizing events.", "She feels confused about where the garbage comes from.", "She feels empowered because she sees the immediate results of her work."], ans: 3 },
      { q: "8. (Section C) According to Emma, how can people prevent the beach from getting dirty in the future?", opts: ["By changing their daily habits and using fewer single-use plastics.", "By completely staying away from the beach.", "By forcing the city to hire more professional cleaners.", "By paying teenagers to pick up the garbage."], ans: 0 },
      { q: "9. (Cross-Text) How do Emma's actions in Section C align with the advice given in Section B?", opts: ["Emma proves that microplastics are not actually dangerous to marine animals.", "Emma's decision to stop using single-use plastics reflects the long-term solution suggested in Section B.", "Emma shows that cleaning beaches is more effective than reducing plastic use.", "Emma explains why storms are the main cause of ocean pollution."], ans: 1 },
      { q: "10. (Cross-Text) Who would most likely attend the event announced in Section A?", opts: ["Tourists who hate barbecue food.", "People who produce plastic bottles.", "Scientists who study outer space.", "Emma and her friends."], ans: 3 },
    ],
  },
];

function pad(n) { return n < 10 ? "0" + n : String(n); }
function letter(i) { return String.fromCharCode(65 + i); }

export default function ReadingB1_5() {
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
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#fff", letterSpacing: .5 }}>B1 READING PRACTICE — TEST 5</h2>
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
