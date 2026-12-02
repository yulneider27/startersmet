import { useEffect, useState } from "react";

// Dar acceso, editar, activar/desactivar y reenviar ya se hacen desde la Central.
// Diciembre 2026: siguen funcionando con aviso. Desde el 1 de enero de 2027: apagado.
const CENTRAL_URL = "https://central.esyacademy.com";
const LEGACY_END = "2027-01-01";
const legacyRetired = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota" }).format(new Date()) >= LEGACY_END;
function legacyGuard() {
  if (legacyRetired()) {
    window.alert(`Esta función ya no está disponible aquí.\n\nHazlo desde la Central: ${CENTRAL_URL}`);
    return false;
  }
  return window.confirm(`Esto ahora se hace desde la Central (${CENTRAL_URL}).\n\nEsta función desaparece de aquí el 31 de diciembre.\n\n¿Quieres continuar de todas formas?`);
}
const LEGACY = { opacity: 0.5 };

// Adapted from the real MET software's admin.jsx. Fixes vs. the original:
// - Removed the "MET YUL COACH" toggle — that AI coach feature doesn't
//   exist in MET Starters (see Dashboard.jsx, which excludes it on purpose).
// - Removed the client-side PIN check (`if (pin === ADMIN_PIN)`). The PIN
//   used to be a literal string in this file, which means it shipped
//   readable in the browser's JS bundle — anyone could view-source and find
//   it. The real check now only ever happens on the server (api/create-
//   student.js): typing a PIN just tries to load the student list, and the
//   panel only unlocks if that call succeeds.
// - "Crear acceso manual" now sends the PIN too — the create action on the
//   backend requires it now (it didn't before, see create-student.js).

