import { useState } from "react";

// Self-service activation: a student who already has a row in `subscriptions`
// (created by an admin via /admin, or by a future purchase webhook) enters
// their email here to get their "create your password" link. This does NOT
// create a subscription by itself — see api/register.js.

export default function Register() {
  const [email,   setEmail]   = useState("");
  const [loading, setLoading] = useState(false);
  const [sent,    setSent]    = useState(false);
  const [error,   setError]   = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.toLowerCase().trim() })
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Unexpected error. Please try again.");
      else setSent(true);
    } catch (err) {
      setError("Connection error. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div style={{ fontFamily:"system-ui,sans-serif", minHeight:"100vh", display:"grid", gridTemplateColumns:"1fr 1fr" }}>
      <div style={{ background:"#0c1c2e", display:"flex", flexDirection:"column", justifyContent:"center", padding:"64px 56px", position:"relative" }}>
        <p style={{ fontSize:12, fontWeight:600, color:"rgba(255,255,255,.3)", letterSpacing:".2em", textTransform:"uppercase", marginBottom:72 }}>ESY Academy</p>
        <h2 style={{ fontSize:36, color:"#fff", lineHeight:1.22, fontWeight:400, marginBottom:16 }}>
          Activate your access<br /><em style={{ color:"rgba(255,255,255,.5)" }}>to MET Starters.</em>
        </h2>
        <p style={{ fontSize:15, color:"rgba(255,255,255,.6)", fontWeight:300, marginBottom:32 }}>
          Enter the email you used to purchase and we will send you a link to create your password.
        </p>
        <div style={{ background:"rgba(232,201,107,.1)", border:"1px solid rgba(232,201,107,.25)", borderRadius:8, padding:"16px 20px" }}>
          <p style={{ fontSize:13, color:"rgba(232,201,107,.9)", margin:0, lineHeight:1.6 }}>
            📌 <strong>Important:</strong> Use the same email you used to purchase. If you have any issues, contact us at <span style={{ textDecoration:"underline" }}>info@esyacademy.com</span>
          </p>
        </div>
        <div style={{ position:"absolute", bottom:44, left:56, right:56, borderTop:"1px solid rgba(255,255,255,.06)", paddingTop:18, fontSize:11, color:"rgba(255,255,255,.16)" }}>
          © 2026 ESY Academy · All rights reserved
        </div>
      </div>

      <div style={{ background:"#f7f7f6", display:"flex", alignItems:"center", justifyContent:"center", padding:"48px 40px" }}>
        <div style={{ width:"100%", maxWidth:392 }}>
          <p style={{ fontSize:12, fontWeight:600, color:"#0c1c2e", letterSpacing:".14em", textTransform:"uppercase", marginBottom:48, opacity:.45 }}>ESY Academy</p>

          {sent ? (
            <div style={{ textAlign:"center" }}>
              <div style={{ fontSize:48, marginBottom:16 }}>✅</div>
              <h1 style={{ fontSize:22, fontWeight:400, color:"#0c1c2e", marginBottom:12 }}>Check your email!</h1>
              <p style={{ fontSize:14, color:"rgba(12,28,46,.5)", lineHeight:1.6, marginBottom:24 }}>
                We sent a link to <strong style={{ color:"#0c1c2e" }}>{email}</strong> to create your password and access the portal.
              </p>
              <div style={{ background:"rgba(232,201,107,.12)", border:"1px solid rgba(232,201,107,.3)", borderRadius:8, padding:"14px 18px", fontSize:13, color:"#856404", textAlign:"left", lineHeight:1.6 }}>
                📧 If you don't see it in your inbox, check your <strong>spam or junk folder</strong>.
              </div>
              <button onClick={() => { setSent(false); setEmail(""); }}
                style={{ marginTop:24, fontSize:12.5, color:"rgba(12,28,46,.4)", background:"none", border:"none", cursor:"pointer", textDecoration:"underline" }}>
                Try with a different email
              </button>
            </div>
          ) : (
            <>
              <div style={{ marginBottom:32 }}>
                <h1 style={{ fontSize:23, fontWeight:400, color:"#0c1c2e", marginBottom:5 }}>Activate your access</h1>
                <p style={{ fontSize:12.5, color:"rgba(12,28,46,.36)", fontWeight:300 }}>Enter your email to receive your access link.</p>
              </div>
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom:20 }}>
                  <label style={{ display:"block", fontSize:10.5, fontWeight:500, color:"rgba(12,28,46,.38)", textTransform:"uppercase", letterSpacing:".1em", marginBottom:7 }}>Purchase email</label>
                  <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required
                    style={{ width:"100%", padding:"11px 14px", background:"#fff", border:"1px solid rgba(12,28,46,.12)", borderRadius:7, fontFamily:"inherit", fontSize:14, color:"#0c1c2e", outline:"none", boxSizing:"border-box" }} />
                </div>
                {error && <div style={{ background:"#fff0f0", border:"1px solid rgba(220,50,50,.15)", borderRadius:7, padding:"10px 14px", marginBottom:16, fontSize:12.5, color:"#c0392b", lineHeight:1.5 }}>{error}</div>}
                <button type="submit" disabled={loading}
                  style={{ width:"100%", padding:13, background:"#0c1c2e", color:"#fff", border:"none", borderRadius:7, fontFamily:"inherit", fontSize:13.5, fontWeight:500, cursor:loading?"not-allowed":"pointer", opacity:loading?.6:1, marginBottom:20 }}>
                  {loading ? "Verifying..." : "Send access link"}
                </button>
              </form>
              <div style={{ textAlign:"center", fontSize:12, color:"rgba(12,28,46,.32)" }}>
                Already have a password? <a href="/login" style={{ color:"#0c1c2e", fontWeight:500 }}>Sign in</a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
