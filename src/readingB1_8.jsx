import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const examDB = [
  {
    title: "Passage 1: The Mystery of the Ghost Ship",
    level: "B1 — history / mystery story",
    text: [
      "In December 1872, an American ship called the Mary Celeste was discovered floating alone in the middle of the Atlantic Ocean. When a British ship approached it, the sailors realized something was terribly wrong. They climbed aboard the Mary Celeste and found that it was completely empty. The captain, his wife, his young daughter, and the crew of seven sailors had vanished without a trace.",
      "The condition of the ship made the mystery even stranger. The ship had not sunk, and it was in good condition to sail. There was plenty of food and water on board, enough to last for six months. The cargo, which consisted of 1,700 barrels of industrial alcohol, was almost completely untouched. Furthermore, the personal belongings of the crew, including their money and clothes, were still in their rooms.",
      "However, the ship's single lifeboat was missing. A rope was found hanging into the water, suggesting that the crew had tied the lifeboat to the ship and climbed inside. But why would experienced sailors abandon a perfectly good ship in the middle of the ocean?",
      "For over a century, people have suggested many theories. Some believe a giant sea monster attacked them. Others think there was a small explosion from the alcohol, which terrified the captain and made him order the crew into the lifeboat. Unfortunately, the people on the Mary Celeste were never seen again, and their true fate remains one of history's greatest unsolved mysteries.",
    ],
    questions: [
      { q: "1. What is the main purpose of the passage?", opts: ["To argue that sea monsters exist in the deep ocean.", "To explain how to safely sail a ship across the Atlantic Ocean.", "To describe the historical mystery of a ship found without its crew.", "To warn sailors about the dangers of carrying industrial alcohol."], ans: 2 },
      { q: "2. According to the passage, what did the sailors find when they boarded the Mary Celeste?", opts: ["A completely destroyed ship with no food or water.", "The captain sleeping inside his private room.", "A ship in good condition with nobody on board.", "A broken lifeboat floating near the ship."], ans: 2 },
      { q: "3. In paragraph 1, the word vanished most nearly means:", opts: ["worked hard", "disappeared", "survived", "yelled loudly"], ans: 1 },
      { q: "4. Why did people think the crew left in the lifeboat?", opts: ["The crew took all their money and clothes with them.", "There was a message written on the wall explaining their escape.", "The British sailors saw them rowing the lifeboat away.", "The lifeboat was missing and a rope was hanging into the water."], ans: 3 },
      { q: "5. What can be inferred about the theory of the small alcohol explosion?", opts: ["It completely burned the ship to the ground.", "It scared the crew enough to make them leave a safe ship.", "It was proven to be true by modern scientists.", "It killed the crew instantly before they could escape."], ans: 1 },
    ],
  },
  {
    title: "Passage 2: Indoor Climbing",
    level: "B1 — gym announcement / article / interview set",
    sections: [
      {
        label: "Section A: Gym Announcement — Summit Indoor Climbing",
        paragraphs: [
          "Looking for a new way to exercise? \"Summit Indoor Climbing\" is officially opening its doors this Saturday! We are the city's first gym dedicated entirely to bouldering—a type of rock climbing that does not use ropes. Our walls are 15 feet high, and the floor is covered in thick, soft mats to keep you safe. Climbing is a great full-body workout for people of all ages. We have beginner walls for new climbers and difficult routes for experts. Come on Saturday for a 50% discount on your first day pass. Climbing shoes are available to rent at the front desk.",
        ],
      },
      {
        label: "Section B: More Than Just a Workout — Fitness Today Magazine",
        paragraphs: [
          "Indoor rock climbing is quickly becoming one of the most popular sports in the world. Many people are tired of running on treadmills or lifting heavy weights in traditional gyms, so they are turning to climbing walls for exercise. Physically, climbing is fantastic. It builds strong muscles in the arms, back, and legs.",
          "But experts say the real benefit of bouldering is mental. When a climber looks at a wall, they cannot just climb straight up. The colored rocks are arranged in specific paths called \"problems.\" The climber must use their brain to figure out the best way to move their hands and feet to reach the top. Because of this, climbing feels like a physical puzzle. It requires intense focus. When a person is trying to solve a climbing problem, they forget about their stress at work or school. This combination of physical effort and mental focus leaves people feeling both exhausted and incredibly happy.",
        ],
      },
      {
        label: "Section C: Interview — Overcoming the Fear",
        paragraphs: [
          "David Harris is a 35-year-old accountant. He started climbing at \"Summit Indoor Climbing\" two months ago. I asked David why he chose such an extreme hobby. \"Honestly, I have always been terrified of heights,\" David admitted. \"Even standing on a chair made me nervous. I decided I wanted to conquer that fear, so I came to the gym. On my first day, I only climbed three feet up the wall before I jumped back down to the mats.\"",
          "David explained that the supportive atmosphere helped him. \"Nobody laughed at me. The other climbers cheered for me and showed me where to put my feet. Last week, I finally reached the top of a 15-foot wall. When I looked down, I wasn't scared; I was just proud of myself. Climbing didn't just make me physically stronger; it gave me the confidence to face my fears.\"",
        ],
      },
    ],
    questions: [
      { q: "1. (Section A) What is the main purpose of the announcement?", opts: ["To list the requirements for becoming a professional climbing instructor.", "To compare bouldering with traditional rope climbing in the mountains.", "To advertise the opening of a new gym for indoor rock climbing.", "To explain the medical risks of exercising without a personal trainer."], ans: 2 },
      { q: "2. (Section A) According to Section A, what is \"bouldering\"?", opts: ["A discount given to experts on Saturdays.", "A type of climbing that requires long ropes.", "A special shoe used for hiking in the mountains.", "A type of climbing that does not use ropes."], ans: 3 },
      { q: "3. (Section B) What is the main idea of Section B?", opts: ["Indoor climbing offers excellent physical and mental benefits.", "Colored rocks are very expensive for gyms to buy.", "Indoor climbing is only for people with very strong arms.", "Running on a treadmill is the worst form of exercise."], ans: 0 },
      { q: "4. (Section B) In paragraph 2, the word figure out most nearly means:", opts: ["buy something online", "solve or understand", "quickly run away", "paint a picture"], ans: 1 },
      { q: "5. (Section B) According to Section B, why does climbing feel like a \"physical puzzle\"?", opts: ["Because gyms force climbers to take a math test before climbing.", "Because climbers must figure out the specific path to the top.", "Because people often get lost inside the large gyms.", "Because the rocks are shaped like numbers and letters."], ans: 1 },
      { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To share a personal story about gaining confidence through climbing.", "To explain how to become an accountant.", "To criticize the loud and annoying climbers at the gym.", "To argue that climbing is too dangerous for people who are scared of heights."], ans: 0 },
      { q: "7. (Section C) Why did David jump down on his first day?", opts: ["He was terrified of heights and got nervous.", "The gym was closing for the night.", "His climbing shoes were too small.", "Another climber pushed him off the wall."], ans: 0 },
      { q: "8. (Section C) According to David, how did the other climbers react to him?", opts: ["They laughed at him for being scared.", "They told him to leave the gym immediately.", "They were supportive and cheered for him.", "They ignored him completely."], ans: 2 },
      { q: "9. (Cross-Text) How does David's experience in Section C connect to the information in Section B?", opts: ["David explains why traditional gyms are more effective than climbing gyms.", "David shows that climbing builds arm strength but has no effect on stress.", "David proves that beginners should avoid climbing until they lose their fear of heights.", "David's growing confidence illustrates the mental benefits of climbing described in Section B."], ans: 3 },
      { q: "10. (Cross-Text) Based on the three sections, what caught David when he jumped off the wall on his first day?", opts: ["The running treadmills mentioned in Section B.", "The other climbers who were cheering for him.", "The long climbing ropes mentioned in Section A.", "The thick, soft mats mentioned in Section A."], ans: 3 },
    ],
  },
];

function pad(n) { return n < 10 ? "0" + n : String(n); }
function letter(i) { return String.fromCharCode(65 + i); }

export default function ReadingB1_8() {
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
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#fff", letterSpacing: .5 }}>B1 READING PRACTICE — TEST 8</h2>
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
