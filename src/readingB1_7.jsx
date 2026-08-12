import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const examDB = [
  {
    title: "Passage 1: How Dolphins Sleep",
    level: "B1 — science / animal story",
    text: [
      "Sleeping is essential for all animals to survive, but sleeping underwater can be very dangerous. If a mammal, like a human or a dog, falls asleep in the water, they will drown because they need to breathe air. So, how do dolphins, which are marine mammals, manage to sleep without drowning?",
      "Dolphins have developed a fascinating biological trick called \"unihemispheric sleep.\" This means that they only let one half of their brain sleep at a time. The other half stays completely awake. When the left side of a dolphin's brain is sleeping, its right eye stays open. When the right side of the brain sleeps, the left eye stays open.",
      "This amazing ability serves two very important purposes. First, the awake half of the brain remembers to tell the dolphin's body to swim to the surface and breathe air. Without this conscious thought, the dolphin would sink. Second, the open eye constantly watches the ocean for predators, like sharks.",
      "A dolphin will sleep like this for a few hours, and then it will switch sides, allowing the other half of its brain to rest. Because of this unique system, dolphins are never completely unconscious. They are always half-awake, making sure they stay safe and breathing in the deep ocean.",
    ],
    questions: [
      { q: "1. What is the main idea of the passage?", opts: ["Dolphins have very large brains that do not need to rest.", "Dolphins are the most dangerous predators in the deep ocean.", "Dolphins sleep in a very specific way to survive in the water.", "Humans and dogs can learn how to sleep safely underwater."], ans: 2 },
      { q: "2. According to the passage, what happens during \"unihemispheric sleep\"?", opts: ["The dolphin swims to the bottom of the ocean to hide from sharks.", "The dolphin sleeps with both eyes closed for a few minutes.", "One half of the dolphin's brain sleeps while the other half stays awake.", "The dolphin stops breathing completely until it wakes up."], ans: 2 },
      { q: "3. In paragraph 3, the word conscious most nearly means:", opts: ["deep and heavy", "fast and dangerous", "lost and confused", "aware and awake"], ans: 3 },
      { q: "4. Why does a sleeping dolphin keep one eye open?", opts: ["To communicate with other dolphins using visual signs.", "To look for small fish to eat while it rests.", "To make sure it does not hit boats on the surface.", "To watch for danger, such as sharks."], ans: 3 },
      { q: "5. What can be inferred about mammals like humans and dogs?", opts: ["They use the left side of their brains more than the right side.", "They are completely unconscious when they sleep.", "They sleep exactly like dolphins when they are tired.", "They can survive underwater for many hours."], ans: 1 },
    ],
  },
  {
    title: "Passage 2: The Modern Library",
    level: "B1 — announcement / article / interview set",
    sections: [
      {
        label: "Section A: Library Announcement — The Grand Reopening",
        paragraphs: [
          "The City Public Library is excited to announce our grand reopening next Monday! Over the past six months, we have updated our building to serve you better. While we still have thousands of traditional books, we have added a brand-new \"Digital Tech Center.\" This area includes 50 new computers, free high-speed Wi-Fi, and a digital learning room. We will also begin offering free weekly classes on computer skills and resume writing. Join us on Monday morning for coffee, cake, and a tour of our modern new space.",
        ],
      },
      {
        label: "Section B: Libraries in the Modern Age — Education Weekly",
        paragraphs: [
          "Ten years ago, many people believed that public libraries would disappear. Because almost everyone has a smartphone and can read information on the internet, critics argued that physical buildings full of paper books were no longer necessary. However, libraries did not disappear; they evolved. Today, modern libraries are more than just quiet places to read. They have become vital community centers. For many people who cannot afford expensive internet connections or computers at home, the library is their only way to search for jobs, do school homework, or learn new digital skills. Furthermore, libraries now offer e-books and digital audiobooks. You don't even have to walk into the building to borrow a book; you can download it directly to your phone using your library card. By accepting new technology, libraries have proven that they are still very important for modern society.",
        ],
      },
      {
        label: "Section C: Interview — The Changing Job of a Librarian",
        paragraphs: [
          "Mrs. Carter has been a librarian at the City Public Library for 30 years. I sat down with her to discuss the recent changes to the building. \"When I started this job, my main task was organizing paper books and telling people to be quiet,\" she laughed. \"But today, my job is completely different. I spend half of my day helping older people learn how to send emails, or helping teenagers format their school reports on the computers.\"",
          "I asked Mrs. Carter if she missed the old days. \"Not at all,\" she replied. \"The goal of a library has always been to help people find information. In the past, that information was printed on paper. Today, it is on a screen. The format has changed, but our mission to help the community is exactly the same. Seeing a grandmother video-call her family for the first time using our Wi-Fi is the best part of my day.\"",
        ],
      },
    ],
    questions: [
      { q: "1. (Section A) What is the primary purpose of the announcement?", opts: ["To list the fines charged for returning books late.", "To invite the public to see the library's updated building and new technology.", "To explain how to apply for a job as a professional librarian.", "To compare the City Public Library with libraries in other cities."], ans: 1 },
      { q: "2. (Section A) According to Section A, what is located in the new Digital Tech Center?", opts: ["50 new computers and free high-speed Wi-Fi.", "A playground for small children.", "Coffee, cake, and traditional books.", "A large collection of old magazines."], ans: 0 },
      { q: "3. (Section B) What is the main idea of Section B?", opts: ["Smartphones have completely destroyed the need for public libraries.", "Library buildings should be transformed into large computer stores.", "Public libraries have adapted to modern technology to remain useful.", "Paper books are too expensive for libraries to buy today."], ans: 2 },
      { q: "4. (Section B) In paragraph 2, the word vital most nearly means:", opts: ["extremely important", "surprisingly empty", "very quiet", "somewhat dangerous"], ans: 0 },
      { q: "5. (Section B) According to Section B, how can people borrow books without going into the library building?", opts: ["By buying them on the internet.", "By paying for a special home internet connection.", "By downloading e-books directly to their smartphones.", "By asking a librarian to deliver them in a car."], ans: 2 },
      { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To explain the best way to format a school report.", "To share a librarian's perspective on how her job has changed.", "To argue that librarians should earn more money.", "To complain about the teenagers making noise in the library."], ans: 1 },
      { q: "7. (Section C) How does Mrs. Carter spend a lot of her time today?", opts: ["Helping people use computers and digital technology.", "Reading stories to young children.", "Telling visitors to be quiet in the reading rooms.", "Organizing old paper books on the shelves."], ans: 0 },
      { q: "8. (Section C) According to Mrs. Carter, what has NOT changed about the library?", opts: ["The number of computers in the building.", "The type of books people read.", "The noise level in the reading areas.", "The main mission of helping people find information."], ans: 3 },
      { q: "9. (Cross-Text) How does Mrs. Carter's interview in Section C support the main idea of Section B?", opts: ["It proves that paper books are no longer available at the library.", "Her daily work is a real example of the library's evolving role described in Section B.", "It shows that older visitors refuse to use any of the new computers.", "It explains why the library had to close for six months to renovate."], ans: 1 },
      { q: "10. (Cross-Text) What new feature from Section A allows the grandmother in Section C to make her video-call?", opts: ["The free high-speed Wi-Fi.", "The free coffee and cake.", "The resume writing class.", "The traditional paper books."], ans: 0 },
    ],
  },
];

function pad(n) { return n < 10 ? "0" + n : String(n); }
function letter(i) { return String.fromCharCode(65 + i); }

export default function ReadingB1_7() {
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
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#fff", letterSpacing: .5 }}>B1 READING PRACTICE — TEST 7</h2>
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
