import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const examDB = [
  {
    title: "Passage 1: The Science of \"Chunking\"",
    level: "B1 — psychology / self-help",
    text: [
      "Have you ever tried to memorize a long string of numbers, like a new credit card or a bank account? It is usually very difficult to remember more than seven numbers at once. Psychologists call this the \"magical number seven,\" which is the average limit of human short-term memory.",
      "However, there is a simple mental trick that can help you remember much more information. This technique is called \"chunking.\" Instead of trying to remember ten individual numbers, you group them together into smaller \"chunks.\" For example, if you need to remember the numbers 4-7-1-9-2-8, you might group them into two chunks: 471 and 928. Now, your brain only has to remember two things instead of six.",
      "This technique is exactly why phone numbers are written with dashes between the numbers. Without the dashes, the number 5558675309 looks like a confusing mathematical code. But when it is written as 555-867-5309, it becomes three easy chunks.",
      "Chunking is not just for numbers. You can use it to learn new vocabulary words by grouping them by category, or to memorize a shopping list by organizing items into \"dairy,\" \"fruits,\" and \"cleaning supplies.\" By understanding how our short-term memory works, we can train our brains to hold more information with much less effort.",
    ],
    questions: [
      { q: "1. What is the main idea of the passage?", opts: ["Psychologists have discovered that memory limits cannot be changed.", "A mental strategy called chunking helps people remember more information.", "The human brain is getting worse at remembering numbers due to technology.", "Telephone numbers are too long for the average person to remember."], ans: 1 },
      { q: "2. According to the passage, what is the average limit of human short-term memory?", opts: ["Exactly ten items", "Unlimited items", "Around seven items", "Around two items"], ans: 2 },
      { q: "3. In paragraph 2, the word trick most nearly means:", opts: ["a dangerous lie", "a mathematical error", "a magic show", "a helpful strategy"], ans: 3 },
      { q: "4. Why does the author mention a shopping list in the final paragraph?", opts: ["To give an example of how chunking can be applied to everyday life.", "To explain why people forget to buy milk at the grocery store.", "To prove that chunking can only be used with food items.", "To argue that making lists is a waste of time."], ans: 0 },
      { q: "5. What can be inferred about the dashes in phone numbers?", opts: ["They were added by mistake by early telephone companies.", "They slow down the brain's ability to read the numbers quickly.", "They were intentionally designed to help the human brain group the numbers.", "They are used to make the numbers look like a secret code."], ans: 2 },
    ],
  },
  {
    title: "Passage 2: Urban Beekeeping",
    level: "B1 — workshop notice / article / interview set",
    sections: [
      {
        label: "Section A: Workshop Announcement — Urban Beekeeping 101",
        paragraphs: [
          "Are you interested in nature? Do you want to produce your own fresh honey? Join the City Agricultural Center this Sunday for our introductory workshop: Urban Beekeeping 101. Participants will learn how to safely set up a beehive on a city roof, balcony, or small garden. We will teach you about protective clothing, bee behavior, and the equipment you need to get started. The fee is $25, which includes a beginner's guidebook. Space is limited, so please register on our website today. Please note: If you are allergic to bee stings, you should not attend this workshop.",
        ],
      },
      {
        label: "Section B: Why Cities Need Bees",
        paragraphs: [
          "When most people think of bees, they imagine open countryside and large farms. However, urban beekeeping—keeping bees inside a city—is becoming a popular and vital practice. Bees are essential for the environment because they are pollinators. As they fly from plant to plant looking for nectar, they transfer pollen, which allows plants to produce fruits, vegetables, and seeds. Without bees, many of the foods we love would disappear. Unfortunately, in rural farming areas, bees are facing major problems. The heavy use of chemical pesticides on large farms is causing bee populations to decline. Surprisingly, cities can be a safer place for them. In a city, bees can visit hundreds of different flowers in public parks, private gardens, and balcony pots where toxic agricultural chemicals are rarely used. As a result, city bees are often healthier and produce unique, delicious honey.",
        ],
      },
      {
        label: "Section C: Interview — Life on the Roof",
        paragraphs: [
          "Mark Davis is a high school teacher, but on the weekends, he wears a white suit and a net over his face. Mark has three beehives on the roof of his apartment building in downtown Chicago. \"I started this hobby three years ago,\" Mark says. \"My neighbors were nervous at first. They thought the bees would attack them. But honeybees are actually very gentle. They only care about finding flowers and making honey.\" Mark checks on his bees every Saturday. He makes sure the queen is healthy and collects the extra honey. \"Last year, I collected 40 pounds of honey,\" he smiles. \"I gave jars to all my neighbors. Once they tasted it, they stopped complaining about the bees on the roof. Now, they actually plant extra flowers on their balconies to help feed my bees.\"",
        ],
      },
    ],
    questions: [
      { q: "1. (Section A) What is the main purpose of the announcement?", opts: ["To invite people to a class about keeping bees in the city.", "To compare the price of city honey with honey from the countryside.", "To describe the medical treatment needed for a bee sting.", "To list every ingredient used in agricultural pesticides."], ans: 0 },
      { q: "2. (Section A) According to Section A, what is included in the $25 fee?", opts: ["A protective suit and gloves.", "A jar of fresh city honey.", "An informational book for beginners.", "A complete beehive and a queen bee."], ans: 2 },
      { q: "3. (Section B) What is the main focus of Section B?", opts: ["The reasons why bees are becoming dangerous to city humans.", "Why urban environments can be surprisingly beneficial for bee populations.", "The exact chemical ingredients used in agricultural pesticides.", "How to plant the best flowers to attract bees to your balcony."], ans: 1 },
      { q: "4. (Section B) In paragraph 3, the word decline most nearly means:", opts: ["decrease in number", "grow stronger", "fly higher", "change color"], ans: 0 },
      { q: "5. (Section B) According to Section B, why are rural farms becoming dangerous for bees?", opts: ["Farmers use chemicals that are harmful to the bees.", "There are too many other insects eating the flowers.", "The winter weather is much colder on large farms.", "The bees cannot find enough nectar in the countryside."], ans: 0 },
      { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To argue that high school teachers make the best farmers.", "To share a personal story about a successful urban beekeeper.", "To describe the medical treatment for a honeybee sting.", "To explain the rules for living in an apartment building in Chicago."], ans: 1 },
      { q: "7. (Section C) Why were Mark's neighbors initially nervous?", opts: ["They did not want Mark to plant flowers on their balconies.", "They thought the roof would break under the weight of the hives.", "They were afraid Mark would charge them money for the honey.", "They believed the bees would be aggressive and sting them."], ans: 3 },
      { q: "8. (Section C) According to Mark, what changed his neighbors' minds about the bees?", opts: ["He paid them money to keep quiet.", "He proved that he was a licensed teacher.", "He moved the hives to a local public park.", "He gave them delicious honey from the hives."], ans: 3 },
      { q: "9. (Cross-Text) How does Mark's story in Section C connect to the information in Section B?", opts: ["Mark explains why pesticides are necessary for growing healthy flowers.", "Mark is a practical example of the urban beekeeping trend described in Section B.", "Mark proves that his neighbors never changed their opinion about his hobby.", "Mark shows that rural farms are actually safer for bees than cities."], ans: 1 },
      { q: "10. (Cross-Text) Based on the three sections, what equipment is Mark wearing when he checks his roof?", opts: ["A gas mask to protect against pesticides.", "A business suit and a tie.", "Protective clothing and a face net.", "A heavy coat and winter boots."], ans: 2 },
    ],
  },
];

function pad(n) { return n < 10 ? "0" + n : String(n); }
function letter(i) { return String.fromCharCode(65 + i); }

export default function ReadingB1_3() {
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
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#fff", letterSpacing: .5 }}>B1 READING PRACTICE — TEST 3</h2>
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
