import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "./supabaseClient";

// Adapted from the real MET software's resetpassword.jsx. Fixes vs. the original:
// - Hardcoded "app.met-exam.com" (the OTHER software's domain) -> starters.met-exam.com
// - "Resend link" called /api/forgot-password, which doesn't exist — pointed
//   it at /api/resend-access (the endpoint that actually sends this email).
// - "Go to Login" now goes to /login (Starters' root "/" is the Dashboard,
//   not the login page like in the original MET software).

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirm,  setConfirm]  = useState("");
  const [loading,  setLoading]  = useState(false);
  const [done,     setDone]     = useState(false);
  const [error,    setError]    = useState("");
  const [ready,    setReady]    = useState(false);
  const [linkError, setLinkError] = useState(false);
  const [resendEmail, setResendEmail] = useState("");
  const [resendSent,  setResendSent]  = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendError,   setResendError]   = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    // 1. Detectar error en la URL (link expirado o inválido)
    const hash = window.location.hash;
    const params = new URLSearchParams(hash.replace("#", "?"));
    const errorDescription = params.get("error_description") || "";

    if (
      errorDescription.toLowerCase().includes("invalid") ||
      errorDescription.toLowerCase().includes("expired")
    ) {
      setLinkError(true);
      return;
    }

    // También detectar en query string (algunos navegadores lo ponen ahí)
    const qParams = new URLSearchParams(window.location.search);
    const qError = qParams.get("error_description") || "";
    if (
      qError.toLowerCase().includes("invalid") ||
      qError.toLowerCase().includes("expired")
    ) {
      setLinkError(true);
      return;
    }

    // 2. Flujo normal: esperar sesión válida
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (
        event === "PASSWORD_RECOVERY" ||
        event === "SIGNED_IN" ||
        event === "USER_UPDATED"
      ) {
        if (session) setReady(true);
      }
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) setReady(true);
    });

    // 3. Timeout: si después de 60 segundos no hay sesión, mostrar error
    const timeout = setTimeout(() => {
      setReady(prev => {
        if (!prev) setLinkError(true);
        return prev;
      });
    }, 60000);

    return () => {
      clearTimeout(timeout);
      subscription?.unsubscribe();
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) { setError("Passwords do not match."); return; }
    if (password.length < 6)  { setError("Password must be at least 6 characters."); return; }
    setLoading(true); setError("");
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      setDone(true);
    }
  };

  const handleResend = async (e) => {
    e.preventDefault();
    if (!resendEmail.trim()) { setResendError("Please enter your email."); return; }
    setResendLoading(true); setResendError("");

    try {
      const res = await fetch("/api/resend-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: resendEmail.trim() })
      });
      const data = await res.json();
      setResendLoading(false);
      if (!res.ok) {
        setResendError(data.error || "Something went wrong. Please try again.");
      } else {
        setResendSent(true);
      }
    } catch (err) {
      setResendLoading(false);
      setResendError("Connection error: " + err.message);
    }
  };

  // ─── PANTALLA: link expirado ───────────────────────────────────────────────
  if (linkError) {
    return (
      <div style={{ fontFamily:"system-ui,sans-serif", minHeight:"100vh", background:"#f7f7f6", display:"flex", alignItems:"center", justifyContent:"center", padding:"24px 16px" }}>
        <div style={{ background:"#fff", borderRadius:12, padding:"48px 40px", width:"100%", maxWidth:420, boxShadow:"0 4px 24px rgba(12,28,46,.08)" }}>
          <p style={{ fontSize:12, fontWeight:600, color:"rgba(12,28,46,.35)", letterSpacing:".14em", textTransform:"uppercase", marginBottom:32 }}>ESY Academy</p>

          {!resendSent ? (
            <>
              <div style={{ textAlign:"center", marginBottom:28 }}>
                <div style={{ fontSize:40, marginBottom:14 }}>⏰</div>
                <h1 style={{ fontSize:21, fontWeight:500, color:"#0c1c2e", marginBottom:10 }}>Your link has expired</h1>
                <p style={{ fontSize:13.5, color:"rgba(12,28,46,.5)", lineHeight:1.65 }}>
                  Access links are only valid for <strong>1 hour</strong>. Enter your email below and we'll send you a new one right away.
                </p>
              </div>

              <form onSubmit={handleResend}>
                <div style={{ marginBottom:16 }}>
                  <label style={{ display:"block", fontSize:10.5, fontWeight:500, color:"rgba(12,28,46,.38)", textTransform:"uppercase", letterSpacing:".1em", marginBottom:7 }}>Your email</label>
                  <input
                    type="email"
                    value={resendEmail}
                    onChange={e => setResendEmail(e.target.value)}
                    required
                    placeholder="you@email.com"
                    style={{ width:"100%", padding:"11px 14px", background:"#f7f7f6", border:"1px solid rgba(12,28,46,.12)", borderRadius:7, fontFamily:"inherit", fontSize:14, color:"#0c1c2e", outline:"none", boxSizing:"border-box" }}
                  />
                </div>
                {resendError && (
                  <div style={{ background:"#fff0f0", border:"1px solid rgba(220,50,50,.15)", borderRadius:7, padding:"10px 14px", marginBottom:14, fontSize:12.5, color:"#c0392b" }}>
                    {resendError}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={resendLoading}
                  style={{ width:"100%", padding:13, background:"#0c1c2e", color:"#fff", border:"none", borderRadius:7, fontFamily:"inherit", fontSize:13.5, fontWeight:500, cursor: resendLoading ? "not-allowed" : "pointer", opacity: resendLoading ? .6 : 1 }}
                >
                  {resendLoading ? "Sending..." : "Send new link"}
                </button>
              </form>

              <p style={{ fontSize:12, color:"rgba(12,28,46,.35)", textAlign:"center", marginTop:20, lineHeight:1.6 }}>
                Need help? Contact us at{" "}
                <a href="mailto:info@esyacademy.co" style={{ color:"#0c1c2e", fontWeight:500 }}>info@esyacademy.co</a>
                {" "}or WhatsApp{" "}
                <a href="https://wa.me/573193976182" style={{ color:"#0c1c2e", fontWeight:500 }}>+57 319 397 6182</a>
              </p>
            </>
          ) : (
            <div style={{ textAlign:"center" }}>
              <div style={{ fontSize:48, marginBottom:16 }}>📬</div>
              <h1 style={{ fontSize:21, fontWeight:500, color:"#0c1c2e", marginBottom:12 }}>Check your inbox</h1>
              <p style={{ fontSize:13.5, color:"rgba(12,28,46,.5)", lineHeight:1.65, marginBottom:24 }}>
                If an account exists for <strong>{resendEmail}</strong>, a new access link has been sent. Open it within the next hour to create your password.
              </p>
              <div style={{ background:"rgba(232,201,107,.1)", border:"1px solid rgba(232,201,107,.3)", borderRadius:8, padding:"14px 18px", fontSize:13, color:"#856404", textAlign:"left", lineHeight:1.6 }}>
                📌 <strong>Tip:</strong> Open the link immediately and click it only once. Check your spam folder if you don't see it.
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ─── PANTALLA: verificando link (estado inicial normal) ───────────────────
  return (
    <div style={{ fontFamily:"system-ui,sans-serif", minHeight:"100vh", background:"#f7f7f6", display:"flex", alignItems:"center", justifyContent:"center", padding:"24px 16px" }}>
      <div style={{ background:"#fff", borderRadius:12, padding:"48px 40px", width:"100%", maxWidth:420, boxShadow:"0 4px 24px rgba(12,28,46,.08)" }}>
        <p style={{ fontSize:12, fontWeight:600, color:"rgba(12,28,46,.35)", letterSpacing:".14em", textTransform:"uppercase", marginBottom:32 }}>ESY Academy</p>

        {/* Verificando... */}
        {!ready && (
          <div style={{ textAlign:"center", padding:"32px 0" }}>
            <div style={{ fontSize:32, marginBottom:16 }}>🔐</div>
            <h1 style={{ fontSize:20, fontWeight:400, color:"#0c1c2e", marginBottom:8 }}>Verifying your link...</h1>
            <p style={{ fontSize:13, color:"rgba(12,28,46,.4)", fontWeight:300 }}>Please wait a moment.</p>
          </div>
        )}

        {/* Contraseña creada exitosamente */}
        {ready && done && (
          <div style={{ textAlign:"center" }}>
            <div style={{ fontSize:48, marginBottom:16 }}>✅</div>
            <h1 style={{ fontSize:22, fontWeight:400, color:"#0c1c2e", marginBottom:12 }}>Password created!</h1>
            <p style={{ fontSize:14, color:"rgba(12,28,46,.5)", lineHeight:1.6, marginBottom:28 }}>
              Your account is ready. Save this link — it is your permanent access to the portal:
            </p>
            <div style={{ background:"#0c1c2e", borderRadius:8, padding:"16px 20px", marginBottom:24 }}>
              <p style={{ fontSize:11, fontWeight:600, color:"rgba(255,255,255,.45)", textTransform:"uppercase", letterSpacing:".1em", marginBottom:6 }}>Your access link</p>
              <a href="https://starters.met-exam.com" style={{ fontSize:15, fontWeight:600, color:"#e8c96b", textDecoration:"none", wordBreak:"break-all" }}>
                starters.met-exam.com
              </a>
            </div>
            <div style={{ background:"rgba(232,201,107,.1)", border:"1px solid rgba(232,201,107,.3)", borderRadius:8, padding:"14px 18px", fontSize:13, color:"#856404", textAlign:"left", lineHeight:1.6, marginBottom:28 }}>
              📌 <strong>Important:</strong> The link you received by email is only for creating your account. To log in in the future, always use the link above with your email and password.
            </div>
            <button onClick={() => navigate("/login")}
              style={{ width:"100%", padding:13, background:"#0c1c2e", color:"#fff", border:"none", borderRadius:7, fontFamily:"inherit", fontSize:13.5, fontWeight:500, cursor:"pointer" }}>
              Go to Login →
            </button>
          </div>
        )}

        {/* Formulario: crear contraseña */}
        {ready && !done && (
          <>
            <h1 style={{ fontSize:22, fontWeight:400, color:"#0c1c2e", marginBottom:8 }}>Create your password</h1>
            <p style={{ fontSize:13, color:"rgba(12,28,46,.4)", marginBottom:32, fontWeight:300 }}>Choose a secure password to access the portal.</p>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom:16 }}>
                <label style={{ display:"block", fontSize:10.5, fontWeight:500, color:"rgba(12,28,46,.38)", textTransform:"uppercase", letterSpacing:".1em", marginBottom:7 }}>New password</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="At least 6 characters"
                  style={{ width:"100%", padding:"11px 14px", background:"#f7f7f6", border:"1px solid rgba(12,28,46,.12)", borderRadius:7, fontFamily:"inherit", fontSize:14, color:"#0c1c2e", outline:"none", boxSizing:"border-box" }} />
              </div>
              <div style={{ marginBottom:24 }}>
                <label style={{ display:"block", fontSize:10.5, fontWeight:500, color:"rgba(12,28,46,.38)", textTransform:"uppercase", letterSpacing:".1em", marginBottom:7 }}>Confirm password</label>
                <input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} required placeholder="Repeat your password"
                  style={{ width:"100%", padding:"11px 14px", background:"#f7f7f6", border:"1px solid rgba(12,28,46,.12)", borderRadius:7, fontFamily:"inherit", fontSize:14, color:"#0c1c2e", outline:"none", boxSizing:"border-box" }} />
              </div>
              {error && (
                <div style={{ background:"#fff0f0", border:"1px solid rgba(220,50,50,.15)", borderRadius:7, padding:"10px 14px", marginBottom:16, fontSize:12.5, color:"#c0392b" }}>
                  {error}
                </div>
              )}
              <button type="submit" disabled={loading}
                style={{ width:"100%", padding:13, background:"#0c1c2e", color:"#fff", border:"none", borderRadius:7, fontFamily:"inherit", fontSize:13.5, fontWeight:500, cursor: loading ? "not-allowed" : "pointer", opacity: loading ? .6 : 1 }}>
                {loading ? "Saving..." : "Create password"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
