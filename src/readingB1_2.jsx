import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const examDB = [
  {
    title: "Passage 1: The Lines in the Sand",
    level: "B1 — history / mystery story",
    text: [
      "In the desert of southern Peru, there is a giant mystery drawn into the earth. Known as the Nazca Lines, these enormous drawings cover hundreds of square miles. If you stand on the ground, you can only see shallow paths in the dirt. However, if you fly in an airplane high above the desert, you can see clear pictures of a spider, a monkey, a hummingbird, and many geometric shapes.",
      "The Nazca people created these lines more than 2,000 years ago. Their method was actually very simple. The desert is covered with dark, red rocks. The Nazca people carefully moved these dark rocks away to reveal the lighter sand underneath. Because it almost never rains in this part of the desert, the lines have survived perfectly for thousands of years.",
      "The biggest question for scientists is why the Nazca people made them. Since the creators did not have airplanes, they could not see the complete pictures from the sky. Some researchers believe the lines were used as an astronomical calendar to track the sun and stars. Others think they were part of religious ceremonies to ask the gods for water, which was very rare and precious in the desert. Today, the Nazca Lines remain one of the most fascinating historical sites in the world.",
    ],
    questions: [
      { q: "1. What is the main purpose of the passage?", opts: ["To argue that aliens created the drawings in the sand.", "To explain how to fly airplanes over the desert in Peru.", "To describe a famous historical mystery and how it was made.", "To warn tourists about the lack of water in the southern desert."], ans: 2 },
      { q: "2. According to the passage, how did the Nazca people create the drawings?", opts: ["They used simple airplanes to help them draw perfect shapes.", "They painted the light sand with a special dark red liquid.", "They built giant walls out of red rocks to form animal shapes.", "They moved dark rocks to show the light sand underneath."], ans: 3 },
      { q: "3. In paragraph 1, the word enormous most nearly means:", opts: ["astonishingly ancient", "very large", "extremely narrow", "remarkably small"], ans: 1 },
      { q: "4. Why do scientists find the Nazca Lines confusing?", opts: ["The Nazca people created pictures they could never see from the air.", "The drawings only show geometric shapes and no animals.", "The rain keeps destroying the lines every year.", "The local people refuse to explain what the lines mean."], ans: 0 },
      { q: "5. What can be inferred about the climate of the Nazca desert?", opts: ["It is extremely dry, which helped preserve the drawings.", "It is frequently flooded by heavy rains.", "It is covered in snow during the winter months.", "It is too dangerous for scientists to explore."], ans: 0 },
    ],
  },
  {
    title: "Passage 2: The Four-Day Work Week Pilot",
    level: "B1 — company email / article / interview set",
    sections: [
      {
        label: "Section A: Company Email — The Four-Day Work Week Pilot",
        paragraphs: [
          "To all employees: Starting next month, TechNova Solutions will begin a pilot program for a four-day work week. Employees will work from Monday to Thursday, receiving Friday off. You will still receive 100% of your current salary. Our goal is to improve your work-life balance without losing productivity. During this three-month test, management will closely monitor project deadlines and client satisfaction. If the results are positive, this schedule will become permanent. Please attend the meeting on Wednesday to learn the new rules for scheduling meetings.",
        ],
      },
      {
        label: "Section B: Article — Working Less, Doing More",
        paragraphs: [
          "Many companies around the world are rethinking the traditional five-day work week. Surprisingly, studies show that giving employees an extra day off does not reduce the amount of work they complete. In fact, it often increases it. When employees have three days to rest, they return to the office feeling fresh and energetic. Because they have less time in the office, they become more focused. They spend less time chatting by the coffee machine and more time completing tasks. Furthermore, a four-day work week is excellent for a company's budget. Closing the office for an extra day saves a significant amount of money on electricity, heating, and office supplies. It is also great for the environment, as employees drive their cars one less day per week, reducing traffic pollution.",
        ],
      },
      {
        label: "Section C: Interview — Sarah's New Schedule",
        paragraphs: [
          "Sarah Jenkins is a software designer at TechNova Solutions. She has been participating in the four-day work week pilot for two months. \"At first, I was worried,\" Sarah admits. \"I thought I would have to work 12 hours a day from Monday to Thursday to finish my projects. But we changed how we work. We canceled long, unnecessary meetings, which gave me hours of extra time.\" Sarah loves her new three-day weekends. \"I use Fridays to go grocery shopping, visit the doctor, and clean my house,\" she says. \"Then, I can actually relax and enjoy Saturday and Sunday with my family. When I come back to work on Monday, I feel ready to focus. I am definitely producing better software now than I did before.\"",
        ],
      },
    ],
    questions: [
      { q: "1. (Section A) What is the main purpose of the email?", opts: ["To ask employees to volunteer for extra work on Fridays.", "To cancel all future meetings at TechNova Solutions permanently.", "To reduce every employee's salary by twenty percent starting immediately.", "To describe a temporary trial of a shorter, four-day work schedule."], ans: 3 },
      { q: "2. (Section A) According to the email, what will happen if the pilot program is successful?", opts: ["The company will stop having meetings on Wednesdays.", "The four-day schedule will become the official company policy.", "Employees will receive a large financial bonus.", "Employees will have to work on the weekends."], ans: 1 },
      { q: "3. (Section B) What is the main idea of Section B?", opts: ["A shorter work week offers benefits for both employees and companies.", "Employees are lazy and waste too much time drinking coffee.", "Companies should close their offices completely to save electricity.", "Traditional five-day work weeks are the only way to make money."], ans: 0 },
      { q: "4. (Section B) In paragraph 2, the word focused most nearly means:", opts: ["confused by instructions", "tired and bored", "paying close attention", "angry at coworkers"], ans: 2 },
      { q: "5. (Section B) According to Section B, how does a four-day work week help the environment?", opts: ["Employees have more time to clean up local parks.", "Companies stop buying paper and office supplies.", "Companies spend their extra money planting trees.", "Employees produce less pollution because they drive less."], ans: 3 },
      { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To share an employee's personal experience with the new schedule.", "To complain about the long hours required in the tech industry.", "To ask management to cancel the new pilot program immediately.", "To explain how to design software for international companies."], ans: 0 },
      { q: "7. (Section C) Why was Sarah initially worried about the new schedule?", opts: ["She was afraid her salary would be reduced by 20%.", "She did not want to miss the long meetings with her coworkers.", "She feared she would have to work very long hours during the four days.", "She thought she would have to work on Saturdays."], ans: 2 },
      { q: "8. (Section C) According to Sarah, what does she do on Fridays?", opts: ["She attends necessary meetings with her managers.", "She does practical chores so she can relax on the weekend.", "She sleeps all day because she is exhausted.", "She finishes the software projects she couldn't finish on Thursday."], ans: 1 },
      { q: "9. (Cross-Text) How does Sarah's interview in Section C relate to the ideas in Section B?", opts: ["Sarah shows that employees actually get less work done with an extra day off.", "Sarah's experience with the schedule reflects the focus and productivity gains described in Section B.", "Sarah demonstrates that a four-day week only works for software designers.", "Sarah explains why her company decided to remove Friday meetings completely."], ans: 1 },
      { q: "10. (Cross-Text) Who would most likely be happy with Sarah's performance in Section C?", opts: ["The people who organize long, unnecessary meetings.", "The employees who want a longer five-day week.", "The doctors she visits on Fridays.", "The management team mentioned in Section A."], ans: 3 },
    ],
  },
];

function pad(n) { return n < 10 ? "0" + n : String(n); }
function letter(i) { return String.fromCharCode(65 + i); }

export default function ReadingB1_2() {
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
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#fff", letterSpacing: .5 }}>B1 READING PRACTICE — TEST 2</h2>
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
