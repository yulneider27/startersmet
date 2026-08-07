import { createClient } from '@supabase/supabase-js';

// Este endpoint es SOLO para reenviar el link de acceso (link perdido o
// contraseña olvidada). A diferencia de create-student.js, NO toca la tabla
// `subscriptions` — no cambia expiry_date, no cambia start_date, no cambia
// plan ni active. Esto asegura que "reenviar acceso" nunca le regale días
// extra a un estudiante ni reinicie su período de suscripción.
//
// Fix vs. the original MET software version: this used to create a Supabase
// Auth user for ANY email submitted here — including a "Forgot password"
// click on the public Login page — with no check that the email even
// belonged to a real student. That meant anyone could mass-create accounts
// just by submitting random emails. Added a check that a `subscriptions`
// row must already exist (active or not — a lapsed student can still
// recover their password) before creating anything.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const supabaseUrl = process.env.SUPABASE_URL;
    const serviceKey  = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const resendKey   = process.env.RESEND_API_KEY;
    const siteUrl     = process.env.SITE_URL || 'https://starters.met-exam.com';

    if (!supabaseUrl || !serviceKey) {
      return res.status(500).json({ error: 'Missing Supabase environment variables' });
    }
    if (!resendKey) {
      return res.status(500).json({ error: 'Missing RESEND_API_KEY environment variable' });
    }

    const supabase = createClient(supabaseUrl, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false }
    });

    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Email requerido' });

    const cleanEmail = email.toLowerCase().trim();

    // Guard: solo reenviamos acceso a emails que ya son estudiantes.
    const { data: sub } = await supabase
      .from('subscriptions')
      .select('full_name')
      .eq('email', cleanEmail)
      .single();

    if (!sub) {
      // Respuesta genérica (no revelamos si el email existe o no).
      return res.status(200).json({ success: true, email: cleanEmail });
    }

    const fullName = sub.full_name || '';

    // Aseguramos que el usuario exista en Supabase Auth (por si nunca llegó
    // a crear su contraseña). Si ya existe, Supabase devuelve un error que
    // simplemente ignoramos — no es un problema real.
    const { error: createError } = await supabase.auth.admin.createUser({
      email: cleanEmail,
      email_confirm: true,
      user_metadata: { full_name: fullName }
    });

    const alreadyExists = createError?.message?.toLowerCase().includes('already been registered');

    if (createError && !alreadyExists) {
      return res.status(500).json({ error: 'Create user error: ' + createError.message });
    }

    // Generar link de acceso (sirve tanto para primera vez como para reset)
    const { data: linkData, error: linkError } = await supabase.auth.admin.generateLink({
      type: 'recovery',
      email: cleanEmail,
      options: { redirectTo: siteUrl + '/reset-password' }
    });

    if (linkError) return res.status(500).json({ error: 'Link error: ' + linkError.message });

    const actionLink = linkData?.properties?.action_link;
    if (!actionLink) return res.status(500).json({ error: 'No action link generated' });

    // Enviar email con Resend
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
        subject: 'Your MET Starters access link – ESY Academy',
        html: `
          <div style="font-family: system-ui, sans-serif; max-width: 520px; margin: 0 auto; padding: 40px 24px; background: #f7f7f6;">
            <div style="background: #fff; border-radius: 12px; padding: 40px; box-shadow: 0 4px 24px rgba(0,0,0,0.08);">

              <p style="font-size: 11px; font-weight: 600; color: #888; letter-spacing: 0.15em; text-transform: uppercase; margin: 0 0 28px;">ESY Academy</p>

              <h1 style="font-size: 24px; font-weight: 400; color: #0c1c2e; margin: 0 0 12px;">
                Hi${firstName ? ', ' + firstName : ''}! 👋
              </h1>
              <p style="font-size: 14px; color: #555; line-height: 1.6; margin: 0 0 28px;">
                Here is your new access link to sign in or reset your password for <strong>MET Starters by ESY Academy</strong>. Your subscription and remaining days are not affected by this email.
              </p>

              <a href="${actionLink}"
                style="display: block; background: #0c1c2e; color: #e8c96b; padding: 16px 32px; border-radius: 8px; text-decoration: none; font-size: 15px; font-weight: 600; text-align: center; margin-bottom: 28px;">
                Access my account →
              </a>

              <div style="background: #fdf6e3; border: 1px solid rgba(232,201,107,0.4); border-radius: 8px; padding: 14px 18px; margin-bottom: 28px;">
                <p style="font-size: 13px; color: #856404; margin: 0; line-height: 1.6;">
                  📌 Once you're signed in, always access the platform at:<br/><br/>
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

    return res.status(200).json({ success: true, email: cleanEmail });

  } catch (err) {
    return res.status(500).json({ error: 'Catch: ' + err.message });
  }
}
