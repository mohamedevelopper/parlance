'use server';
// Server actions for the contact and launch-notification forms. All validation happens here.
import { headers } from 'next/headers';

import { contactSchema, fieldErrors, looksLikeSpam, notifySchema, type FormState } from '@/lib/forms';
import { rateLimit } from '@/lib/rate-limit';
import { isEmailConfigured, sendEmail } from '@/services/email';

async function clientKey(scope: string) {
  const h = await headers();
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown';
  return `${scope}:${ip}`;
}

export async function submitContact(_prev: FormState, form: FormData): Promise<FormState> {
  if (looksLikeSpam(form.get('website'), form.get('startedAt'))) return { status: 'error', code: 'spam' };
  const parsed = contactSchema.safeParse({
    name: form.get('name'),
    email: form.get('email'),
    subject: form.get('subject'),
    category: form.get('category'),
    message: form.get('message'),
  });
  if (!parsed.success) return { status: 'invalid', fields: fieldErrors(parsed.error) };
  if (!isEmailConfigured()) return { status: 'error', code: 'notConfigured' };
  if (!rateLimit(await clientKey('contact'))) return { status: 'error', code: 'rate' };

  const d = parsed.data;
  const ok = await sendEmail({
    subject: `[PARLANCE · ${d.category}] ${d.subject}`,
    replyTo: d.email,
    text: `Name: ${d.name}\nEmail: ${d.email}\nCategory: ${d.category}\nLanguage: ${String(form.get('locale') ?? '')}\n\n${d.message}`,
  });
  return ok ? { status: 'success' } : { status: 'error', code: 'failed' };
}

export async function submitNotify(_prev: FormState, form: FormData): Promise<FormState> {
  if (looksLikeSpam(form.get('website'), form.get('startedAt'))) return { status: 'error', code: 'spam' };
  const parsed = notifySchema.safeParse({ email: form.get('email'), app: form.get('app') });
  if (!parsed.success) return { status: 'invalid', fields: { email: true } };
  if (!isEmailConfigured()) return { status: 'error', code: 'notConfigured' };
  if (!rateLimit(await clientKey('notify'), 3)) return { status: 'error', code: 'rate' };
  const ok = await sendEmail({
    subject: `[PARLANCE · launch notification] ${parsed.data.app}`,
    text: `Please notify ${parsed.data.email} when PARLANCE ${parsed.data.app} is published.\nLanguage: ${String(form.get('locale') ?? '')}`,
  });
  return ok ? { status: 'success' } : { status: 'error', code: 'failed' };
}
