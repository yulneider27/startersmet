import { Link } from "react-router-dom";
import grammarTopicsContent from "./grammarTopicsContent";

// New sub-section of Grammar: instead of picking a level block (1-20),
// the student picks a grammar topic and practices 30 mixed-tense
// questions on it. Reached from GrammarMenu.jsx via a "Practice by Topic"
// link — this does not replace or renumber the existing 20 level blocks.
export default function GrammarTopicsMenu() {
  const topics = Object.keys(grammarTopicsContent)
    .map(Number)
    .sort((a, b) => a - b);

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", fontFamily: "'Segoe UI', sans-serif", padding: "0 20px" }}>
      <Link to="/grammar" style={{ display: "inline-block", color: "#2c3e50", textDecoration: "none", fontWeight: "bold", fontSize: 14, marginBottom: 16 }}>
        ← Back to Grammar Menu
      </Link>
      <h1 style={{ color: "#2c3e50" }}>Grammar Practice — By Topic</h1>
      <p style={{ color: "#7f8c8d", marginBottom: 30 }}>
        A2 to B1+ · 30 questions per unit · 30 minutes each. Each unit focuses on one grammar point and mixes in earlier tenses so you
        learn to tell them apart.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
        {topics.map((n) => {
          const t = grammarTopicsContent[n];
          return (
            <Link
              key={n}
              to={`/grammar/topic/${n}`}
              style={{
                display: "block",
                padding: 20,
                background: "#f1f2f6",
                borderRadius: 10,
                textDecoration: "none",
                color: "#2c3e50",
                border: "1px solid #e0e6ed",
                position: "relative",
              }}
            >
              <div style={{ fontSize: 11, fontWeight: 700, color: "#7f8c8d", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>
                Unit {n} · {t.level}
              </div>
              <div style={{ fontWeight: "bold", fontSize: 16, marginBottom: 6 }}>{t.topicEs}</div>
              <div style={{ fontSize: 12.5, color: "#7f8c8d", lineHeight: 1.5 }}>{t.focus}</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
