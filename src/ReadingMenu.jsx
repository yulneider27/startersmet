import { Link } from "react-router-dom";
import readingContent from "./readingContent";

// Temporary menu — no progress tracking yet (needs the Supabase-backed
// useTestProgress hook from the master doc §7.3, still pending).
// A2 (tests 1-10) and B1 (tests 11-20) share one menu, badged by level —
// same pattern as GrammarMenu.
export default function ReadingMenu() {
  const tests = Object.keys(readingContent)
    .map(Number)
    .sort((a, b) => a - b);

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", fontFamily: "'Segoe UI', sans-serif", padding: "0 20px" }}>
      <Link to="/" style={{ display: "inline-block", color: "#2c3e50", textDecoration: "none", fontWeight: "bold", fontSize: 14, marginBottom: 16 }}>
        ← Back to Dashboard
      </Link>
      <h1 style={{ color: "#2c3e50" }}>Reading Practice — MET Starters</h1>
      <p style={{ color: "#7f8c8d", marginBottom: 30 }}>A2 &amp; B1 levels · 2 parts, 15 questions per test · 45 minutes each.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12 }}>
        {tests.map((n) => {
          const { level } = readingContent[n];
          const displayNum = level === "B1" ? n - 10 : n;
          return (
            <Link
              key={n}
              to={`/reading/test/${n}`}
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
              Test {displayNum}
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
