import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const examDB = [
  {
    title: "Passage 1: The Angry Chef and the Potato Chip",
    level: "A2 — history / invention story",
    text: [
      "Today, potato chips are one of the most popular snacks in the world. People eat them at parties, in lunchboxes, and while watching movies. But this famous food was actually invented by accident because a chef was very angry!",
      "In 1853, a chef named George Crum worked in a restaurant in New York. One day, a customer ordered a plate of fried potatoes. When the food arrived, the customer was unhappy. He complained that the potatoes were too thick and too soft. He sent the food back to the kitchen.",
      "George Crum made a second plate, but the customer sent it back again. Now, George was very angry. He decided to teach the complaining customer a lesson. He cut the potatoes extremely thin, like pieces of paper. Then, he fried them in hot oil until they were hard and covered them with a lot of salt. He thought the customer would hate them.",
      "Surprisingly, the customer loved the hard, salty potatoes! He asked for more. Soon, other people in the restaurant wanted to try the \"thin potatoes.\" George Crum's angry mistake became a huge success, and the potato chip was born.",
    ],
    questions: [
      { q: "1. What is the main idea of the passage?", opts: ["Potatoes are very hard to grow in New York.", "The best way to eat thick and soft potatoes.", "How an angry chef accidentally invented the potato chip.", "Why you should never complain in a restaurant."], ans: 2 },
      { q: "2. According to the passage, why was the customer unhappy with the first plate?", opts: ["The potatoes were too thick and soft.", "The potatoes were cut into squares.", "The potatoes were cold and had no salt.", "The potatoes were too expensive."], ans: 0 },
      { q: "3. In paragraph 3, the word thin most nearly means:", opts: ["large and heavy", "round and soft", "crispy and salty", "flat and not thick"], ans: 3 },
      { q: "4. How did George Crum prepare the final plate of potatoes?", opts: ["He cut them thick and baked them in the oven.", "He boiled them in water and added sugar.", "He cut them flat, fried them hard, and added salt.", "He refused to cook anything and told the customer to leave."], ans: 2 },
      { q: "5. What can be inferred about George Crum's feelings at the end of the story?", opts: ["He planned to invent the potato chip all along.", "He wanted to throw the potatoes in the garbage.", "He was angry that the customer left the restaurant.", "He did not expect the customer to like the salty potatoes."], ans: 3 },
    ],
  },
  {
    title: "Passage 2: The Book Club",
    level: "A2 — notice / magazine article / interview set",
    sections: [
      {
        label: "Section A: Notice — Neighborhood Book Club",
        paragraphs: [
          "Do you enjoy reading good stories? Join the Oak Street Book Club! We are a group of neighbors who love to read and talk about books. We meet on the first Thursday of every month at 7:00 PM at the local library. Each month, we pick a new fiction book to read. At the meeting, we drink tea and discuss the story, the characters, and what we liked or didn't like. Joining the club is totally free! Just bring your library card and your love for reading.",
        ],
      },
      {
        label: "Section B: Paper vs. Screens — The Reading Corner",
        paragraphs: [
          "Today, many people read books on their smartphones or electronic tablets. Digital books are easy to carry and you can buy them instantly on the internet. However, many experts say that reading a real, paper book is much better for your brain.",
          "First, screens produce a bright blue light. If you read on a phone before bed, this blue light tricks your brain into thinking it is daytime. This makes it very hard to fall asleep. Paper books do not emit light, so reading a real book helps you relax and sleep better at night. Second, scientists have found that people remember stories better when they read paper books. Feeling the paper pages and physically turning them helps the brain connect with the story. So, the next time you want to read, put down your phone and pick up a real book!",
        ],
      },
      {
        label: "Section C: Interview — A Busy Mom's Break",
        paragraphs: [
          "Karen is a mother of two small children. She works all day and is usually very tired at night. Two months ago, she joined the Oak Street Book Club. \"I used to go to bed and look at social media on my phone for an hour,\" Karen explained. \"I couldn't sleep, and my eyes hurt. Since I joined the club, I have a reason to read paper books again. I read one chapter in bed every night, and I fall asleep much faster now.\"",
          "Karen also loves the meetings. \"When you have kids, you only talk about cartoons and toys,\" she laughed. \"Going to the library once a month gives me a chance to talk to other adults about interesting stories. It is my favorite night of the month.\"",
        ],
      },
    ],
    questions: [
      { q: "1. (Section A) What is the main purpose of the notice?", opts: ["To warn people to be quiet on Oak Street.", "To invite neighbors to a group that discusses books together.", "To force teenagers to read fiction books for school.", "To sell expensive tea to the library."], ans: 1 },
      { q: "2. (Section A) According to Section A, when does the book club meet?", opts: ["On the first Thursday of every month.", "Every Friday evening.", "Once a year at the local library.", "Every Saturday morning at 7:00 AM."], ans: 0 },
      { q: "3. (Section B) What is the main idea of Section B?", opts: ["Smartphones are now the only way people read books.", "Reading paper books offers real benefits that screens do not.", "Blue light from phones makes people feel hungry at night.", "Libraries should stop buying paper books completely."], ans: 1 },
      { q: "4. (Section B) In paragraph 1, the word screens most nearly means:", opts: ["the glass part of a phone or computer that shows images", "a cup of hot tea", "large wooden doors", "a thick paper book"], ans: 0 },
      { q: "5. (Section B) According to Section B, why are paper books better for sleeping?", opts: ["Because they are very boring to read.", "Because they do not emit bright blue light like phones.", "Because they smell good and calm you down.", "Because they are heavy and make your arms tired."], ans: 1 },
      { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To share a busy mom's positive experience with the book club.", "To ask the library for more toys for kids.", "To explain how to use social media on a phone.", "To complain about the children watching too many cartoons."], ans: 0 },
      { q: "7. (Section C) What did Karen do before bed before she joined the club?", opts: ["She drank hot tea and went straight to sleep.", "She cleaned her house for an hour.", "She read three paper books.", "She looked at her phone and her eyes hurt."], ans: 3 },
      { q: "8. (Section C) According to Karen, what is the best part about the meetings?", opts: ["She gets to bring her kids to the library.", "She gets to talk to other adults about interesting stories.", "She gets to buy cheap smartphones.", "She gets to watch cartoons on the big TV."], ans: 1 },
      { q: "9. (Sections B and C) How does Karen's story in Section C relate to the ideas in Section B?", opts: ["Karen shows that talking about cartoons is more interesting than books.", "Karen explains the technical difference between e-readers and tablets.", "Karen now sleeps better since switching to paper books, supporting Section B's claim.", "Karen proves that paper books are too heavy to read in bed."], ans: 2 },
      { q: "10. (Sections A and C) Based on the three sections, where does Karen go on the first Thursday of the month?", opts: ["To a fast-food restaurant.", "To her children's school.", "To buy a new smartphone.", "To the local library."], ans: 3 },
    ],
  },
];

function pad(n) { return n < 10 ? "0" + n : String(n); }
function letter(i) { return String.fromCharCode(65 + i); }

export default function ReadingA2_8() {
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
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#fff", letterSpacing: .5 }}>A2 READING PRACTICE — TEST 8</h2>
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
