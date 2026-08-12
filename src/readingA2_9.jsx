import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const examDB = [
  {
    title: "Passage 1: The First Marathon",
    level: "A2 — history / legend story",
    text: [
      "Every year, thousands of people run in marathon races. A marathon is a very long run of 42 kilometers (26.2 miles). Running that far is extremely difficult, but people train for months to finish the race. The name \"marathon\" actually comes from a famous story in ancient history.",
      "More than 2,500 years ago in ancient Greece, there was a big battle in a city called Marathon. The Greek army fought a large enemy and won the battle. The Greek leaders wanted to send the good news to the city of Athens, which was far away.",
      "They chose a soldier named Pheidippides to carry the message. Pheidippides ran from the city of Marathon all the way to Athens. He did not have running shoes or water bottles, and he ran the whole distance without stopping to rest.",
      "When he finally arrived in Athens, he yelled, \"We won!\" Because he was so exhausted from the long run, he fell to the ground and died. When the modern Olympic Games began in 1896, the organizers wanted to honor this brave soldier. They created a long race and called it the \"Marathon.\"",
    ],
    questions: [
      { q: "1. What is the main idea of the passage?", opts: ["The story of a brave soldier gave the famous running race its name.", "People in ancient Greece had very good running shoes.", "Running 42 kilometers is dangerous and should be stopped.", "The Greek army lost a big battle in Athens."], ans: 0 },
      { q: "2. According to the passage, why did Pheidippides run to Athens?", opts: ["To deliver water to the leaders in the city.", "To tell the people that the Greek army won the battle.", "To escape from the enemy army.", "To win a gold medal in the Olympic Games."], ans: 1 },
      { q: "3. In paragraph 4, the word exhausted most nearly means:", opts: ["extremely fast", "extremely thirsty", "extremely tired", "extremely proud"], ans: 2 },
      { q: "4. What happened when Pheidippides arrived in Athens?", opts: ["He delivered his message and then died.", "He drank a lot of water and went to sleep.", "He took a horse and rode back to Marathon.", "He was given a pair of modern running shoes."], ans: 0 },
      { q: "5. What can be inferred about the modern marathon race?", opts: ["It is shorter than the run Pheidippides did.", "It was created as a way to remember a historical event.", "It is a race where people must carry a heavy message.", "It is only run by soldiers in the army."], ans: 1 },
    ],
  },
  {
    title: "Passage 2: The Express Bus",
    level: "A2 — notice / blog article / interview set",
    sections: [
      {
        label: "Section A: Notice — New Airport Express Bus",
        paragraphs: [
          "Good news for city travelers! Starting next Monday, the city is offering a new \"Airport Express Bus.\" This yellow bus will take you directly from the Downtown Train Station to the City Airport without stopping anywhere else. The trip takes exactly 45 minutes. The bus leaves every 30 minutes, starting at 5:00 AM until 11:00 PM. A ticket costs only $8. Please buy your ticket at the machine inside the train station before getting on the bus. Large suitcases are allowed.",
        ],
      },
      {
        label: "Section B: The Magic of Public Transportation — City Living Blog",
        paragraphs: [
          "Driving a car might seem like the easiest way to get around the city, but it causes many problems. There are too many cars on the street, which creates terrible traffic. Also, cars produce gas that pollutes the air. That is why public transportation, like buses and trains, is so important.",
          "When 40 people ride a bus, it means there are 40 fewer cars on the road. This helps reduce traffic jams, so everyone gets to where they are going faster. It also makes the air much cleaner to breathe. Public transportation is also much cheaper. If you drive to the airport, you have to pay for expensive gas, and you have to pay $20 a day just to park your car! Riding a bus is cheap, and you can sit back, read a book, and relax while someone else drives.",
        ],
      },
      {
        label: "Section C: Interview — David's Smooth Trip",
        paragraphs: [
          "David is a university student. He works at a coffee shop inside the City Airport on weekends. I asked David about his trip to work. \"Before the new yellow bus, getting to work was horrible,\" David said. \"I had to drive my old car. The traffic was bad, and I was always stressed before my shift started. Plus, parking at the airport took half of the money I made that day!\"",
          "Last week, David started using the new Airport Express Bus. \"It is amazing,\" he smiled. \"I pay $8, and I don't have to worry about traffic. While the bus drives, I open my laptop and study for my university classes. I arrive at the coffee shop relaxed and ready to work.\"",
        ],
      },
    ],
    questions: [
      { q: "1. (Section A) What is the main purpose of the notice?", opts: ["To sell yellow buses to city drivers.", "To warn people about the expensive train tickets.", "To ask for help carrying large suitcases.", "To announce a new, fast bus route to the airport."], ans: 3 },
      { q: "2. (Section A) According to Section A, how often does the bus leave the station?", opts: ["Every 45 minutes.", "Once a day.", "Every 30 minutes.", "Every 5 hours."], ans: 2 },
      { q: "3. (Section B) What is the main idea of Section B?", opts: ["The city should build more parking lots for cars.", "Public transportation reduces traffic, helps the air, and saves money.", "Reading in a car is dangerous for drivers.", "Driving a car is always faster than taking the bus."], ans: 1 },
      { q: "4. (Section B) In paragraph 2, the word reduce most nearly means:", opts: ["make cleaner or purer", "make faster or quicker", "make smaller or less", "make larger or more"], ans: 2 },
      { q: "5. (Section B) According to Section B, what is one financial problem with driving to the airport?", opts: ["You have to buy expensive suitcases.", "The airport does not allow cars to enter.", "You have to pay the bus driver a tip.", "You have to pay a lot of money to park your car."], ans: 3 },
      { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To share a student's positive experience using the new bus.", "To complain about the bad coffee at the airport.", "To explain how to buy a cheap old car.", "To argue that university is too expensive for students."], ans: 0 },
      { q: "7. (Section C) Why does David go to the airport on weekends?", opts: ["He works at a coffee shop there.", "He visits his family in a different country.", "He likes to watch the airplanes take off.", "He flies to his university in another city."], ans: 0 },
      { q: "8. (Section C) According to David, what does he do while he rides the new bus?", opts: ["He sleeps because he is very tired.", "He opens his laptop and studies for his classes.", "He counts the money he made at the coffee shop.", "He talks to the bus driver about traffic."], ans: 1 },
      { q: "9. (Sections B and C) How does David's story in Section C connect to Section B?", opts: ["David shows that riding the bus causes more stress than driving.", "David explains why gas prices have increased this year.", "David proves that parking at the airport is actually very cheap.", "David's relaxed, productive commute reflects the benefits described in Section B."], ans: 3 },
      { q: "10. (Section A) Based on Section A, what is the longest time David has to wait if he misses a bus?", opts: ["5 hours.", "8 minutes.", "30 minutes.", "45 minutes."], ans: 2 },
    ],
  },
];

function pad(n) { return n < 10 ? "0" + n : String(n); }
function letter(i) { return String.fromCharCode(65 + i); }

export default function ReadingA2_9() {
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
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#fff", letterSpacing: .5 }}>A2 READING PRACTICE — TEST 9</h2>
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
