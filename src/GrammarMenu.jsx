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
      <p style={{ color: "#7f8c8d", marginBottom: 30 }}>A2 level · 20 questions per block · 20 minutes each.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12 }}>
        {tests.map((n) => (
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
            }}
          >
            Block {n}
          </Link>
        ))}
      </div>
    </div>
  );
}
