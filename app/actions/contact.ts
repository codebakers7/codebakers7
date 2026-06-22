'use server';

export type ContactFormData = {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
};

export type ActionResult = {
  success: boolean;
  error?: string;
};

export async function submitContact(data: ContactFormData): Promise<ActionResult> {
  // 1. Server-side validation
  if (!data.name || !data.email || !data.message) {
    return { success: false, error: 'Please fill in all required fields.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return { success: false, error: 'Please enter a valid email address.' };
  }

  // 2. Send email via Resend
  // Activate: add RESEND_API_KEY and CONTACT_EMAIL to your .env.local
  const resendKey = process.env.RESEND_API_KEY;
  const toEmail   = process.env.CONTACT_EMAIL ?? 'you@example.com';

  if (resendKey) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
            from: 'onboarding@resend.dev',
            to: [toEmail],
            reply_to: data.email,
            subject: `New inquiry from ${data.name}`,
          html: `
            <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:32px">
              <div style="background:#2563eb;padding:20px 28px;border-radius:12px 12px 0 0">
                <h1 style="color:white;font-size:20px;margin:0">New Project Inquiry</h1>
              </div>
              <div style="border:1px solid #e2e8f0;border-top:none;border-radius:0 0 12px 12px;padding:28px">
                <table style="width:100%;border-collapse:collapse">
                  <tr><td style="padding:8px 0;color:#64748b;font-size:13px;width:120px">Name</td>
                      <td style="padding:8px 0;font-weight:600;color:#0f172a">${data.name}</td></tr>
                  <tr><td style="padding:8px 0;color:#64748b;font-size:13px">Email</td>
                      <td style="padding:8px 0;font-weight:600"><a href="mailto:${data.email}" style="color:#2563eb">${data.email}</a></td></tr>
                  <tr><td style="padding:8px 0;color:#64748b;font-size:13px">Project</td>
                      <td style="padding:8px 0;color:#0f172a">${data.projectType}</td></tr>
                  <tr><td style="padding:8px 0;color:#64748b;font-size:13px">Budget</td>
                      <td style="padding:8px 0;color:#0f172a">${data.budget}</td></tr>
                </table>
                <hr style="border:none;border-top:1px solid #e2e8f0;margin:20px 0"/>
                <p style="color:#64748b;font-size:13px;margin:0 0 8px">Message</p>
                <p style="color:#0f172a;line-height:1.7;margin:0">${data.message}</p>
              </div>
            </div>
          `,
        }),
      });
      if (!res.ok) console.error('Resend error:', await res.text());
    } catch (e) {
      console.error('Email send failed:', e);
      // intentionally not returning error — Supabase is the safety net
    }
  }

  // 3. Save to Supabase (safety net — never lose a lead even if email fails)
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && supabaseKey) {
    try {
      await fetch(`${supabaseUrl}/rest/v1/contact_submissions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey:          supabaseKey,
          Authorization:  `Bearer ${supabaseKey}`,
          Prefer:         'return=minimal',
        },
        body: JSON.stringify({
          name:         data.name,
          email:        data.email,
          project_type: data.projectType,
          budget:       data.budget,
          message:      data.message,
        }),
      });
    } catch (e) {
      console.error('Supabase save failed:', e);
    }
  }

  return { success: true };
}
