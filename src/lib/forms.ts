// Validation for the contact and launch-notification forms. Used on the server (authoritative)
// and unit-tested in tests/.
import { z } from 'zod';

export const CONTACT_CATEGORIES = ['support', 'general', 'partnership', 'business', 'feedback', 'privacy'] as const;
export const NOTIFY_APPS = ['french', 'english'] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().max(200).pipe(z.email()),
  subject: z.string().trim().min(3).max(120),
  category: z.enum(CONTACT_CATEGORIES),
  message: z.string().trim().min(10).max(4000),
});
export type ContactInput = z.infer<typeof contactSchema>;

export const notifySchema = z.object({
  email: z.string().trim().max(200).pipe(z.email()),
  app: z.enum(NOTIFY_APPS),
});

export type FieldErrors = Partial<Record<keyof ContactInput, true>>;

export type FormState =
  | { status: 'idle' }
  | { status: 'success' }
  | { status: 'invalid'; fields: FieldErrors }
  | { status: 'error'; code: 'rate' | 'spam' | 'notConfigured' | 'failed' };

/** Minimum time a person needs to fill the form; faster submissions are treated as bots. */
export const MIN_FILL_MS = 3000;

/** Honeypot + timing check. `startedAt` is the timestamp rendered into the form. */
export function looksLikeSpam(honeypot: unknown, startedAt: unknown, now = Date.now()): boolean {
  if (typeof honeypot === 'string' && honeypot.trim() !== '') return true;
  const t = Number(startedAt);
  if (!Number.isFinite(t) || t <= 0) return true;
  return now - t < MIN_FILL_MS;
}

export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === 'string') out[key as keyof ContactInput] = true;
  }
  return out;
}