export default function Admin() {
  const [auth,     setAuth]     = useState(false);
  const [pin,      setPin]      = useState("");
  const [pinError, setPinError] = useState("");
  const [pinChecking, setPinChecking] = useState(false);
  const [students, setStudents] = useState([]);
  const [loading,  setLoading]  = useState(false);
  const [tab,      setTab]      = useState("active");
  const [msg,      setMsg]      = useState({ text:"", ok:true });
  const [search,   setSearch]   = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newName,  setNewName]  = useState("");
  const [newPlan,  setNewPlan]  = useState("1 mes");
  const [newDays,  setNewDays]  = useState(30);
  const [creating, setCreating] = useState(false);
  const [editing,  setEditing]  = useState(null);
  const [editDate, setEditDate] = useState("");
  const [saving,   setSaving]   = useState(false);
  const [resending, setResending] = useState(null);
  const [resendModal, setResendModal]   = useState(null);  // estudiante seleccionado
  const [resendExtend, setResendExtend] = useState(false); // checkbox "también extender"
  const [resendDays, setResendDays]     = useState(30);

  // Entrada desde la Central ESY: llega con #central=<pase>; se cambia por una
  // sesión de 12 h que reemplaza el PIN. La sesión se guarda solo en esta pestaña.
  useEffect(() => {
    const m = window.location.hash.match(/central=([^&]+)/);
    const saved = sessionStorage.getItem("central_session");
    if (m) history.replaceState(null, "", window.location.pathname);
    const enter = async (session) => {
      setPinChecking(true);
      try {
        const r = await fetch("/api/create-student", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pin: session, action: "list" }) });
        const d = await r.json();
        if (r.ok) { setPin(session); setAuth(true); setStudents(d.students || []); sessionStorage.setItem("central_session", session); }
        else sessionStorage.removeItem("central_session");
      } catch { /* queda el PIN */ }
      setPinChecking(false);
    };
    if (m) {
      fetch("/api/create-student", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "central_login", token: decodeURIComponent(m[1]) }) })
        .then((r) => r.json().then((d) => ({ ok: r.ok, d })))
        .then(({ ok, d }) => (ok ? enter(d.session) : setPinError(d.error || "No se pudo entrar desde la Central.")))
        .catch(() => setPinError("Error de conexión."));
    } else if (saved) enter(saved);
  }, []);

  const handlePin = async (e) => {
    e.preventDefault();
    setPinError("");
    setPinChecking(true);
    try {
      const res = await fetch("/api/create-student", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin, action: "list" })
      });
      const data = await res.json();
      if (!res.ok) {
        setPinError(data.error === "PIN incorrecto" ? "PIN incorrecto." : (data.error || "Error de conexión."));
      } else {
        setAuth(true);
        setStudents(data.students || []);
      }
    } catch (err) {
      setPinError("Error de conexión: " + err.message);
    }
    setPinChecking(false);
  };
  const loadStudents = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/create-student", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin, action: "list" })
      });
      const data = await res.json();
      setStudents(res.ok ? (data.students || []) : []);
      if (!res.ok) showMsg("❌ Error cargando estudiantes: " + (data.error || "Error desconocido"), false);
    } catch (err) {
      setStudents([]);
      showMsg("❌ Error de conexión: " + err.message, false);
    }
    setLoading(false);
  };
  const showMsg = (text, ok = true) => {
    setMsg({ text, ok });
    setTimeout(() => setMsg({ text:"", ok:true }), 4000);
  };
  const createStudent = async (e) => {
    e.preventDefault();
    if (!legacyGuard()) return;
    setCreating(true);
    try {
      const res = await fetch("/api/create-student", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin,
          email:    newEmail.toLowerCase().trim(),
          fullName: newName,
          plan:     newPlan,
          days:     newDays
        })
      });
      const data = await res.json();
      if (!res.ok) {
        showMsg("❌ Error: " + (data.error || "Error desconocido"), false);
      } else {
        showMsg("✅ Acceso creado. El estudiante recibirá un email para crear su contraseña.");
        setNewEmail(""); setNewName(""); setNewPlan("1 mes"); setNewDays(30);
        loadStudents();
        setTab("active");
      }
    } catch (err) {
      showMsg("❌ Error de conexión: " + err.message, false);
    }
    setCreating(false);
  };
  const toggleActive = async (student) => {
    if (!legacyGuard()) return;
    try {
      const res = await fetch("/api/create-student", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin,
          action: "update",
          email: student.email,
          updates: { active: !student.active }
        })
      });
      const data = await res.json();
      if (res.ok) {
        showMsg(student.active ? "⏸ Suscripción desactivada." : "✅ Suscripción activada.");
        loadStudents();
      } else {
        showMsg("❌ Error: " + (data.error || "Error desconocido"), false);
      }
    } catch (err) {
      showMsg("❌ Error de conexión: " + err.message, false);
    }
  };
  const editStudent = async () => {
    if (!editDate) { showMsg("❌ Selecciona una fecha.", false); return; }
    setSaving(true);
    try {
      const res = await fetch("/api/create-student", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin,
          action: "update",
          email: editing.email,
          updates: { expiry_date: new Date(editDate + "T23:59:59").toISOString() }
        })
      });
      const data = await res.json();
      if (res.ok) {
        showMsg("✅ Fecha de vencimiento actualizada.");
        loadStudents();
        setEditing(null);
      } else {
        showMsg("❌ Error: " + (data.error || "Error desconocido"), false);
      }
    } catch (err) {
      showMsg("❌ Error de conexión: " + err.message, false);
    }
    setSaving(false);
  };
  const openResendModal = (student) => {
    if (!legacyGuard()) return;
    setResendModal(student);
    setResendExtend(false);
    setResendDays(30);
  };
  const confirmResend = async () => {
    const student = resendModal;
    setResending(student.email);
    try {
      let res;
      if (resendExtend) {
        // Reenviar + extender: actualiza subscriptions Y reenvía el email
        res = await fetch("/api/create-student", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            pin,
            email:    student.email,
            fullName: student.full_name || "",
            plan:     student.plan || "Manual",
            days:     resendDays
          })
        });
      } else {
        // Solo reenviar: no toca subscriptions para nada
        res = await fetch("/api/resend-access", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email:    student.email,
            fullName: student.full_name || ""
          })
        });
      }
      const data = await res.json();
      if (!res.ok) {
        showMsg("❌ Error al reenviar: " + (data.error || "Error desconocido"), false);
      } else {
        showMsg(
          resendExtend
            ? "📧 Acceso reenviado y suscripción extendida para " + student.email
            : "📧 Email de acceso reenviado a " + student.email
        );
        if (resendExtend) loadStudents();
      }
    } catch (err) {
      showMsg("❌ Error de conexión: " + err.message, false);
    }
    setResending(null);
    setResendModal(null);
  };
  const fmtDate   = (d) => d ? new Date(d).toLocaleDateString("es-CO", { day:"2-digit", month:"short", year:"numeric" }) : "—";
  const isExpired = (d) => d && new Date(d) < new Date();
  const previewDate = () => {
    if (!editDate) return "—";
    return fmtDate(editDate + "T12:00:00");
  };
  const previewResendDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + resendDays);
    return fmtDate(d.toISOString());
  };
  // Filtro por tab + búsqueda
  const filtered = students
    .filter(s =>
      tab === "active"   ? s.active && !isExpired(s.expiry_date) :
      tab === "inactive" ? !s.active || isExpired(s.expiry_date) : true
    )
    .filter(s => {
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        (s.full_name || "").toLowerCase().includes(q) ||
        (s.email     || "").toLowerCase().includes(q)
      );
    });
  // Highlight del término buscado
  const highlight = (text) => {
    if (!search.trim() || !text) return text || "—";
    const idx = text.toLowerCase().indexOf(search.toLowerCase());
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <mark style={{ background:"#e8c96b", color:"#0c1c2e", borderRadius:2, padding:"0 1px" }}>
          {text.slice(idx, idx + search.length)}
        </mark>
        {text.slice(idx + search.length)}
      </>
    );
  };
  if (!auth) return (
    <div style={{ fontFamily:"system-ui,sans-serif", minHeight:"100vh", background:"#f7f7f6", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ background:"#fff", borderRadius:12, padding:"48px 40px", width:"100%", maxWidth:360, boxShadow:"0 4px 24px rgba(12,28,46,.08)", textAlign:"center" }}>
        <p style={{ fontSize:11, fontWeight:600, color:"rgba(12,28,46,.35)", letterSpacing:".14em", textTransform:"uppercase", marginBottom:24 }}>ESY Academy</p>
        <h1 style={{ fontSize:20, fontWeight:400, color:"#0c1c2e", marginBottom:8 }}>Panel de Administración</h1>
        <p style={{ fontSize:12.5, color:"rgba(12,28,46,.4)", marginBottom:32, fontWeight:300 }}>Ingresa el PIN para continuar.</p>
        <form onSubmit={handlePin}>
          <input type="password" placeholder="PIN de acceso" value={pin} onChange={e => setPin(e.target.value)} autoFocus
            style={{ width:"100%", padding:"11px 14px", background:"#f7f7f6", border:"1px solid rgba(12,28,46,.12)", borderRadius:7, fontFamily:"inherit", fontSize:16, color:"#0c1c2e", outline:"none", boxSizing:"border-box", textAlign:"center", letterSpacing:".2em", marginBottom:12 }} />
          {pinError && <p style={{ color:"#c0392b", fontSize:12.5, marginBottom:12 }}>{pinError}</p>}
          <button type="submit" disabled={pinChecking}
            style={{ width:"100%", padding:12, background:"#0c1c2e", color:"#fff", border:"none", borderRadius:7, fontFamily:"inherit", fontSize:14, fontWeight:500, cursor: pinChecking ? "not-allowed" : "pointer", opacity: pinChecking ? .7 : 1 }}>
            {pinChecking ? "Verificando..." : "Entrar"}
          </button>
        </form>
      </div>
    </div>
  );
  return (
    <div style={{ fontFamily:"system-ui,sans-serif", minHeight:"100vh", background:"#f7f7f6" }}>
      {/* Header */}
      <div style={{ background:"#0c1c2e", padding:"16px 32px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div>
          <span style={{ fontSize:11, fontWeight:600, color:"rgba(255,255,255,.35)", letterSpacing:".14em", textTransform:"uppercase" }}>ESY Academy</span>
          <h1 style={{ fontSize:17, fontWeight:600, color:"#fff", margin:0 }}>Panel de Administración</h1>
        </div>
        <div style={{ display:"flex", gap:12, alignItems:"center" }}>
          <span style={{ fontSize:12, color:"rgba(255,255,255,.4)" }}>{students.length} estudiantes</span>
          <button onClick={loadStudents}
            style={{ padding:"6px 14px", background:"rgba(255,255,255,.1)", color:"#fff", border:"1px solid rgba(255,255,255,.15)", borderRadius:6, fontFamily:"inherit", fontSize:12, cursor:"pointer" }}>
            Actualizar
          </button>
        </div>
      </div>
      {/* Toast */}
      {msg.text && (
        <div style={{ background: msg.ok ? "#0c1c2e" : "#c0392b", color:"#fff", padding:"12px 24px", fontSize:13, fontWeight:500, textAlign:"center" }}>
          {msg.text}
        </div>
      )}
      <div style={{ padding:"28px 32px", maxWidth:1100, margin:"0 auto" }}>
        <div style={{ background:"#fffaf0", border:"1px solid rgba(201,162,39,.4)", borderLeft:"4px solid #c9a227", borderRadius:8, padding:"12px 16px", marginBottom:20, fontSize:13, color:"#0c1c2e" }}>
          <b>{legacyRetired() ? "Dar acceso, editar, activar o desactivar y reenviar ya se hace solo desde la Central." : "Desde el 1 de enero, dar acceso, editar, activar o desactivar y reenviar se hace solo desde la Central."}</b>{" "}
          Aquí la lista queda para consultar. <a href={CENTRAL_URL} target="_blank" rel="noreferrer">Abrir la Central →</a>
        </div>
        {/* Tabs */}
        <div style={{ display:"flex", gap:0, borderBottom:"1.5px solid rgba(12,28,46,.1)", marginBottom:24 }}>
          {[["active","Activos"],["inactive","Inactivos / Vencidos"],["new","+ Nuevo Estudiante"]].map(([t,l]) => (
            <button key={t} onClick={() => { setTab(t); setSearch(""); }}
              style={{ padding:"9px 20px 12px", border:"none", background:"transparent", cursor:"pointer", fontFamily:"inherit", fontSize:13, fontWeight:500, color: tab===t ? "#0c1c2e" : "rgba(12,28,46,.35)", borderBottom: tab===t ? "1.5px solid #0c1c2e" : "1.5px solid transparent", marginBottom:-1.5, ...(t === "new" ? LEGACY : {}) }}>
              {l}{t !== "new" && <span style={{ fontSize:11, color:"rgba(12,28,46,.3)", marginLeft:4 }}>({students.filter(s => t==="active" ? s.active && !isExpired(s.expiry_date) : !s.active || isExpired(s.expiry_date)).length})</span>}
            </button>
          ))}
        </div>
        {/* Buscador — solo en tabs de listado */}
        {tab !== "new" && (
          <div style={{ position:"relative", marginBottom:20, maxWidth:360 }}>
            <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", fontSize:15, color:"rgba(12,28,46,.3)", pointerEvents:"none" }}>🔍</span>
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ width:"100%", padding:"9px 13px 9px 36px", background:"#fff", border:"1px solid rgba(12,28,46,.13)", borderRadius:8, fontFamily:"inherit", fontSize:13.5, color:"#0c1c2e", outline:"none", boxSizing:"border-box", boxShadow:"0 1px 3px rgba(12,28,46,.05)" }}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                style={{ position:"absolute", right:10, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", fontSize:15, color:"rgba(12,28,46,.3)", lineHeight:1 }}>
                ✕
              </button>
            )}
          </div>
        )}
        {/* Resultado de búsqueda */}
        {tab !== "new" && search.trim() && (
          <p style={{ fontSize:12.5, color:"rgba(12,28,46,.4)", marginBottom:14, marginTop:-8 }}>
            {filtered.length === 0
              ? `No results for "${search}"`
              : `${filtered.length} result${filtered.length !== 1 ? "s" : ""} for "${search}"`}
          </p>
        )}
        {/* Formulario nuevo estudiante */}
        {tab === "new" && (
          <div style={{ background:"#fff", borderRadius:10, padding:"28px", maxWidth:480, boxShadow:"0 1px 4px rgba(12,28,46,.06)" }}>
            <h2 style={{ fontSize:16, fontWeight:500, color:"#0c1c2e", marginBottom:20 }}>Crear acceso manual</h2>
            <form onSubmit={createStudent}>
              <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                <div>
                  <label style={{ display:"block", fontSize:10.5, fontWeight:500, color:"rgba(12,28,46,.38)", textTransform:"uppercase", letterSpacing:".1em", marginBottom:6 }}>Email del estudiante</label>
                  <input type="email" required value={newEmail} onChange={e => setNewEmail(e.target.value)} placeholder="estudiante@email.com"
                    style={{ width:"100%", padding:"10px 13px", background:"#f7f7f6", border:"1px solid rgba(12,28,46,.12)", borderRadius:7, fontFamily:"inherit", fontSize:14, color:"#0c1c2e", outline:"none", boxSizing:"border-box" }} />
                </div>
                <div>
                  <label style={{ display:"block", fontSize:10.5, fontWeight:500, color:"rgba(12,28,46,.38)", textTransform:"uppercase", letterSpacing:".1em", marginBottom:6 }}>Nombre completo</label>
                  <input type="text" value={newName} onChange={e => setNewName(e.target.value)} placeholder="Nombre del estudiante"
                    style={{ width:"100%", padding:"10px 13px", background:"#f7f7f6", border:"1px solid rgba(12,28,46,.12)", borderRadius:7, fontFamily:"inherit", fontSize:14, color:"#0c1c2e", outline:"none", boxSizing:"border-box" }} />
                </div>
                <div>
                  <label style={{ display:"block", fontSize:10.5, fontWeight:500, color:"rgba(12,28,46,.38)", textTransform:"uppercase", letterSpacing:".1em", marginBottom:6 }}>Plan</label>
                  <select value={newPlan} onChange={e => { setNewPlan(e.target.value); setNewDays(e.target.value.includes("2") ? 60 : 30); }}
                    style={{ width:"100%", padding:"10px 13px", background:"#f7f7f6", border:"1px solid rgba(12,28,46,.12)", borderRadius:7, fontFamily:"inherit", fontSize:14, color:"#0c1c2e", outline:"none" }}>
                    <option value="1 mes">1 mes (30 días)</option>
                    <option value="2 meses">2 meses (60 días)</option>
                    <option value="Manual">Personalizado</option>
                  </select>
                </div>
                {newPlan === "Manual" && (
                  <div>
                    <label style={{ display:"block", fontSize:10.5, fontWeight:500, color:"rgba(12,28,46,.38)", textTransform:"uppercase", letterSpacing:".1em", marginBottom:6 }}>Días de acceso</label>
                    <input type="number" min="1" max="365" value={newDays} onChange={e => setNewDays(Number(e.target.value))}
                      style={{ width:"100%", padding:"10px 13px", background:"#f7f7f6", border:"1px solid rgba(12,28,46,.12)", borderRadius:7, fontFamily:"inherit", fontSize:14, color:"#0c1c2e", outline:"none", boxSizing:"border-box" }} />
                  </div>
                )}
                <div style={{ background:"rgba(232,201,107,.12)", border:"1px solid rgba(232,201,107,.3)", borderRadius:7, padding:"10px 14px", fontSize:12, color:"#856404" }}>
                  📌 El estudiante recibirá un email automático para crear su contraseña y acceder al portal.
                </div>
                <button type="submit" disabled={creating}
                  style={{ padding:"11px 0", background:"#0c1c2e", color:"#fff", border:"none", borderRadius:7, fontFamily:"inherit", fontSize:14, fontWeight:500, cursor: creating?"not-allowed":"pointer", opacity: creating?0.7:1 }}>
                  {creating ? "Creando acceso..." : "Crear acceso y enviar email"}
                </button>
              </div>
            </form>
          </div>
        )}
        {/* Lista de estudiantes */}
        {tab !== "new" && (
          loading ? <p style={{ color:"rgba(12,28,46,.4)", fontSize:14 }}>Cargando...</p> :
          filtered.length === 0 ? (
            <p style={{ color:"rgba(12,28,46,.4)", fontSize:14 }}>
              {search.trim() ? `No results for "${search}".` : "No hay estudiantes en esta categoría."}
            </p>
          ) :
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {filtered.map(s => {
              const expired = isExpired(s.expiry_date);
              const statusLabel = !s.active ? "✕ Inactivo" : expired ? "⚠ Vencido" : "✓ Activo";
              const statusColor = !s.active ? "rgba(12,28,46,.4)" : expired ? "#c0392b" : "#1a7a52";
              return (
                <div key={s.email} style={{ background:"#fff", border:"1px solid rgba(12,28,46,.08)", borderRadius:10, padding:"16px 20px", display:"flex", alignItems:"center", gap:16, boxShadow:"0 1px 4px rgba(12,28,46,.04)" }}>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:14, fontWeight:500, color:"#0c1c2e", marginBottom:2 }}>{highlight(s.full_name)}</div>
                    <div style={{ fontSize:12.5, color:"rgba(12,28,46,.45)" }}>{highlight(s.email)}</div>
                  </div>
                  <div style={{ fontSize:12, color:"rgba(12,28,46,.4)", minWidth:80, textAlign:"center" }}>
                    <div style={{ fontWeight:500, color:"#0c1c2e", marginBottom:2 }}>{s.plan || "—"}</div>
                    <div>Inicio: {fmtDate(s.start_date)}</div>
                  </div>
                  <div style={{ fontSize:12, minWidth:100, textAlign:"center" }}>
                    <div style={{ fontWeight:500, color: statusColor, marginBottom:2 }}>
                      {statusLabel}
                    </div>
                    <div style={{ color:"rgba(12,28,46,.4)" }}>Vence: {fmtDate(s.expiry_date)}</div>
                  </div>
                  <div style={{ display:"flex", gap:8 }}>
                    <button
                      onClick={() => openResendModal(s)}
                      disabled={resending === s.email}
                      style={{ ...LEGACY, padding:"6px 14px", background:"rgba(26,122,82,.08)", border:"1px solid rgba(26,122,82,.2)", borderRadius:6, fontFamily:"inherit", fontSize:12, fontWeight:500, cursor: resending===s.email ? "not-allowed":"pointer", color:"#1a7a52", opacity: resending===s.email ? 0.6 : 1 }}>
                      {resending === s.email ? "Enviando..." : "📧 Reenviar"}
                    </button>
                    <button title="Ahora se hace desde la Central" onClick={() => {
                        if (!legacyGuard()) return;
                        setEditing(s);
                        const base = s.expiry_date ? new Date(s.expiry_date) : new Date();
                        setEditDate(base.toISOString().slice(0, 10));
                      }}
                      style={{ ...LEGACY, padding:"6px 14px", background:"#f7f7f6", border:"1px solid rgba(12,28,46,.12)", borderRadius:6, fontFamily:"inherit", fontSize:12, fontWeight:500, cursor:"pointer", color:"#0c1c2e" }}>
                      Editar
                    </button>
                    <button onClick={() => toggleActive(s)}
                      style={{ ...LEGACY, padding:"6px 14px", background: s.active ? "rgba(220,50,50,.08)" : "rgba(26,122,82,.08)", border:`1px solid ${s.active ? "rgba(220,50,50,.15)" : "rgba(26,122,82,.15)"}`, borderRadius:6, fontFamily:"inherit", fontSize:12, fontWeight:500, cursor:"pointer", color: s.active ? "#c0392b" : "#1a7a52" }}>
                      {s.active ? "Desactivar" : "Activar"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      {/* Modal editar */}
      {editing && (
        <div style={{ position:"fixed", inset:0, background:"rgba(12,28,46,.5)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:100 }}>
          <div style={{ background:"#fff", borderRadius:12, padding:"32px 28px", width:"100%", maxWidth:380, boxShadow:"0 20px 60px rgba(12,28,46,.2)" }}>
            <h3 style={{ fontSize:16, fontWeight:500, color:"#0c1c2e", marginBottom:6 }}>Editar suscripción</h3>
            <p style={{ fontSize:12.5, color:"rgba(12,28,46,.45)", marginBottom:20 }}>{editing.email}</p>
            <div style={{ background:"#f7f7f6", borderRadius:7, padding:"10px 14px", fontSize:12.5, color:"rgba(12,28,46,.5)", marginBottom:20 }}>
              Vence actualmente: <strong style={{ color:"#0c1c2e" }}>{fmtDate(editing.expiry_date)}</strong>
            </div>
            <label style={{ display:"block", fontSize:10.5, fontWeight:500, color:"rgba(12,28,46,.38)", textTransform:"uppercase", letterSpacing:".1em", marginBottom:8 }}>Extender desde hoy (opcional)</label>
            <div style={{ display:"flex", gap:8, marginBottom:14 }}>
              {[7, 15, 30, 60].map(d => (
                <button key={d} onClick={() => { const dt = new Date(); dt.setDate(dt.getDate() + d); setEditDate(dt.toISOString().slice(0, 10)); }}
                  style={{ flex:1, padding:"8px 0", background:"#f7f7f6", color:"#0c1c2e", border:"1px solid rgba(12,28,46,.12)", borderRadius:6, fontFamily:"inherit", fontSize:12, fontWeight:500, cursor:"pointer" }}>
                  +{d}d
                </button>
              ))}
            </div>
            <label style={{ display:"block", fontSize:10.5, fontWeight:500, color:"rgba(12,28,46,.38)", textTransform:"uppercase", letterSpacing:".1em", marginBottom:8 }}>O elige la fecha exacta (permite fechas pasadas)</label>
            <input type="date" value={editDate} onChange={e => setEditDate(e.target.value)}
              style={{ width:"100%", padding:"10px 13px", background:"#f7f7f6", border:"1px solid rgba(12,28,46,.12)", borderRadius:7, fontFamily:"inherit", fontSize:14, color:"#0c1c2e", outline:"none", boxSizing:"border-box", marginBottom:14 }} />
            <div style={{ background:"rgba(26,122,82,.07)", border:"1px solid rgba(26,122,82,.2)", borderRadius:7, padding:"9px 14px", fontSize:12.5, color:"#1a7a52", marginBottom:14, textAlign:"center" }}>
              Nueva fecha de vencimiento: <strong>{previewDate()}</strong>
            </div>
            <div style={{ background:"rgba(232,201,107,.12)", border:"1px solid rgba(232,201,107,.3)", borderRadius:7, padding:"10px 14px", fontSize:12, color:"#856404", marginBottom:20 }}>
              📌 Esto solo cambia la fecha de vencimiento. El estado Activo/Inactivo no se toca — usa el botón "Activar"/"Desactivar" en la lista para eso.
            </div>
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={() => setEditing(null)}
                style={{ flex:1, padding:11, background:"#f7f7f6", color:"#0c1c2e", border:"1px solid rgba(12,28,46,.12)", borderRadius:7, fontFamily:"inherit", fontSize:14, cursor:"pointer" }}>
                Cancelar
              </button>
              <button onClick={editStudent} disabled={saving}
                style={{ flex:1, padding:11, background:"#0c1c2e", color:"#fff", border:"none", borderRadius:7, fontFamily:"inherit", fontSize:14, fontWeight:500, cursor: saving?"not-allowed":"pointer", opacity: saving?0.7:1 }}>
                {saving ? "Guardando..." : "Confirmar"}
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Modal reenviar acceso */}
      {resendModal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(12,28,46,.5)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:100 }}>
          <div style={{ background:"#fff", borderRadius:12, padding:"32px 28px", width:"100%", maxWidth:400, boxShadow:"0 20px 60px rgba(12,28,46,.2)" }}>
            <h3 style={{ fontSize:16, fontWeight:500, color:"#0c1c2e", marginBottom:6 }}>Reenviar acceso</h3>
            <p style={{ fontSize:12.5, color:"rgba(12,28,46,.45)", marginBottom:20 }}>{resendModal.email}</p>
            <label style={{ display:"flex", alignItems:"center", gap:8, fontSize:13, color:"#0c1c2e", marginBottom:14, cursor:"pointer" }}>
              <input
                type="checkbox"
                checked={resendExtend}
                onChange={e => setResendExtend(e.target.checked)}
                style={{ width:16, height:16, cursor:"pointer" }}
              />
              También extender / editar días de acceso
            </label>
            {resendExtend && (
              <>
                <label style={{ display:"block", fontSize:10.5, fontWeight:500, color:"rgba(12,28,46,.38)", textTransform:"uppercase", letterSpacing:".1em", marginBottom:8 }}>Días desde hoy</label>
                <div style={{ display:"flex", gap:8, marginBottom:12 }}>
                  {[7, 15, 30, 60].map(d => (
                    <button key={d} onClick={() => setResendDays(d)}
                      style={{ flex:1, padding:"8px 0", background: resendDays===d ? "#0c1c2e" : "#f7f7f6", color: resendDays===d ? "#fff" : "#0c1c2e", border:`1px solid ${resendDays===d ? "#0c1c2e" : "rgba(12,28,46,.12)"}`, borderRadius:6, fontFamily:"inherit", fontSize:12, fontWeight:500, cursor:"pointer" }}>
                      {d}d
                    </button>
                  ))}
                </div>
                <input type="number" min="1" max="365" value={resendDays} onChange={e => setResendDays(Number(e.target.value))}
                  style={{ width:"100%", padding:"10px 13px", background:"#f7f7f6", border:"1px solid rgba(12,28,46,.12)", borderRadius:7, fontFamily:"inherit", fontSize:14, color:"#0c1c2e", outline:"none", boxSizing:"border-box", marginBottom:14 }} />
              </>
            )}
            <div style={{
              background: resendExtend ? "rgba(232,201,107,.12)" : "rgba(26,122,82,.07)",
              border: `1px solid ${resendExtend ? "rgba(232,201,107,.3)" : "rgba(26,122,82,.2)"}`,
              borderRadius:7, padding:"10px 14px", fontSize:12, color: resendExtend ? "#856404" : "#1a7a52", marginBottom:20, lineHeight:1.5
            }}>
              {resendExtend
                ? `📌 Esto también actualizará la suscripción: nueva fecha de vencimiento ${previewResendDate()}.`
                : "📌 Esto solo reenviará el email con el link de acceso. La fecha de vencimiento actual no cambia."}
            </div>
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={() => setResendModal(null)}
                style={{ flex:1, padding:11, background:"#f7f7f6", color:"#0c1c2e", border:"1px solid rgba(12,28,46,.12)", borderRadius:7, fontFamily:"inherit", fontSize:14, cursor:"pointer" }}>
                Cancelar
              </button>
              <button onClick={confirmResend} disabled={resending === resendModal.email}
                style={{ flex:1, padding:11, background:"#0c1c2e", color:"#fff", border:"none", borderRadius:7, fontFamily:"inherit", fontSize:14, fontWeight:500, cursor: resending===resendModal.email ? "not-allowed":"pointer", opacity: resending===resendModal.email ? 0.7 : 1 }}>
                {resending === resendModal.email ? "Enviando..." : "Confirmar"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
