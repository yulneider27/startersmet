import { Link } from "react-router-dom";
import grammarContent from "./grammarContent";

// Temporary menu — no progress tracking yet (needs the Supabase-backed
// useTestProgress hook from the master doc §7.3, still pending).
export default function GrammarMenu() {
  const tests = Object.keys(grammarContent)
    .map(Number)
    .sort((a, b) => a - b);

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", fontFamily: "'Segoe UI', sans-serif", padding: "0 20px" }}>
      <Link to="/" style={{ display: "inline-block", color: "#2c3e50", textDecoration: "none", fontWeight: "bold", fontSize: 14, marginBottom: 16 }}>
        ← Back to Dashboard
      </Link>
      <h1 style={{ color: "#2c3e50" }}>Grammar Practice — MET Starters</h1>
      <p style={{ color: "#7f8c8d", marginBottom: 20 }}>A2 &amp; B1 levels · 20 questions per block · 20 minutes each.</p>
      <Link
        to="/grammar/topics"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          padding: "16px 20px",
          background: "#2c3e50",
          borderRadius: 10,
          textDecoration: "none",
          color: "#ffffff",
          marginBottom: 30,
        }}
      >
        <span>
          <div style={{ fontWeight: "bold", fontSize: 15 }}>📚 Practice by Topic</div>
          <div style={{ fontSize: 12.5, opacity: 0.75, marginTop: 2 }}>
            Presente, pasado, futuro (will), going to, modal verbs, connectors — 30 questions per topic, with answer explanations.
          </div>
        </span>
        <span style={{ fontSize: 20 }}>→</span>
      </Link>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12 }}>
        {tests.map((n) => {
          const level = grammarContent[n].level;
          return (
            <Link
              key={n}
              to={`/grammar/test/${n}`}
              style={{
                display: "block",
                padding: 16,
                background: "#f1f2f6",
                borderRadius: 10,
                textDecoration: "none",
                color: "#2c3e50",
                fontWeight: "bold",
                textAlign: "center",
                border: "1px solid #e0e6ed",
                position: "relative",
              }}
            >
              Block {n}
              {level && (
                <div style={{ fontWeight: "normal", fontSize: 11, color: "#7f8c8d", marginTop: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>
                  {level}
                </div>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
