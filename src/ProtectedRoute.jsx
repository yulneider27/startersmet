import { useState, useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { supabase } from "./supabaseClient";

// Adapted from the real MET software's ProtectedRoute.jsx. Fixes vs. the original:
// - Denied (no session) now redirects to "/login" — the original redirected
//   to "/" because in that software "/" WAS the login page. In Starters "/"
//   is the Dashboard, so redirecting there would just loop back here.
// - "isDashboard" check now matches "/" instead of "/dashboard" for the same
//   reason — the Dashboard itself stays visible even with an expired
//   subscription (so the student can see the renewal banner), only the
//   actual test pages get the ExpiredScreen.

export default function ProtectedRoute({ children }) {
  const [status, setStatus]     = useState("loading");
  const [expired, setExpired]   = useState(false);
  const location = useLocation();

  useEffect(() => {
    const check = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { setStatus("denied"); return; }

      const email = session.user.email;
      const { data: sub } = await supabase
        .from("subscriptions")
        .select("active, expiry_date")
        .eq("email", email.toLowerCase().trim())
        .single();

      const isExpired = !sub || !sub.active || new Date(sub.expiry_date) < new Date();
      setExpired(isExpired);
      setStatus("ok");
    };
    check();
  }, []);

  if (status === "loading") {
    return (
      <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", background:"#f7f7f6", fontFamily:"system-ui,sans-serif" }}>
        <div style={{ color:"rgba(12,28,46,.35)", fontSize:13 }}>Loading…</div>
      </div>
    );
  }

  if (status === "denied") {
    return <Navigate to="/login" replace />;
  }

  const isDashboard = location.pathname === "/";
  if (isDashboard) {
    return children;
  }

  if (expired) {
    return <ExpiredScreen />;
  }

  return children;
}

function ExpiredScreen() {
  return (
    <div style={{ minHeight:"100vh", background:"#f7f7f6", fontFamily:"system-ui,sans-serif", display:"flex", alignItems:"center", justifyContent:"center", padding:"24px" }}>
      <div style={{ background:"#fff", borderRadius:16, padding:"48px 40px", maxWidth:480, width:"100%", boxShadow:"0 8px 40px rgba(12,28,46,.10)", textAlign:"center" }}>

        <div style={{ width:64, height:64, borderRadius:"50%", background:"rgba(192,57,43,.08)", border:"1px solid rgba(192,57,43,.15)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 24px" }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="1.8">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        </div>

        <p style={{ fontSize:11, fontWeight:600, color:"rgba(12,28,46,.35)", letterSpacing:".14em", textTransform:"uppercase", marginBottom:12 }}>ESY Academy</p>
        <h1 style={{ fontSize:22, fontWeight:400, color:"#0c1c2e", marginBottom:12, lineHeight:1.3 }}>Your subscription has expired</h1>
        <p style={{ fontSize:14, color:"rgba(12,28,46,.5)", lineHeight:1.7, marginBottom:32 }}>
          Your access to the MET Starters Software has ended. Renew your membership to continue practicing and preparing for your exam.
        </p>

        <div style={{ background:"#f7f7f6", borderRadius:10, padding:"20px 24px", marginBottom:28, textAlign:"left" }}>
          <p style={{ fontSize:11, fontWeight:600, color:"rgba(12,28,46,.35)", letterSpacing:".1em", textTransform:"uppercase", marginBottom:14 }}>Contact us to renew</p>

          <a href="https://wa.me/573193976182" target="_blank" rel="noreferrer"
            style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 16px", background:"#fff", border:"1px solid rgba(12,28,46,.09)", borderRadius:8, textDecoration:"none", marginBottom:10 }}>
            <div style={{ width:36, height:36, borderRadius:8, background:"rgba(37,211,102,.1)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#25d366">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </div>
            <div>
              <div style={{ fontSize:10.5, color:"rgba(12,28,46,.4)", letterSpacing:".06em", textTransform:"uppercase", marginBottom:2 }}>WhatsApp</div>
              <div style={{ fontSize:13.5, color:"#0c1c2e", fontWeight:500 }}>+57 319 397 6182</div>
            </div>
          </a>

          <a href="mailto:info@esyacademy.co"
            style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 16px", background:"#fff", border:"1px solid rgba(12,28,46,.09)", borderRadius:8, textDecoration:"none" }}>
            <div style={{ width:36, height:36, borderRadius:8, background:"rgba(12,28,46,.06)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0c1c2e" strokeWidth="1.8">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div>
              <div style={{ fontSize:10.5, color:"rgba(12,28,46,.4)", letterSpacing:".06em", textTransform:"uppercase", marginBottom:2 }}>Email</div>
              <div style={{ fontSize:13.5, color:"#0c1c2e", fontWeight:500 }}>info@esyacademy.co</div>
            </div>
          </a>
        </div>

        <a href="/"
          style={{ display:"block", fontSize:12.5, color:"rgba(12,28,46,.4)", textDecoration:"underline", cursor:"pointer" }}>
          ← Back to Dashboard
        </a>

      </div>
    </div>
  );
}
