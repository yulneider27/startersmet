import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const examDB = [
  {
    title: "Passage 1: The Giant Trees",
    level: "A2 — science / nature story",
    text: [
      "In the mountains of California, there is a forest filled with the biggest trees in the world. They are called Giant Sequoias. Some of these trees are as tall as a 20-story building, and their trunks are so wide that a car could drive through them.",
      "Giant Sequoias are also some of the oldest living things on Earth. Many of them have lived for more than 2,000 years. They survive for so long because they have very special bark (the outside skin of the tree). Their bark is very thick and protects the tree from insects and diseases.",
      "The most surprising fact about Giant Sequoias is that they actually need fire to survive. When a small forest fire burns the ground, it does not hurt the big trees because of their thick bark. Instead, the heat from the fire opens the tree's hard seeds, allowing them to fall to the earth. The fire also burns away dead leaves and small plants on the ground, making clean space for the new baby trees to grow. Without fire, the forest could not make new trees!",
    ],
    questions: [
      { q: "1. What is the main idea of the passage?", opts: ["California has too many dangerous forest fires.", "Cars should not drive through the forest in California.", "Information about the giant sequoia trees and how fire helps them.", "Insects and diseases are destroying the world's forests."], ans: 2 },
      { q: "2. According to the passage, where do the Giant Sequoias live?", opts: ["Next to a hot volcano.", "In the mountains of California.", "In a big city.", "In the desert."], ans: 1 },
      { q: "3. In paragraph 2, the word bark most nearly means:", opts: ["the sound a dog makes", "a large green car", "a small green leaf", "the outside skin of the tree"], ans: 3 },
      { q: "4. How does a small fire help the trees?", opts: ["It opens the seeds and makes clean space for baby trees to grow.", "It scares away the tourists who damage the forest.", "It brings rain clouds to the mountains.", "It kills the tall trees so new ones can take their place."], ans: 0 },
      { q: "5. What can be inferred about small fires in the Sequoia forest?", opts: ["They destroy the thick bark of the old trees.", "They are the worst enemy of the giant trees.", "They are actually a necessary and helpful part of nature.", "They make the weather too hot for seeds to grow."], ans: 2 },
    ],
  },
  {
    title: "Passage 2: The Photo Walk",
    level: "A2 — notice / magazine article / interview set",
    sections: [
      {
        label: "Section A: Notice — City Park Photo Walk",
        paragraphs: [
          "Do you like taking pictures? Join us for the \"Beginner Photo Walk\" this Sunday at 10:00 AM in City Park. A professional photographer will walk with the group and teach you how to take beautiful photos of trees, flowers, and animals. You do not need a fancy, expensive camera; you can bring a simple camera or just use your smartphone! The walk is completely free. We will meet by the large fountain at the entrance. Wear comfortable shoes and get ready to capture the beauty of nature!",
        ],
      },
      {
        label: "Section B: Seeing the World Differently — The Hobby Magazine",
        paragraphs: [
          "Taking photographs is a very popular hobby, and today, almost everyone has a camera in their pocket. But photography is not just about posting pictures on the internet. It is a hobby that changes the way you look at the world. When you walk without a camera, you usually look straight ahead and think about your problems.",
          "But when you have a camera in your hands, you start to pay attention. You notice the beautiful light shining through a leaf. You see the interesting colors of a bird. Photography forces you to slow down. Instead of rushing through your day, you stop to look at small details. This mindfulness helps reduce stress. It teaches your brain to find beauty in everyday life, even in simple things like a rain puddle or an old door.",
        ],
      },
      {
        label: "Section C: Interview — Leo's Old Camera",
        paragraphs: [
          "Leo is a 15-year-old student. Last Sunday, he attended the Beginner Photo Walk in City Park. I asked him about his experience. \"Most people brought their smartphones,\" Leo said. \"But I brought my grandfather's old camera. It uses real film, so I only have 24 pictures. I can't just take a hundred photos and delete the bad ones.\"",
          "Because he only had 24 pictures, Leo had to be careful. \"I had to look really closely before I pushed the button,\" he explained. \"I didn't take pictures of the big trees. I took a photo of a tiny green bug sitting on a yellow flower. I also took a photo of the interesting shadows on the ground. The walk taught me how to stop and really look at nature.\"",
        ],
      },
    ],
    questions: [
      { q: "1. (Section A) What is the main purpose of the notice?", opts: ["To warn people about taking photos of animals.", "To ask the city to fix the large fountain in the park.", "To sell expensive cameras to beginners.", "To invite people to a free photography walk in the park."], ans: 3 },
      { q: "2. (Section A) According to Section A, what equipment do you need to bring?", opts: ["You must buy a heavy, professional camera.", "You can use any simple camera or a smartphone.", "You need to bring a large picture of a tree.", "You must wear expensive clothes."], ans: 1 },
      { q: "3. (Section B) What is the main idea of Section B?", opts: ["Smartphones have ruined the art of professional photography.", "Taking photos is a very stressful and difficult job.", "Taking photos helps you slow down and see the beauty in everyday details.", "You must travel to foreign countries to take good photos."], ans: 2 },
      { q: "4. (Section B) In paragraph 2, the word details most nearly means:", opts: ["large, wide landscapes", "objects far in the distance", "loud and sudden noises", "small and important things"], ans: 3 },
      { q: "5. (Section B) According to Section B, what happens when you walk with a camera?", opts: ["You only think about your problems at work.", "You pay attention and notice beautiful things around you.", "You drop the camera in a rain puddle.", "You walk much faster and get good exercise."], ans: 1 },
      { q: "6. (Section C) What is the main purpose of Section C?", opts: ["To explain how to fix a broken smartphone screen.", "To complain about the bugs on the flowers in City Park.", "To share a teenager's experience using an old camera in the park.", "To argue that real film is too expensive for students."], ans: 2 },
      { q: "7. (Section C) What kind of camera did Leo bring to the walk?", opts: ["His grandfather's old film camera.", "A new, very expensive digital camera.", "His smartphone.", "A camera he bought at the park."], ans: 0 },
      { q: "8. (Section C) According to Leo, what did he take a picture of?", opts: ["The professional photographer leading the group.", "A tiny green bug on a yellow flower.", "The big trees in the middle of the park.", "The large fountain at the entrance."], ans: 1 },
      { q: "9. (Sections B and C) How does Leo's story in Section C relate to the ideas in Section B?", opts: ["Leo slowed down and noticed small details, just as Section B describes.", "Leo proves that film cameras are too complicated for teenagers to use.", "Leo shows that walking in a park is more tiring than staying home.", "Leo explains the best way to post nature photos on social media."], ans: 0 },
      { q: "10. (Sections A and C) Based on Section A, did Leo follow the rules for the photo walk?", opts: ["Yes, because he paid the photographer for the lesson.", "No, because he refused to take pictures of trees.", "No, because he did not use a smartphone.", "Yes, because he brought his own camera and didn't need a fancy one."], ans: 3 },
    ],
  },
];

function pad(n) { return n < 10 ? "0" + n : String(n); }
function letter(i) { return String.fromCharCode(65 + i); }

export default function ReadingA2_10() {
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
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#fff", letterSpacing: .5 }}>A2 READING PRACTICE — TEST 10</h2>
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
