'use client';
import { CheckCircle2, Loader2, Mail, Send, XCircle } from 'lucide-react';
import { useActionState, useEffect, useState } from 'react';

import { submitContact, submitNotify } from '@/app/[lang]/contact/actions';
import { Button, cx } from '@/components/ui/primitives';
import type { Locale } from '@/config/locales';
import type { Dictionary } from '@/dictionaries/types';
import { track } from '@/lib/analytics';
import { fill } from '@/lib/format';
import { CONTACT_CATEGORIES, type FormState } from '@/lib/forms';

const initial: FormState = { status: 'idle' };
const field = 'mt-1.5 w-full rounded-xl border bg-surface px-4 text-text outline-none transition-colors focus:border-primary';

/** Time the form was shown, set after hydration (used by the server's anti-bot timing check). */
function useStartedAt() {
  const [t, setT] = useState(0);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- must be the browser's clock, after mount
  useEffect(() => setT(Date.now()), []);
  return t;
}

function Honeypot() {
  return (
    <div aria-hidden className="absolute -start-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

function Result({ state, email, success, errors }: { state: FormState; email: string; success: string; errors: Record<'rate' | 'spam' | 'notConfigured' | 'failed', string> }) {
  if (state.status === 'success')
    return (
      <p className="flex items-start gap-2.5 rounded-xl bg-success-soft px-4 py-3 font-medium text-text">
        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden />
        {success}
      </p>
    );
  if (state.status === 'error')
    return (
      <p className="flex items-start gap-2.5 rounded-xl bg-danger-soft px-4 py-3 font-medium text-text">
        <XCircle className="mt-0.5 size-5 shrink-0 text-danger" aria-hidden />
        <span>
          {fill(errors[state.code], { email })}{' '}
          {(state.code === 'notConfigured' || state.code === 'failed') && (
            <a href={`mailto:${email}`} className="font-semibold text-primary underline" dir="ltr">
              {email}
            </a>
          )}
        </span>
      </p>
    );
  return null;
}

export function ContactForm({ t, locale, email }: { t: Dictionary['pages']['contact']; locale: Locale; email: string }) {
  const [state, action, pending] = useActionState(submitContact, initial);
  const startedAt = useStartedAt();
  const invalid = state.status === 'invalid' ? state.fields : {};

  useEffect(() => {
    if (state.status === 'success') track('contact_submit');
  }, [state]);

  if (state.status === 'success') return <Result state={state} email={email} success={t.success} errors={t.errors} />;

  const err = (k: keyof typeof invalid) => (invalid[k] ? <p id={`${k}-error`} className="mt-1.5 text-sm font-medium text-danger">{t.errors[k]}</p> : null);
  const cls = (k: keyof typeof invalid) => cx(field, invalid[k] ? 'border-danger' : 'border-border-strong');
  const a11y = (k: keyof typeof invalid) => ({ 'aria-invalid': !!invalid[k], 'aria-describedby': invalid[k] ? `${k}-error` : undefined });

  return (
    <form action={action} noValidate className="relative space-y-5">
      <Honeypot />
      <input type="hidden" name="startedAt" value={startedAt} />
      <input type="hidden" name="locale" value={locale} />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-semibold">
            {t.fields.name}
          </label>
          <input id="name" name="name" required minLength={2} maxLength={80} autoComplete="name" className={cx(cls('name'), 'h-12')} {...a11y('name')} />
          {err('name')}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold">
            {t.fields.email}
          </label>
          <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" dir="ltr" className={cx(cls('email'), 'h-12')} {...a11y('email')} />
          {err('email')}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="category" className="text-sm font-semibold">
            {t.fields.category}
          </label>
          <select id="category" name="category" required defaultValue="general" className={cx(cls('category'), 'h-12')} {...a11y('category')}>
            {CONTACT_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {t.categories[c]}
              </option>
            ))}
          </select>
          {err('category')}
        </div>
        <div>
          <label htmlFor="subject" className="text-sm font-semibold">
            {t.fields.subject}
          </label>
          <input id="subject" name="subject" required minLength={3} maxLength={120} className={cx(cls('subject'), 'h-12')} {...a11y('subject')} />
          {err('subject')}
        </div>
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-semibold">
          {t.fields.message}
        </label>
        <textarea id="message" name="message" required minLength={10} maxLength={4000} rows={6} className={cx(cls('message'), 'py-3')} {...a11y('message')} />
        {err('message')}
      </div>
      <div aria-live="polite">
        <Result state={state} email={email} success={t.success} errors={t.errors} />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Send className="size-5 rtl:-scale-x-100" aria-hidden />}
          {pending ? t.fields.sending : t.fields.submit}
        </Button>
        <p className="text-sm text-muted">{t.privacyNote}</p>
      </div>
    </form>
  );
}

export function NotifyForm({ t, appLabels, locale, email }: { t: Dictionary['pages']['download']; appLabels: { french: string; english: string }; locale: Locale; email: string }) {
  const [state, action, pending] = useActionState(submitNotify, initial);
  const startedAt = useStartedAt();
  useEffect(() => {
    if (state.status === 'success') track('notify_submit');
  }, [state]);
  const errors = { rate: '', spam: '', notConfigured: t.notifyNotConfigured, failed: t.notifyNotConfigured };
  if (state.status === 'success') return <Result state={state} email={email} success={t.notifySuccess} errors={errors} />;
  return (
    <form action={action} noValidate className="relative space-y-4">
      <Honeypot />
      <input type="hidden" name="startedAt" value={startedAt} />
      <input type="hidden" name="locale" value={locale} />
      <div className="grid gap-3 sm:grid-cols-[1fr_12rem_auto]">
        <div>
          <label htmlFor="notify-email" className="sr-only">
            Email
          </label>
          <input id="notify-email" name="email" type="email" required placeholder="you@example.com" dir="ltr" autoComplete="email" aria-invalid={state.status === 'invalid'} className={cx(field, 'mt-0 h-12', state.status === 'invalid' ? 'border-danger' : 'border-border-strong')} />
        </div>
        <div>
          <label htmlFor="notify-app" className="sr-only">
            {t.notifyApp}
          </label>
          <select id="notify-app" name="app" defaultValue="french" className={cx(field, 'mt-0 h-12 border-border-strong')}>
            <option value="french">{appLabels.french}</option>
            <option value="english">{appLabels.english}</option>
          </select>
        </div>
        <Button type="submit" size="lg" disabled={pending} className="h-12">
          {pending ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Mail className="size-5" aria-hidden />}
          {t.notifySubmit}
        </Button>
      </div>
      <div aria-live="polite">
        <Result state={state} email={email} success={t.notifySuccess} errors={{ ...errors, rate: t.notifyNotConfigured, spam: t.notifyNotConfigured }} />
      </div>
    </form>
  );
}
