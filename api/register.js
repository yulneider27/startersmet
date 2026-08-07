import { createClient } from '@supabase/supabase-js';

// Self-service activation, called from src/Register.jsx.
//
// Fixed vs. the original MET software version of this file:
// 1. The subscription check used to run with the ANON key. Starters' RLS
//    policy on `subscriptions` only allows a row to be read by a signed-in
//    user reading their OWN row (auth.jwt() ->> 'email'). A student hitting
//    this page has no session yet, so that anon-key query would always come
//    back empty and the endpoint would always 404 "no subscription found" —
//    even for real subscribers. Switched the check to the service-role
//    client (same one already used for every write below), which bypasses
//    RLS the same way the rest of the admin backend does.
// 2. The original never actually emailed the link — it called
//    generateLink() and returned success without sending anything. Added
//    the same Resend call used by create-student.js / resend-access.js so
//    the student actually receives the email.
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

    const supabaseAdmin = createClient(supabaseUrl, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false }
    });

    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Email is required' });

    const cleanEmail = email.toLowerCase().trim();

    // 1. Verificar suscripción (service role — bypasses RLS)
    const { data: sub, error: subError } = await supabaseAdmin
      .from('subscriptions')
      .select('active, expiry_date, full_name')
      .eq('email', cleanEmail)
      .single();

    if (subError || !sub) {
      return res.status(404).json({
        error: 'No active subscription found for this email. Please make sure you are using the same email you used to purchase, or contact us.'
      });
    }
    if (!sub.active) {
      return res.status(403).json({
        error: 'Your subscription is inactive. Please contact ESY Academy for more information.'
      });
    }
    const now = new Date();
    const expiry = new Date(sub.expiry_date);
    if (expiry < now) {
      return res.status(403).json({
        error: `Your subscription expired on ${expiry.toLocaleDateString('en-US')}. Please renew your plan to continue.`
      });
    }

    // 2. Crear usuario en Auth (si ya existe, lo ignoramos y seguimos)
    const { error: authError } = await supabaseAdmin.auth.admin.createUser({
      email:         cleanEmail,
      email_confirm: true,
      user_metadata: { full_name: sub.full_name || '' }
    });
    const alreadyExists = authError?.message?.toLowerCase().includes('already been registered');
    if (authError && !alreadyExists) {
      return res.status(500).json({ error: 'Create user error: ' + authError.message });
    }

    // 3. Generar link de acceso
    const { data: linkData, error: linkError } = await supabaseAdmin.auth.admin.generateLink({
      type:  'recovery',
      email: cleanEmail,
      options: { redirectTo: siteUrl + '/reset-password' }
    });

    if (linkError) {
      return res.status(500).json({ error: 'Error generating link: ' + linkError.message });
    }

    const actionLink = linkData?.properties?.action_link;
    if (!actionLink) return res.status(500).json({ error: 'No action link generated' });

    // 4. Enviar email con Resend
    const firstName = sub.full_name ? sub.full_name.split(' ')[0] : '';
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

    return res.status(200).json({ success: true });

  } catch (err) {
    return res.status(500).json({ error: 'Internal error: ' + err.message });
  }
}
