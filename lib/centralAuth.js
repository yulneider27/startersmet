// Entrada desde la Central ESY sin PIN.
// La Central firma un pase de 60 s con CENTRAL_SSO_SECRET. Aquí se cambia por
// una sesión de 12 horas (también firmada) que el panel manda en vez del PIN.
// Sin CENTRAL_SSO_SECRET en Vercel, esta entrada queda apagada.
import crypto from 'node:crypto';

const ROLES = ['ceo', 'cfo', 'asistente', 'editora'];
const secret = () => process.env.CENTRAL_SSO_SECRET || '';

function sign(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  return `${body}.${crypto.createHmac('sha256', secret()).update(body).digest('base64url')}`;
}

function verify(token) {
  if (!secret() || !token) return null;
  const [body, sig] = String(token).split('.');
  if (!body || !sig) return null;
  const expected = crypto.createHmac('sha256', secret()).update(body).digest('base64url');
  const a = Buffer.from(sig), e = Buffer.from(expected);
  if (a.length !== e.length || !crypto.timingSafeEqual(a, e)) return null;
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    return p && typeof p.exp === 'number' && p.exp >= Math.floor(Date.now() / 1000) ? p : null;
  } catch { return null; }
}

export function sessionFromCentralPass(token) {
  const p = verify(token);
  if (!p || p.aud !== 'starters-software' || !ROLES.includes(p.role)) return null;
  return sign({ aud: 'starters-admin-session', email: p.email, role: p.role, exp: Math.floor(Date.now() / 1000) + 12 * 3600 });
}

export function isCentralSession(token) {
  const p = verify(token);
  return !!p && p.aud === 'starters-admin-session';
}

// Por qué no se aceptó un pase (para el mensaje en pantalla).
export function centralPassProblem(token) {
  if (!secret()) return 'falta_clave_en_este_admin';
  const [body, sig] = String(token || '').split('.');
  if (!body || !sig) return 'pase_incompleto';
  const expected = crypto.createHmac('sha256', secret()).update(body).digest('base64url');
  if (sig !== expected) return 'clave_distinta';
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (p.aud !== 'starters-software') return 'pase_de_otro_admin';
    if (p.exp < Math.floor(Date.now() / 1000)) return 'pase_vencido';
  } catch { return 'pase_danado'; }
  return 'rol_no_permitido';
}
