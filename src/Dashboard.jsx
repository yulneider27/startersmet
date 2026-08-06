import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "./supabaseClient";

/* Adapted from the MET software dashboard for MET Starters.
   Removed: MET YUL COACH (not in Starters scope — master doc has no mention of it).
   Removed: Listening (still an open decision in the master doc §5/§11).
   "My Progress" stays locked until myprogress.jsx + useTestProgress exist. */

const NEW_CONTENT_FLAGS = {
  // Turn on when a module gets a content rotation students should notice.
};

const MODULE_ROUTES = {
  speaking: "/speaking",
  writing: "/writing",
  reading: "/reading",
  grammar: "/grammar",
};

// "soon" = visible but locked (no route built yet, e.g. My Progress).
const MODULE_STATUS = {
  dashboard: "live",
  progress: "soon",
  speaking: "live",
  writing: "live",
  reading: "live",
  grammar: "live",
};

const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg> },
  { key: "progress", label: "My Progress", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 3v18h18" /><path d="M7 15l4-5 3 3 5-7" /></svg> },
  { key: "speaking", label: "Speaking Practice", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" y1="19" x2="12" y2="23" /><line x1="8" y1="23" x2="16" y2="23" /></svg> },
  { key: "writing", label: "Writing Practice", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" /></svg> },
  { key: "reading", label: "Reading Practice", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg> },
  { key: "grammar", label: "Grammar Practice", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg> },
];

const SKILLS = [
  { key: "speaking", label: "Speaking", color: "#b46414", bg: "rgba(180,100,20,.07)", desc: "Oral response tasks, guided prompts, and fluency-building exercises." },
  { key: "writing", label: "Writing", color: "#782878", bg: "rgba(120,40,120,.07)", desc: "Guided compositions and written response practice for the Starters level." },
  { key: "reading", label: "Reading", color: "#0c1c2e", bg: "rgba(12,28,46,.06)", desc: "Comprehension passages and vocabulary in context for the Starters level." },
  { key: "grammar", label: "Grammar", color: "#1a7a52", bg: "rgba(26,122,82,.07)", desc: "Sentence structure and language use in context for the Starters level." },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [active, setActive] = useState("dashboard");
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [daysLeft, setDaysLeft] = useState(null);
  const [subActive, setSubActive] = useState(null);
  const [isExpired, setIsExpired] = useState(false);
  const [sessionCount, setSessionCount] = useState(null);

  const today = new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

  useEffect(() => {
    const load = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) return;

      const email = session.user.email;
      const meta = session.user.user_metadata;
      setUserEmail(email);
      const name = meta?.full_name || meta?.name || email.split("@")[0];
      setUserName(name);

      const { data: sub } = await supabase
        .from("subscriptions")
        .select("active, expiry_date")
        .eq("email", email.toLowerCase().trim())
        .single();

      if (sub) {
        setSubActive(sub.active);
        const diff = Math.ceil((new Date(sub.expiry_date) - new Date()) / (1000 * 60 * 60 * 24));
        const days = diff > 0 ? diff : 0;
        setDaysLeft(days);
        setIsExpired(!sub.active || diff <= 0);
      }

      const { count } = await supabase
        .from("test_results")
        .select("id", { count: "exact", head: true })
        .eq("email", email.toLowerCase().trim());
      if (typeof count === "number") setSessionCount(count);
    };
    load();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  const goTo = (key) => {
    if (MODULE_STATUS[key] === "soon") return;
    setActive(key);
    if (key === "dashboard") {
      navigate("/");
    } else {
      navigate(MODULE_ROUTES[key] || "/" + key);
    }
  };

  const firstName = userName ? userName.split(" ")[0] : "";
  const initials = userName ? userName.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2) : "S";
  const daysColor = daysLeft === null ? "#1a7a52" : daysLeft <= 7 ? "#c0392b" : daysLeft <= 15 ? "#b46414" : "#1a7a52";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Inter', sans-serif; background: #f7f7f6; }
        .db-root { display: flex; min-height: 100vh; font-family: 'Inter', sans-serif; }
        .sidebar { width: 224px; min-height: 100vh; background: #0c1c2e; display: flex; flex-direction: column; flex-shrink: 0; }
        .sb-top { padding: 28px 24px 20px; }
        .sb-logo { font-size: 11px; font-weight: 600; color: rgba(255,255,255,.55); letter-spacing: .18em; text-transform: uppercase; }
        .sb-logo-sub { font-size: 10px; font-weight: 500; color: rgba(232,201,107,.7); letter-spacing: .12em; text-transform: uppercase; margin-top: 3px; }
        .sb-rule { height: 1px; background: rgba(255,255,255,.08); margin: 0 24px 20px; }
        .sb-label { font-size: 10px; font-weight: 600; color: rgba(255,255,255,.3); letter-spacing: .14em; text-transform: uppercase; padding: 0 20px; margin-bottom: 8px; }
        .sb-nav { padding: 0 12px; flex: 1; }
        .nav-item { display: flex; align-items: center; gap: 10px; padding: 9px 12px; border-radius: 6px; cursor: pointer; transition: background .15s; margin-bottom: 2px; }
        .nav-item:hover { background: rgba(255,255,255,.07); }
        .nav-item.active { background: rgba(255,255,255,.12); }
        .nav-item.soon { cursor: not-allowed; opacity: .55; }
        .nav-item.soon:hover { background: transparent; }
        .nav-icon { width: 16px; height: 16px; flex-shrink: 0; color: rgba(255,255,255,.45); }
        .nav-item.active .nav-icon { color: #e8c96b; }
        .nav-item:hover .nav-icon { color: rgba(255,255,255,.8); }
        .nav-text { font-size: 13px; font-weight: 400; color: rgba(255,255,255,.5); }
        .nav-item.active .nav-text { color: #ffffff; font-weight: 500; }
        .nav-item:hover .nav-text { color: rgba(255,255,255,.85); }
        .nav-dot { width: 6px; height: 6px; border-radius: 50%; background: #e8c96b; margin-left: auto; flex-shrink: 0; box-shadow: 0 0 0 2px rgba(232,201,107,.25); }
        .nav-soon-tag { margin-left: auto; font-size: 9px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: rgba(255,255,255,.35); }
        .sb-bottom { padding: 14px 12px 20px; border-top: 1px solid rgba(255,255,255,.07); margin-top: auto; }
        .sb-user { display: flex; align-items: center; gap: 10px; padding: 8px 12px; border-radius: 6px; margin-bottom: 6px; }
        .sb-avatar { width: 30px; height: 30px; border-radius: 50%; background: rgba(232,201,107,.2); display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 600; color: #e8c96b; flex-shrink: 0; border: 1px solid rgba(232,201,107,.3); }
        .sb-name { font-size: 13px; color: #ffffff; font-weight: 500; }
        .sb-email { font-size: 11px; color: rgba(255,255,255,.35); margin-top: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 130px; }
        .logout-btn { display: flex; align-items: center; gap: 8px; width: 100%; padding: 8px 12px; background: rgba(231,76,60,.1); border: 1px solid rgba(231,76,60,.2); border-radius: 6px; cursor: pointer; font-family: inherit; font-size: 12.5px; font-weight: 500; color: #ff6b6b; transition: background .15s; }
        .logout-btn:hover { background: rgba(231,76,60,.18); }
        .main { flex: 1; padding: 40px 44px; overflow-y: auto; background: #f7f7f6; }
        .topbar { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 36px; }
        .greeting-label { font-size: 11px; font-weight: 500; color: rgba(12,28,46,.4); letter-spacing: .1em; text-transform: uppercase; margin-bottom: 6px; }
        .greeting-name { font-family: 'DM Serif Display', serif; font-size: 28px; color: #0c1c2e; font-weight: 400; letter-spacing: -.01em; }
        .topbar-right { display: flex; align-items: center; gap: 10px; }
        .date-chip { font-size: 11.5px; color: rgba(12,28,46,.45); background: #fff; border: 1px solid rgba(12,28,46,.09); border-radius: 6px; padding: 6px 12px; font-weight: 400; }
        .summary-row { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; margin-bottom: 36px; }
        .sum-card { background: #fff; border: 1px solid rgba(12,28,46,.08); border-radius: 10px; padding: 22px 24px; position: relative; overflow: hidden; }
        .sum-card::after { content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 3px; }
        .sum-card.c2::after { background: #1a7a52; }
        .sum-card.c3::after { background: #2563b0; }
        .sum-label { font-size: 10.5px; font-weight: 600; color: rgba(12,28,46,.4); letter-spacing: .09em; text-transform: uppercase; margin-bottom: 12px; }
        .sum-value { font-family: 'DM Serif Display', serif; font-size: 36px; color: #0c1c2e; line-height: 1; margin-bottom: 6px; }
        .sum-sub { font-size: 12.5px; color: rgba(12,28,46,.4); font-weight: 400; }
        .section-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; }
        .section-title { font-size: 12px; font-weight: 600; color: rgba(12,28,46,.4); letter-spacing: .1em; text-transform: uppercase; }
        .section-meta { font-size: 12px; color: rgba(12,28,46,.28); }
        .practice-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; margin-bottom: 14px; }
        .pcard { background: #fff; border: 1px solid rgba(12,28,46,.08); border-radius: 10px; padding: 24px; display: flex; flex-direction: column; position: relative; transition: border-color .18s, box-shadow .18s; }
        .pcard:hover { border-color: rgba(12,28,46,.16); box-shadow: 0 4px 16px rgba(12,28,46,.06); }
        .pcard-icon { width: 38px; height: 38px; border-radius: 8px; display: flex; align-items: center; justify-content: center; margin-bottom: 16px; }
        .pcard-icon svg { width: 17px; height: 17px; }
        .pcard-title { font-family: 'DM Serif Display', serif; font-size: 18px; color: #0c1c2e; margin-bottom: 7px; font-weight: 400; letter-spacing: -.01em; }
        .pcard-desc { font-size: 12.5px; color: rgba(12,28,46,.45); font-weight: 400; line-height: 1.6; margin-bottom: 20px; flex: 1; }
        .pcard-footer { display: flex; align-items: center; justify-content: flex-end; margin-top: auto; }
        .start-btn { padding: 8px 16px; background: #0c1c2e; color: #fff; border: none; border-radius: 6px; font-family: 'Inter', sans-serif; font-size: 12.5px; font-weight: 500; cursor: pointer; letter-spacing: .03em; transition: opacity .15s; }
        .start-btn:hover { opacity: .78; }
        .start-btn.disabled { background: rgba(12,28,46,.2); cursor: not-allowed; opacity: .5; }
        .new-badge-wrap { position: absolute; top: 12px; right: 12px; padding: 2px; border-radius: 20px; overflow: hidden; z-index: 2; }
        .new-badge-wrap::before { content: ''; position: absolute; top: 50%; left: 50%; width: 220%; height: 220%; background: conic-gradient(from 0deg, transparent 0%, rgba(255,255,255,.95) 6%, transparent 16%, transparent 100%); animation: spin-badge 2s linear infinite; }
        @keyframes spin-badge { from { transform: translate(-50%,-50%) rotate(0deg); } to { transform: translate(-50%,-50%) rotate(360deg); } }
        .new-badge { position: relative; z-index: 1; display: block; background: #e8c96b; color: #0c1c2e; font-size: 9.5px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; padding: 4px 9px; border-radius: 20px; white-space: nowrap; }
        .contact-row { background: #0c1c2e; border-radius: 10px; padding: 28px 32px; display: flex; align-items: center; justify-content: space-between; gap: 32px; flex-wrap: wrap; }
        .contact-row-left { flex: 1; min-width: 240px; }
        .contact-label { font-size: 10.5px; font-weight: 600; color: rgba(255,255,255,.35); letter-spacing: .1em; text-transform: uppercase; margin-bottom: 10px; }
        .contact-headline { font-family: 'DM Serif Display', serif; font-size: 19px; color: #fff; font-weight: 400; line-height: 1.3; margin-bottom: 6px; }
        .contact-sub { font-size: 12.5px; color: rgba(255,255,255,.45); font-weight: 300; line-height: 1.6; }
        .contact-items { display: flex; gap: 24px; flex-wrap: wrap; }
        .contact-item { display: flex; align-items: center; gap: 12px; }
        .contact-icon { width: 32px; height: 32px; border-radius: 8px; background: rgba(255,255,255,.08); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .contact-icon svg { width: 15px; height: 15px; }
        .contact-info-label { font-size: 10px; color: rgba(255,255,255,.3); letter-spacing: .06em; text-transform: uppercase; margin-bottom: 2px; }
        .contact-info-value { font-size: 13.5px; color: rgba(255,255,255,.85); font-weight: 400; }
        .contact-link { color: rgba(255,255,255,.85); text-decoration: none; }
        .contact-link:hover { color: #e8c96b; }
        @media (max-width: 900px) {
          .practice-grid { grid-template-columns: 1fr; }
          .summary-row { grid-template-columns: 1fr; }
        }
      `}</style>
      <div className="db-root">
        <aside className="sidebar">
          <div className="sb-top">
            <div className="sb-logo">ESY Academy</div>
            <div className="sb-logo-sub">MET Starters</div>
          </div>
          <div className="sb-rule" />
          <div className="sb-label">Main Menu</div>
          <nav className="sb-nav">
            {NAV_ITEMS.map((item) => {
              const soon = MODULE_STATUS[item.key] === "soon";
              return (
                <div
                  key={item.key}
                  className={`nav-item${active === item.key ? " active" : ""}${soon ? " soon" : ""}`}
                  onClick={() => goTo(item.key)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-text">{item.label}</span>
                  {soon ? (
                    <span className="nav-soon-tag">Soon</span>
                  ) : (
                    NEW_CONTENT_FLAGS[item.key] && <span className="nav-dot" title="New content available" />
                  )}
                </div>
              );
            })}
          </nav>
          <div className="sb-bottom">
            <div className="sb-user">
              <div className="sb-avatar">{initials}</div>
              <div>
                <div className="sb-name">{firstName || "Student"}</div>
                <div className="sb-email">{userEmail}</div>
              </div>
            </div>
            <button className="logout-btn" onClick={handleLogout}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              Log Out
            </button>
          </div>
        </aside>
        <main className="main">
          {isExpired && (
            <div style={{ background: "#c0392b", borderRadius: 10, padding: "16px 24px", marginBottom: 28, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" style={{ flexShrink: 0 }}>
                  <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: "#fff", marginBottom: 2 }}>Your subscription has expired</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,.75)" }}>Renew your membership to access all practice modules.</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
                <a
                  href="https://wa.me/573193976182"
                  target="_blank"
                  rel="noreferrer"
                  style={{ padding: "8px 16px", background: "#fff", color: "#c0392b", borderRadius: 6, fontSize: 12.5, fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap" }}
                >
                  WhatsApp
                </a>
                <a
                  href="mailto:info@esyacademy.co"
                  style={{ padding: "8px 16px", background: "rgba(255,255,255,.15)", color: "#fff", borderRadius: 6, fontSize: 12.5, fontWeight: 500, textDecoration: "none", border: "1px solid rgba(255,255,255,.3)", whiteSpace: "nowrap" }}
                >
                  Email us
                </a>
              </div>
            </div>
          )}
          <div className="topbar">
            <div>
              <div className="greeting-label">Student Portal</div>
              <div className="greeting-name">Welcome back, {firstName || "Student"}.</div>
            </div>
            <div className="topbar-right">
              <span className="date-chip">{today}</span>
            </div>
          </div>
          <div className="summary-row">
            <div className="sum-card c2">
              <div className="sum-label">Subscription Status</div>
              <div className="sum-value" style={{ color: daysColor }}>
                {daysLeft === null ? "—" : daysLeft === 0 ? "Expired" : `${daysLeft}`}
              </div>
              <div className="sum-sub">
                {daysLeft === null
                  ? "Log in to see your subscription"
                  : daysLeft === 0
                  ? "Your subscription has expired"
                  : daysLeft === 1
                  ? "1 day remaining — renew soon!"
                  : `days remaining · ${subActive ? "Active" : "Inactive"}`}
              </div>
            </div>
            <div className="sum-card c3">
              <div className="sum-label">Total Practice Sessions</div>
              <div className="sum-value">{sessionCount === null ? "—" : sessionCount}</div>
              <div className="sum-sub">Across all skills</div>
            </div>
          </div>
          <div className="section-head">
            <span className="section-title">Practice Modules</span>
            <span className="section-meta">{SKILLS.length} skills · MET Starters aligned</span>
          </div>
          <div className="practice-grid">
            {SKILLS.map((s) => (
              <div key={s.key} className="pcard" style={{ opacity: isExpired ? 0.6 : 1 }}>
                {NEW_CONTENT_FLAGS[s.key] && (
                  <span className="new-badge-wrap">
                    <span className="new-badge">New exercises</span>
                  </span>
                )}
                <div className="pcard-icon" style={{ background: s.bg }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke={s.color} strokeWidth="1.8">
                    {s.key === "speaking" && (
                      <>
                        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                        <line x1="12" y1="19" x2="12" y2="23" />
                        <line x1="8" y1="23" x2="16" y2="23" />
                      </>
                    )}
                    {s.key === "writing" && <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />}
                    {s.key === "reading" && (
                      <>
                        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                      </>
                    )}
                    {s.key === "grammar" && (
                      <>
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </>
                    )}
                  </svg>
                </div>
                <div className="pcard-title">{s.label}</div>
                <div className="pcard-desc">{s.desc}</div>
                <div className="pcard-footer">
                  <button
                    className={`start-btn${isExpired ? " disabled" : ""}`}
                    onClick={() => !isExpired && goTo(s.key)}
                    disabled={isExpired}
                  >
                    {isExpired ? "🔒 Subscription Required" : "Start Practice"}
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="contact-row">
            <div className="contact-row-left">
              <div className="contact-label">Support & Contact</div>
              <div className="contact-headline">Need help with your preparation?</div>
              <div className="contact-sub">Our team is ready to assist you. Reach out anytime through WhatsApp or email.</div>
            </div>
            <div className="contact-items">
              <div className="contact-item">
                <div className="contact-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth="1.8">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <div>
                  <div className="contact-info-label">WhatsApp</div>
                  <a href="https://wa.me/573193976182" target="_blank" rel="noreferrer" className="contact-link contact-info-value">
                    +57 319 397 6182
                  </a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth="1.8">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <div className="contact-info-label">Email</div>
                  <a href="mailto:info@esyacademy.co" className="contact-link contact-info-value">
                    info@esyacademy.co
                  </a>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
