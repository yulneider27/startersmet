import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const examDB = [
  {
    title: "Passage 1: The Lines That Changed Shopping",
    level: "B1 — history / invention story",
    text: [
      "If you pick up a box of cereal, a book, or a bottle of water in a store, you will see a small white square with black lines and numbers printed on it. This is called a barcode. Today, barcodes are scanned billions of times a day at supermarket checkouts, but their invention was actually inspired by a trip to the beach.",
      "In 1948, a graduate student named Norman Woodland was trying to find a way to automatically read product information at the grocery store. At the time, cashiers had to type the price of every single item by hand, which took a long time and caused many mistakes. Woodland was relaxing on the beach in Miami, thinking about Morse code—a system of dots and dashes used for communication. He dragged his fingers through the sand, pulling the dots and dashes downwards to create thick and thin lines. Suddenly, he had the idea for the barcode.",
      "Woodland and his friend Bernard Silver spent years developing the technology. However, computers and lasers in the 1950s were too large and expensive to read the codes easily. It took more than 20 years for technology to catch up with their brilliant idea. Finally, in 1974, a pack of chewing gum became the very first item to be officially scanned with a barcode in a supermarket in Ohio. This simple invention completely revolutionized global shopping, making checkouts fast, accurate, and highly efficient.",
    ],
    questions: [
      { q: "1. What is the main idea of the passage?", opts: ["Morse code is still the best way to communicate in modern supermarkets.", "Cashiers in the 1940s made too many mistakes because they were lazy.", "Chewing gum was the most popular item in supermarkets in 1974.", "A simple idea on a beach led to an invention that changed shopping forever."], ans: 3 },
      { q: "2. According to the passage, how did cashiers ring up items before barcodes?", opts: ["They used thick and thin lines drawn on the boxes.", "They took pictures of the items with large cameras.", "They asked the customers to tell them the total price.", "They had to manually type the price of every single item."], ans: 3 },
      { q: "3. In paragraph 3, the word revolutionized most nearly means:", opts: ["completely changed", "slowly ignored", "broke down", "fought against"], ans: 0 },
      { q: "4. Why did it take more than 20 years for the barcode to be used in stores?", opts: ["The technology needed to read the codes was too expensive and large.", "The supermarkets did not want to sell chewing gum.", "Norman Woodland lost his original drawing in the sand.", "People preferred waiting in long lines at the store."], ans: 0 },
      { q: "5. What can be inferred about Norman Woodland's inspiration?", opts: ["He was working as a cashier when he had the idea.", "He used an existing system of communication (Morse code) to create something new.", "He invented the barcode while eating cereal in the kitchen.", "He stole the idea from another student at his university."], ans: 1 },
    ],
  },
  {
    title: "Passage 2: Shelter Dog Walkers Needed",
    level: "B1 — shelter request / article / interview set",
    sections: [
      {
        label: "Section A: Shelter Request — Volunteer Dog Walkers Needed!",
        paragraphs: [
          "The Sunny Paws Animal Shelter currently has over 50 dogs waiting to find their forever homes. However, we do not have enough staff to give every dog the daily exercise they need. We are urgently looking for volunteer dog walkers! Volunteers must be at least 16 years old and attend a short training session this Thursday at 5:00 PM. We need people who can commit to walking dogs for just two hours a week. Getting the dogs out of their cages helps them stay healthy and happy. If you love animals and want to help your community, please sign up at our front desk today.",
        ],
      },
      {
        label: "Section B: The Importance of a Walk — Animal Care Magazine",
        paragraphs: [
          "When a dog lives in an animal shelter, life can be very stressful. Shelters are often loud, and the dogs spend most of their day inside small cages. While the shelter staff provides excellent food and medical care, dogs need more than just survival basics; they need physical exercise and mental stimulation. Taking a shelter dog for a walk provides incredible benefits.",
          "Physically, the exercise helps the dogs maintain a healthy weight and burns off extra energy. Without this exercise, dogs can become frustrated and start chewing on their cages or barking constantly. More importantly, walking provides socialization. When volunteers walk the dogs, the animals learn how to walk nicely on a leash and how to interact politely with different humans. This makes the dogs much more attractive to families who visit the shelter looking to adopt a pet. Simply put, a well-behaved, happy dog is adopted much faster than a stressed one.",
        ],
      },
      {
        label: "Section C: Interview — A Teenager's Best Friend",
        paragraphs: [
          "Chloe is a 17-year-old high school student who spends her Saturday mornings volunteering at Sunny Paws Animal Shelter. I met Chloe while she was walking a large, energetic dog named Buster. \"I started volunteering because I need community service hours for my college application,\" Chloe admitted. \"But after the first week, I fell in love with it. Some of these dogs are so scared when they first arrive. Taking them outside to smell the grass and feel the sun changes their whole personality.\"",
          "Chloe explained that the volunteer work also benefits her. \"High school is really stressful right now with exams. But when I am walking Buster, I forget about my tests. The dogs are just so happy to be outside with you. I always leave the shelter feeling calm. Even when I finish my required hours for college, I am going to keep coming back.\"",
        ],
      },
    ],
    questions: [
      { q: "1. (Section A) What is the primary purpose of the announcement?", opts: ["To explain the medical procedures used at the animal shelter.", "To announce that the shelter will stop accepting new dogs.", "To recruit volunteers to help exercise the dogs at the shelter.", "To compare the adoption fees for different breeds of dogs."], ans: 2 },
      { q: "2. (Section A) According to Section A, what must volunteers do before they can walk the dogs?", opts: ["Adopt at least one dog from the shelter.", "Bring their own food for the animals.", "Pay a fee of $50 at the front desk.", "Attend a short training session on Thursday."], ans: 3 },
      { q: "3. (Section B) What is the main idea of Section B?", opts: ["Walking shelter dogs provides essential physical and behavioral benefits.", "Volunteers should take the dogs home instead of walking them.", "Dogs prefer to stay inside their cages where it is quiet.", "Animal shelters do not give dogs enough food or water."], ans: 0 },
      { q: "4. (Section B) In paragraph 2, the word frustrated most nearly means:", opts: ["happy and relaxed", "deeply asleep", "annoyed and stressed", "highly intelligent"], ans: 2 },
      { q: "5. (Section B) According to Section B, how does socialization help the dogs?", opts: ["It teaches them to chew on their cages instead of furniture.", "It teaches them to behave well, making it easier for them to be adopted.", "It teaches them how to find their way back to the shelter if they get lost.", "It teaches them how to bark loudly at strangers."], ans: 1 },
      { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To explain the medical needs of a dog named Buster.", "To argue that teenagers are not responsible enough to walk dogs.", "To share a teenager's positive experience volunteering at the shelter.", "To complain about the stressful exams in high school."], ans: 2 },
      { q: "7. (Section C) Why did Chloe originally start volunteering at the shelter?", opts: ["Her parents forced her to get a job on the weekends.", "She needed community service hours for her college application.", "She wanted to adopt a large dog named Buster.", "She wanted to become a professional animal doctor."], ans: 1 },
      { q: "8. (Section C) According to Chloe, how does walking the dogs help her personally?", opts: ["It gives her a quiet place to study for her tests.", "It pays her enough money to buy a new car.", "It allows her to skip her high school exams.", "It helps her relieve stress and feel calm."], ans: 3 },
      { q: "9. (Cross-Text) How does Chloe's interview in Section C relate to the ideas in Section B?", opts: ["Chloe's calmer mood after walking Buster reflects the personal benefits described in Section B.", "Chloe explains the specific diet that shelter dogs are given each day.", "Chloe proves that dogs prefer staying in their cages rather than going outside.", "Chloe shows that only college students are allowed to volunteer at shelters."], ans: 0 },
      { q: "10. (Cross-Text) Based on the three sections, what requirement from Section A did Chloe meet to become a volunteer?", opts: ["She adopted a dog from the shelter.", "She works at the shelter full-time.", "She is at least 16 years old.", "She brought her own dog to the training session."], ans: 2 },
    ],
  },
];

function pad(n) { return n < 10 ? "0" + n : String(n); }
function letter(i) { return String.fromCharCode(65 + i); }

export default function ReadingB1_9() {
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
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#fff", letterSpacing: .5 }}>B1 READING PRACTICE — TEST 9</h2>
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
