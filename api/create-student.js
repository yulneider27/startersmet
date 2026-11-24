import { createClient } from '@supabase/supabase-js';
import { sessionFromCentralPass, isCentralSession, centralPassProblem } from '../lib/centralAuth.js';

// Sin PIN por defecto: si ADMIN_PIN no está en Vercel, solo se entra desde la Central.
const ADMIN_PIN = process.env.ADMIN_PIN || null;
const adminOk = (pin) => (!!ADMIN_PIN && pin === ADMIN_PIN) || isCentralSession(pin);

// Fixes vs. the original MET software version of this file:
// 1. `hotmart_ref` -> `payment_ref`. Starters' `subscriptions` table
//    (supabase_setup.sql) has a column called `payment_ref`, not
//    `hotmart_ref` — the original column name is specific to the other
//    software's Hotmart integration. Writing to a column that doesn't
//    exist would have failed the upsert outright.
// 2. The "create new student" action (the default branch, no `action`
//    field) never checked the admin PIN — meaning anyone who found this
//    URL could POST an email/name/plan and create real subscriptions and
//    Auth users with no password required. Added the same PIN check the
//    `list` and `update` actions already had.
// 3. Removed the `met_coach_enabled` toggle path — MET Starters doesn't
//    have the AI coach feature (Dashboard.jsx explicitly excludes it), so
//    Admin.jsx no longer sends that field.
export default async function handler(req, res) {
  if (req.method === 'GET') {
    return res.status(200).json({
      status: 'ok',
      supabaseUrl: process.env.SUPABASE_URL ? 'set' : 'missing',
      serviceKey:  process.env.SUPABASE_SERVICE_ROLE_KEY ? 'set' : 'missing',
      siteUrl:     process.env.SITE_URL ? 'set' : 'missing',
      resendKey:   process.env.RESEND_API_KEY ? 'set' : 'missing'
    });
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  try {
    const supabaseUrl = process.env.SUPABASE_URL;
    const serviceKey  = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!supabaseUrl || !serviceKey) {
      return res.status(500).json({ error: 'Missing Supabase environment variables' });
    }
    const supabase = createClient(supabaseUrl, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false }
    });

    const { action } = req.body || {};

    // Entrada desde la Central: cambia el pase de 60 s por una sesión de 12 h.
    if (action === 'central_login') {
      const session = sessionFromCentralPass(req.body.token);
      if (!session) {
        const why = centralPassProblem(req.body.token);
        return res.status(401).json({ error: why === 'pase_vencido' ? 'El enlace de la Central venció. Ábrelo otra vez desde la Central.' : `No se pudo entrar desde la Central (${why}).` });
      }
      return res.status(200).json({ session });
    }

    // ---------------------------------------------------------------
    // Admin panel: listar estudiantes.
    // ---------------------------------------------------------------
    if (action === 'list') {
      const { pin } = req.body;
      if (!adminOk(pin)) return res.status(401).json({ error: 'PIN incorrecto' });

      const { data, error } = await supabase
        .from('subscriptions')
        .select('*')
        .order('start_date', { ascending: false });

      if (error) return res.status(500).json({ error: error.message });
      return res.status(200).json({ students: data || [] });
    }

    // ---------------------------------------------------------------
    // Admin panel: activar/desactivar, editar días de acceso.
    // ---------------------------------------------------------------
    if (action === 'update') {
      const { pin, email: updateEmail, updates } = req.body;
      if (!adminOk(pin)) return res.status(401).json({ error: 'PIN incorrecto' });
      if (!updateEmail || !updates) return res.status(400).json({ error: 'Faltan email o updates' });

      const { error } = await supabase
        .from('subscriptions')
        .update(updates)
        .eq('email', updateEmail);

      if (error) return res.status(500).json({ error: error.message });
      return res.status(200).json({ success: true });
    }

    // ---------------------------------------------------------------
    // Flujo original: crear estudiante / reenviar acceso (con o sin extender).
    // Ahora requiere PIN igual que 'list' y 'update' (ver fix #2 arriba).
    // ---------------------------------------------------------------
    const { pin } = req.body;
    if (!adminOk(pin)) return res.status(401).json({ error: 'PIN incorrecto' });

    const resendKey = process.env.RESEND_API_KEY;
    const siteUrl    = process.env.SITE_URL || 'https://starters.met-exam.com';

    if (!resendKey) {
      return res.status(500).json({ error: 'Missing RESEND_API_KEY environment variable' });
    }

    const { email, fullName, plan, days } = req.body;
    if (!email) return res.status(400).json({ error: 'Email requerido' });

    const cleanEmail = email.toLowerCase().trim();
    const expiry = new Date();
    expiry.setDate(expiry.getDate() + (parseInt(days) || 30));

    // 1. Guardar suscripción
    const { error: subError } = await supabase
      .from('subscriptions')
      .upsert({
        email:       cleanEmail,
        full_name:   fullName || '',
        plan:        plan || 'Manual',
        expiry_date: expiry.toISOString(),
        active:      true,
        start_date:  new Date().toISOString(),
        payment_ref: 'MANUAL'
      }, { onConflict: 'email' });

    if (subError) return res.status(500).json({ error: 'Sub error: ' + subError.message });

    // 2. Crear usuario en Supabase Auth.
    // Intentamos crear el usuario y, si el único error es que ya existe,
    // lo ignoramos y seguimos adelante (necesario para "Reenviar acceso"
    // con extensión, que reusa este mismo flujo).
    const { error: createError } = await supabase.auth.admin.createUser({
      email: cleanEmail,
      email_confirm: true,
      user_metadata: { full_name: fullName || '' }
    });

    const alreadyExists = createError?.message?.toLowerCase().includes('already been registered');
    if (createError && !alreadyExists) {
      return res.status(500).json({ error: 'Create user error: ' + createError.message });
    }

    // 3. Generar link de acceso
    const { data: linkData, error: linkError } = await supabase.auth.admin.generateLink({
      type: 'recovery',
      email: cleanEmail,
      options: { redirectTo: siteUrl + '/reset-password' }
    });

    if (linkError) return res.status(500).json({ error: 'Link error: ' + linkError.message });

    const actionLink = linkData?.properties?.action_link;
    if (!actionLink) return res.status(500).json({ error: 'No action link generated' });

    // 4. Enviar email con Resend
    const firstName = fullName ? fullName.split(' ')[0] : '';
    const emailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${resendKey}`
      },
      body: JSON.stringify({
        from: 'ESY Academy <noreply@esyacademy.com>',
        to: cleanEmail,
        subject: 'Welcome to MET Starters – ESY Academy!',
        html: `
          <div style="font-family: system-ui, sans-serif; max-width: 520px; margin: 0 auto; padding: 40px 24px; background: #f7f7f6;">
            <div style="background: #fff; border-radius: 12px; padding: 40px; box-shadow: 0 4px 24px rgba(0,0,0,0.08);">
              <p style="font-size: 11px; font-weight: 600; color: #888; letter-spacing: 0.15em; text-transform: uppercase; margin: 0 0 28px;">ESY Academy</p>
              <h1 style="font-size: 24px; font-weight: 400; color: #0c1c2e; margin: 0 0 12px;">
                Hi${firstName ? ', ' + firstName : ''}! 👋
              </h1>
              <p style="font-size: 14px; color: #555; line-height: 1.6; margin: 0 0 28px;">
                Your access to <strong>MET Starters by ESY Academy</strong> is ready. Click the button below to create your password and start practicing.
              </p>
              <a href="${actionLink}"
                style="display: block; background: #0c1c2e; color: #e8c96b; padding: 16px 32px; border-radius: 8px; text-decoration: none; font-size: 15px; font-weight: 600; text-align: center; margin-bottom: 28px;">
                Create my password →
              </a>
              <div style="background: #fdf6e3; border: 1px solid rgba(232,201,107,0.4); border-radius: 8px; padding: 14px 18px; margin-bottom: 28px;">
                <p style="font-size: 13px; color: #856404; margin: 0; line-height: 1.6;">
                  📌 <strong>Important:</strong> This link is only for creating your account for the first time.
                  Once you have your password, always sign in at:<br/><br/>
                  <a href="${siteUrl}" style="color: #0c1c2e; font-weight: 700;">${siteUrl}</a>
                </p>
              </div>
              <p style="font-size: 12px; color: #aaa; margin: 0; line-height: 1.6;">
                If you weren't expecting this email, you can safely ignore it. The link expires in 24 hours.<br/>
                © 2026 ESY Academy · All rights reserved
              </p>
            </div>
          </div>
        `
      })
    });

    if (!emailRes.ok) {
      const emailError = await emailRes.json();
      return res.status(500).json({ error: 'Email error: ' + JSON.stringify(emailError) });
    }

    return res.status(200).json({ success: true, email: cleanEmail, resent: alreadyExists });
  } catch (err) {
    return res.status(500).json({ error: 'Catch: ' + err.message });
  }
}
