'use client';
// Switches the website language while staying on the same page.
import { Check, Globe } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { cx } from '@/components/ui/primitives';
import { localeInfo, locales, type Locale } from '@/config/locales';
import { track } from '@/lib/analytics';
import { localePath, stripLocale } from '@/lib/i18n';

export function LanguageSwitcher({ locale, label, up }: { locale: Locale; label: string; up?: boolean }) {
  const pathname = usePathname();
  const path = stripLocale(pathname);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`${label}: ${localeInfo[locale].label}`}
        className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border bg-surface px-3 text-sm font-semibold text-text hover:border-border-strong">
        <Globe className="size-4 text-muted" aria-hidden />
        {locale.toUpperCase()}
      </button>
      {open && (
        <ul className={cx('absolute end-0 z-50 min-w-44 rounded-2xl border border-border bg-surface p-1.5 shadow-lg', up ? 'bottom-full mb-2' : 'top-full mt-2')}>
          {locales.map((l) => (
            <li key={l}>
              <Link
                href={localePath(l, path)}
                hrefLang={l}
                lang={l}
                onClick={() => {
                  setOpen(false);
                  if (l !== locale) track('language_select', { from: locale, to: l });
                }}
                aria-current={l === locale ? 'true' : undefined}
                className={cx('flex min-h-10 items-center justify-between gap-4 rounded-xl px-3 py-2.5 text-sm', l === locale ? 'bg-primary-soft font-semibold text-primary' : 'text-text hover:bg-surface-2')}>
                {localeInfo[l].label}
                {l === locale && <Check className="size-4" aria-hidden />}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
