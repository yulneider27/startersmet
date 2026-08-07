import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "./supabaseClient";

// Adapted from the real MET software's login.jsx. Fixes vs. the original:
// - navigate("/dashboard") -> navigate("/")  (Starters' Dashboard lives at "/", not "/dashboard")
// - "Forgot password" called a /api/forgot-password endpoint that doesn't
//   exist anywhere in the source files — pointed it at /api/resend-access,
//   which is the endpoint that actually does this job (sends a fresh
//   access/reset link without touching the subscription).

export default function Login() {
  const [email, setEmail]               = useState("");
  const [password, setPassword]         = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading]           = useState(false);
  const [error, setError]               = useState("");
  const [mounted, setMounted]           = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => setMounted(true), 50);
    const hash = window.location.hash;
    if (hash && (hash.includes("type=recovery") || hash.includes("type=invite"))) {
      navigate("/reset-password" + hash);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
      if (authError) {
        setError("Incorrect email or password.");
        setLoading(false);
        return;
      }
      navigate("/");
    } catch (err) {
      setError("Unexpected error. Please try again.");
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) { setError("Please enter your email first."); return; }
    try {
      const res = await fetch("/api/resend-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.toLowerCase().trim() })
      });
      const data = await res.json();
      if (!res.ok) {
        setError("We couldn't send the email. Please check the address.");
      } else {
        setError("");
        alert("We've sent you an email to reset your password.");
      }
    } catch (err) {
      setError("Connection error. Please try again.");
    }
  };

  return (
    <div style={{ fontFamily:"system-ui,sans-serif", minHeight:"100vh", display:"grid", gridTemplateColumns:"1fr 1fr", opacity: mounted?1:0, transition:"opacity .5s ease" }}>
      <div style={{ background:"#0c1c2e", position:"relative", overflow:"hidden", display:"flex", flexDirection:"column", justifyContent:"center", padding:"64px 56px" }}>
        <div style={{ position:"relative", zIndex:1 }}>
          <p style={{ fontSize:12, fontWeight:600, color:"rgba(255,255,255,.3)", letterSpacing:".2em", textTransform:"uppercase", marginBottom:72 }}>ESY Academy</p>
          <h2 style={{ fontSize:36, color:"#fff", lineHeight:1.22, fontWeight:400, marginBottom:16, letterSpacing:"-.01em" }}>
            Welcome to MET Starters<br /><em style={{ color:"rgba(255,255,255,.5)" }}>by ESY Academy.</em>
          </h2>
          <p style={{ fontSize:15, color:"rgba(255,255,255,.6)", fontWeight:300 }}>Secure the score you need.</p>
        </div>
        <div style={{ position:"absolute", bottom:44, left:56, right:56, borderTop:"1px solid rgba(255,255,255,.06)", paddingTop:18, fontSize:11, color:"rgba(255,255,255,.16)", letterSpacing:".07em" }}>
          © 2026 ESY Academy · All rights reserved
        </div>
      </div>
      <div style={{ background:"#f7f7f6", display:"flex", alignItems:"center", justifyContent:"center", padding:"48px 40px" }}>
        <div style={{ width:"100%", maxWidth:392 }}>
          <p style={{ fontSize:12, fontWeight:600, color:"#0c1c2e", letterSpacing:".14em", textTransform:"uppercase", marginBottom:48, opacity:.45 }}>ESY Academy</p>
          <div style={{ marginBottom:32 }}>
            <h1 style={{ fontSize:23, fontWeight:400, color:"#0c1c2e", marginBottom:5 }}>Sign in to your account</h1>
            <p style={{ fontSize:12.5, color:"rgba(12,28,46,.36)", fontWeight:300 }}>Enter your credentials to access the portal.</p>
          </div>
          <form onSubmit={handleSubmit}>
            <div style={{ display:"flex", flexDirection:"column", gap:15, marginBottom:22 }}>
              <div>
                <label style={{ display:"block", fontSize:10.5, fontWeight:500, color:"rgba(12,28,46,.38)", textTransform:"uppercase", letterSpacing:".1em", marginBottom:7 }}>Email</label>
                <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required
                  style={{ width:"100%", padding:"11px 14px", background:"#fff", border:"1px solid rgba(12,28,46,.12)", borderRadius:7, fontFamily:"inherit", fontSize:14, color:"#0c1c2e", outline:"none", boxSizing:"border-box" }} />
              </div>
              <div style={{ position:"relative" }}>
                <label style={{ display:"block", fontSize:10.5, fontWeight:500, color:"rgba(12,28,46,.38)", textTransform:"uppercase", letterSpacing:".1em", marginBottom:7 }}>Password</label>
                <input type={showPassword?"text":"password"} placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required
                  style={{ width:"100%", padding:"11px 44px 11px 14px", background:"#fff", border:"1px solid rgba(12,28,46,.12)", borderRadius:7, fontFamily:"inherit", fontSize:14, color:"#0c1c2e", outline:"none", boxSizing:"border-box" }} />
                <button type="button" onClick={() => setShowPassword(v => !v)}
                  style={{ position:"absolute", right:12, bottom:11, background:"none", border:"none", cursor:"pointer", color:"rgba(12,28,46,.3)", display:"flex", padding:0 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    {showPassword
                      ? <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></>
                      : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>}
                  </svg>
                </button>
              </div>
              <span onClick={handleForgotPassword} style={{ display:"block", textAlign:"right", fontSize:11.5, color:"rgba(12,28,46,.4)", cursor:"pointer", marginTop:-6 }}>
                Forgot your password?
              </span>
            </div>
            {error && <div style={{ background:"#fff0f0", border:"1px solid rgba(220,50,50,.15)", borderRadius:7, padding:"10px 14px", marginBottom:16, fontSize:12.5, color:"#c0392b", lineHeight:1.5 }}>{error}</div>}
            <button type="submit" disabled={loading}
              style={{ width:"100%", padding:13, background:"#0c1c2e", color:"#fff", border:"none", borderRadius:7, fontFamily:"inherit", fontSize:13.5, fontWeight:500, cursor:loading?"not-allowed":"pointer", letterSpacing:".04em", display:"flex", alignItems:"center", justifyContent:"center", gap:8, marginBottom:18, opacity:loading?.6:1, transition:"background .2s" }}>
              {loading ? "Signing in..." : "Sign in to Portal"}
            </button>
          </form>
          <div style={{ textAlign:"center", fontSize:12, color:"rgba(12,28,46,.32)", marginTop:8 }}>
            Having trouble? <a href="mailto:info@esyacademy.co" style={{ color:"#0c1c2e", fontWeight:500 }}>Contact us</a>
          </div>
        </div>
      </div>
    </div>
  );
}
