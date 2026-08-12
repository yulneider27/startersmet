import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const examDB = [
  {
    title: "Passage 1: Saving the Iron Tower",
    level: "A2 — history / landmark story",
    text: [
      "The Eiffel Tower is a very famous building in Paris, France. Millions of tourists visit it every year. But did you know that the city of Paris almost destroyed it?",
      "In 1889, a man named Gustave Eiffel built the tower for a large world fair. The government wanted a special and exciting monument to show visitors. It was the tallest building in the world at that time.",
      "However, many people who lived in Paris did not like the tower. They looked at the giant iron structure and thought it was very ugly. They said it ruined the beautiful city. The original plan was to keep the tower for only 20 years and then destroy it in 1909.",
      "But Gustave Eiffel did not want his tower to be destroyed. Because the tower was so tall, he proved that it was the perfect place to put an antenna. The French military used the tower to send radio signals far away. Because it became very useful for radios, the government decided to save it. Today, the people of France are very proud of their iron tower.",
    ],
    questions: [
      { q: "1. What is the main idea of the passage?", opts: ["Iron is considered the strongest building material available.", "Tourists prefer large monuments over small buildings.", "Gustave Eiffel invented the world's first radio in Paris.", "The story of how a famous tower was built and later saved from destruction."], ans: 3 },
      { q: "2. According to the passage, why was the tower built in 1889?", opts: ["To give the military a place to sleep.", "To be a special monument for a world fair.", "To send radio signals to other countries.", "To stop people from visiting the city."], ans: 1 },
      { q: "3. In paragraph 3, the word ugly most nearly means:", opts: ["built with cheap materials", "very old and historic", "not beautiful to look at", "extremely tall and heavy"], ans: 2 },
      { q: "4. Why did the government decide to save the tower in 1909?", opts: ["Gustave Eiffel personally purchased the tower from the city.", "City officials simply forgot about the original 20-year plan.", "Tourists paid enough money to convince the government.", "It proved very useful for sending military radio signals."], ans: 3 },
      { q: "5. What can be inferred about the people of Paris?", opts: ["The public's opinion changed from disliking it to being proud of it.", "Most residents still want the tower removed today.", "People in Paris have never used radios in their homes.", "Visitors are no longer allowed to see the tower."], ans: 0 },
    ],
  },
  {
    title: "Passage 2: Town Recycling",
    level: "A2 — notice / blog article / interview set",
    sections: [
      {
        label: "Section A: Notice — Green Town Recycling",
        paragraphs: [
          "Help us keep our town clean! Starting next week, the Green Town Recycling Program will begin. We will give every house a large blue bin. Please put your paper, plastic bottles, and glass inside the blue bin. Do NOT put old food or regular garbage inside it. Put the blue bin outside your house every Thursday morning before 7:00 AM. Our special green trucks will collect the materials for free. Let's work together to protect our beautiful earth!",
        ],
      },
      {
        label: "Section B: Why Recycling Matters — Earth Today Blog",
        paragraphs: [
          "When we throw things in the normal trash, the trucks take them to a large garbage dump. Garbage dumps are big holes in the ground full of trash. They are bad for the earth, they smell terrible, and they take up a lot of space. When we recycle, we do something wonderful.",
          "We take old plastic, paper, and glass and turn them into new things. For example, recycled plastic bottles can be used to make new bottles, toys, or even warm clothes. Recycling helps the planet in many ways. It means we don't have to cut down as many trees to make paper. It also saves a lot of energy and keeps our oceans clean. Everyone should recycle because it is an easy way to be a hero for the earth.",
        ],
      },
      {
        label: "Section C: Interview — The Miller Family",
        paragraphs: [
          "The Miller family started using the blue recycling bin last month. I asked Mrs. Miller how her family feels about the new program. \"It is very easy,\" Mrs. Miller said. \"We wash our glass bottles and put them in the blue bin. Even my two young kids love helping. They know they are saving the planet.\"",
          "Mrs. Miller noticed a big change in her house. \"Before the program, we had three big bags of normal trash every week. Now, we only have one bag of trash. Everything else goes into the blue recycling bin. I feel very happy when I see the green truck take our recycling away on Thursday mornings.\"",
        ],
      },
    ],
    questions: [
      { q: "1. (Section A) What is the main purpose of the notice?", opts: ["To encourage people to leave trash in the street.", "To sell recycling bins to interested families.", "To warn drivers about the new green trucks.", "To explain how the new town recycling program works."], ans: 3 },
      { q: "2. (Section A) According to Section A, what should people NOT put in the blue bin?", opts: ["Paper.", "Plastic bottles.", "Old food.", "Glass."], ans: 2 },
      { q: "3. (Section B) What is the main idea of Section B?", opts: ["Toys made from recycled plastic are unsafe for children.", "Recycling helps the planet by reusing materials and saving resources.", "Garbage trucks make too much noise early in the morning.", "Making warm clothing from plastic is very expensive."], ans: 1 },
      { q: "4. (Section B) In paragraph 2, the phrase turn them into most nearly means:", opts: ["sell them for money", "wash them until clean", "change them into something new", "hide them safely away"], ans: 2 },
      { q: "5. (Section B) According to Section B, what can old plastic bottles be used for?", opts: ["Making new trees for the forest.", "Making cheap paper for schools.", "Making new toys and warm clothes.", "Making big holes in the ground."], ans: 2 },
      { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To share a family's positive experience with the new recycling program.", "To give step-by-step instructions for washing glass jars.", "To complain about the noise made by the green trucks.", "To warn parents about the dangers of broken glass."], ans: 0 },
      { q: "7. (Section C) What do the Millers do with their glass bottles before recycling them?", opts: ["They wash them.", "They break them into tiny pieces.", "They give them to their neighbors.", "They hide them in a bag."], ans: 0 },
      { q: "8. (Section C) According to Mrs. Miller, how many bags of normal trash does her family have now?", opts: ["Three bags, just like before.", "Only one bag of trash.", "Zero bags of any kind.", "Ten bags every single week."], ans: 1 },
      { q: "9. (Texts A and C) What connects the Miller family's experience in Section C to the ideas in Section A?", opts: ["The Millers are successfully following the recycling program described in Section A.", "The Millers drive one of the green trucks mentioned in Section A.", "The Millers were fined for putting food in their bin, against the rules of Section A.", "The Millers refuse to follow the new bin rules described in Section A."], ans: 0 },
      { q: "10. (Texts B and C) Based on Section B, why are the Millers \"saving the planet\" in Section C?", opts: ["Because they are buying more plastic bottles.", "Because they are sending less trash to the dump and saving resources.", "Because they are stopping the trucks from coming on Thursdays.", "Because they are keeping their old food inside the house."], ans: 1 },
    ],
  },
];

function pad(n) { return n < 10 ? "0" + n : String(n); }
function letter(i) { return String.fromCharCode(65 + i); }

export default function ReadingA2_5() {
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
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#fff", letterSpacing: .5 }}>A2 READING PRACTICE — TEST 5</h2>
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
