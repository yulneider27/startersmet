import { Link } from "react-router-dom";

// Temporary stand-in for modules that don't have content yet (Reading,
// Grammar, Writing). Swap the route in App.jsx for the real module once
// it's built with the same "base + config" pattern as Speaking.
export default function ModulePlaceholder({ moduleName }) {
  return (
    <div style={{ maxWidth: 700, margin: "80px auto", textAlign: "center", fontFamily: "'Segoe UI', sans-serif", padding: "0 20px" }}>
      <h1 style={{ color: "#2c3e50", fontSize: 28, marginBottom: 12 }}>{moduleName} Practice</h1>
      <p style={{ color: "#7f8c8d", fontSize: 16, lineHeight: 1.6, marginBottom: 24 }}>
        This module is being built right now — check back shortly.
      </p>
      <Link to="/" style={{ color: "#4a90e2", fontWeight: "bold", textDecoration: "none" }}>
        ← Back to Dashboard
      </Link>
    </div>
  );
}
