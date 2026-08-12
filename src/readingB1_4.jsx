import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const examDB = [
  {
    title: "Passage 1: The Mistake That Stuck",
    level: "B1 — history / invention story",
    text: [
      "In 1968, Dr. Spencer Silver was a chemist working for the 3M company. His boss gave him a very specific job: to invent a super-strong glue for building airplanes. However, Silver's experiment failed. Instead of a super-strong glue, he accidentally created a very weak glue. It was sticky enough to hold a piece of paper to a wall, but it could be removed easily without leaving any marks. Silver knew it was a unique invention, but no one could think of a good way to use it.",
      "Six years later, another scientist at the company named Art Fry was singing in his church choir. Fry was frustrated because the small paper bookmarks he used to keep his place in his music book kept falling out. Suddenly, he remembered Dr. Silver's weak glue.",
      "Fry put a little bit of the weak glue on the back of his bookmarks. It worked perfectly. The bookmark stayed in the book, but he could pull it off without tearing the paper. Fry realized this could be a fantastic office product. After some testing, the company officially sold the product as the \"Post-it Note.\" Today, it is hard to find an office or a school anywhere in the world that does not use these colorful, sticky pieces of paper.",
    ],
    questions: [
      { q: "1. What is the main idea of the passage?", opts: ["Dr. Spencer Silver was a terrible chemist who made many mistakes.", "Church choirs need special equipment to keep their music books organized.", "3M is a company that builds airplanes and scientific tools.", "A failed experiment eventually led to the invention of a famous office product."], ans: 3 },
      { q: "2. According to the passage, what was Dr. Silver originally trying to invent?", opts: ["A very strong glue to be used in airplane construction.", "A new type of paper for office workers.", "A colorful bookmark for a church choir.", "A weak glue that leaves no marks on walls."], ans: 0 },
      { q: "3. In paragraph 2, the word frustrated most nearly means:", opts: ["highly confused", "annoyed and upset", "completely relaxed", "extremely happy"], ans: 1 },
      { q: "4. Why was Art Fry's use of the glue successful?", opts: ["It permanently attached his music book to the church wall.", "It made his music book look more colorful and professional.", "It held his bookmark in place without damaging the book's pages.", "It was much cheaper than the bookmarks he usually bought."], ans: 2 },
      { q: "5. What can be inferred about the \"Post-it Note\"?", opts: ["It was immediately popular the day Dr. Silver invented the glue.", "It is considered a dangerous product because the glue is toxic.", "It took several years and a second person to find a practical use for it.", "It is only used by musicians and church choirs today."], ans: 2 },
    ],
  },
  {
    title: "Passage 2: The Rise of E-Sports",
    level: "B1 — tournament announcement / article / interview set",
    sections: [
      {
        label: "Section A: Tournament Announcement — The Global Gaming Cup",
        paragraphs: [
          "Calling all gamers! The annual Global Gaming Cup is returning to the City Arena on November 15th. This year, over 50 professional teams from around the world will compete in popular video games for a massive prize pool of $1 million. Fans can buy tickets to watch the action live on the giant stadium screens, meet their favorite players, and buy exclusive team merchandise. Standard tickets are $40 for the weekend. VIP tickets are $150 and include front-row seats and a backstage pass. Don't miss the biggest \"e-sports\" event of the year!",
        ],
      },
      {
        label: "Section B: The Rise of E-Sports",
        paragraphs: [
          "Ten years ago, playing video games was mostly seen as a casual hobby to do in your living room. Today, competitive gaming, known as \"e-sports,\" has transformed into a billion-dollar global industry. Just like traditional sports such as soccer or basketball, e-sports require intense practice, strategy, and teamwork. Professional gamers train for up to ten hours a day. They have coaches, nutritionists, and sponsors who pay them large salaries. The biggest change is the audience. Millions of people now prefer to watch other people play video games online rather than watch traditional sports on television. Major e-sports tournaments easily fill huge stadiums with screaming fans. The excitement is identical to a rock concert or a championship football game. For the younger generation, e-sports are not just games; they are the future of digital entertainment.",
        ],
      },
      {
        label: "Section C: Interview — Life Behind the Screen",
        paragraphs: [
          "Leo \"Shadow\" Chen is the captain of a top e-sports team. At only 21 years old, he travels the world competing in tournaments. I asked Leo what his daily life is really like. \"People think my life is easy because I just sit and play games,\" Leo laughs. \"But it is mentally exhausting. We practice specific strategies over and over again. My hands and wrists hurt, and the pressure to win is huge because we have sponsors relying on us.\" Despite the stress, Leo loves his career. \"Walking into a stadium and hearing 20,000 people chanting your team's name is the best feeling in the world,\" he says. However, Leo knows he cannot play forever. \"Your reaction time gets slower as you get older. Most players retire by age 25. After I retire, I want to become a team coach to help the next generation.\"",
        ],
      },
    ],
    questions: [
      { q: "1. (Section A) What is the primary purpose of the announcement?", opts: ["To advertise a live competitive gaming event happening in November.", "To explain the rules that professional teams must follow during matches.", "To compare ticket prices between e-sports and traditional football games.", "To recruit new coaches and nutritionists for professional teams."], ans: 0 },
      { q: "2. (Section A) According to Section A, what is included with a VIP ticket?", opts: ["A free video game console.", "Front-row seats and a backstage pass.", "A discount on team merchandise.", "A chance to play in the tournament."], ans: 1 },
      { q: "3. (Section B) What is the main idea of Section B?", opts: ["Coaches and nutritionists are stealing money from professional gamers.", "Television companies are losing money because no one watches traditional sports.", "Video games are a waste of time and stop kids from playing soccer.", "Competitive gaming has grown from a simple hobby into a massive, professional industry."], ans: 3 },
      { q: "4. (Section B) In paragraph 2, the word intense most nearly means:", opts: ["completely fake", "relaxing", "lazy", "extreme or very strong"], ans: 3 },
      { q: "5. (Section B) According to Section B, how do professional gamers prepare for tournaments?", opts: ["They practice for many hours a day with the help of coaches.", "They buy expensive tickets to watch other teams play.", "They watch traditional sports like basketball to learn strategies.", "They sleep for ten hours to rest their eyes."], ans: 0 },
      { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To argue that teenagers should drop out of school to play games.", "To give a realistic view of a professional gamer's life and challenges.", "To complain about the low salaries in the e-sports industry.", "To teach readers how to win at popular video games."], ans: 1 },
      { q: "7. (Section C) Why does Leo say his job is mentally exhausting?", opts: ["He has to answer thousands of emails from his fans.", "He has to practice repetitive strategies under a lot of pressure.", "He dislikes his sponsors and coaches.", "He has to carry heavy computers around the world."], ans: 1 },
      { q: "8. (Section C) According to Leo, why do most players retire early?", opts: ["Their sponsors stop paying them after age 25.", "They get bored of playing the same video games.", "Their reaction times decrease as they get older.", "They want to go back to a traditional university."], ans: 2 },
      { q: "9. (Cross-Text) How does Leo's interview in Section C support the claims made in Section B?", opts: ["Leo explains why nutritionists are not necessary for professional gamers.", "Leo proves that most players continue competing well past age 30.", "Leo shows that e-sports players face less pressure than traditional athletes.", "Leo's description of his training and stress confirms the intensity of e-sports described in Section B."], ans: 3 },
      { q: "10. (Cross-Text) Based on the three sections, where will Leo most likely be on November 15th?", opts: ["Resting in his living room.", "Retiring from his team.", "Competing at the City Arena.", "Buying a standard ticket for $40."], ans: 2 },
    ],
  },
];

function pad(n) { return n < 10 ? "0" + n : String(n); }
function letter(i) { return String.fromCharCode(65 + i); }

export default function ReadingB1_4() {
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
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#fff", letterSpacing: .5 }}>B1 READING PRACTICE — TEST 4</h2>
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
