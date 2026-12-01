// Configurable email delivery. Uses the Resend HTTP API when RESEND_API_KEY and CONTACT_TO_EMAIL
// are set (no SDK needed). Without them, `isEmailConfigured()` is false and the forms tell the
// visitor to write directly — we never pretend a message was sent.
import 'server-only';

export const isEmailConfigured = () => !!(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);

export async function sendEmail(input: { subject: string; text: string; replyTo?: string }): Promise<boolean> {
  if (!isEmailConfigured()) return false;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? 'PARLANCE website <onboarding@resend.dev>',
        to: [process.env.CONTACT_TO_EMAIL],
        subject: input.subject,
        text: input.text,
        ...(input.replyTo ? { reply_to: input.replyTo } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
