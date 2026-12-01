import { Mail } from 'lucide-react';
import Link from 'next/link';

import { Logo } from '@/components/ui/primitives';
import type { Locale } from '@/config/locales';
import { footerNav } from '@/config/navigation';
import { site, social } from '@/config/site';
import type { Dictionary } from '@/dictionaries/types';
import { localePath } from '@/lib/i18n';

import { CopyrightYear } from './copyright-year';
import { LanguageSwitcher } from './language-switcher';

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr]">
        <div className="max-w-sm">
          <Link href={localePath(locale, '/')} className="inline-block rounded-lg" aria-label={site.name}>
            <Logo name={site.name} size={52} tagline={site.secondarySlogan} />
          </Link>
          <p className="mt-5 leading-relaxed text-muted">{dict.footer.description}</p>
          <p className="mt-5 font-display text-sm font-bold text-text">{site.slogan}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <LanguageSwitcher locale={locale} label={dict.header.language} up />
            <a href={`mailto:${site.contactEmail}`} className="inline-flex h-9 items-center gap-2 rounded-full border border-border px-3 text-sm font-medium text-text hover:border-border-strong">
              <Mail className="size-4 text-muted" aria-hidden />
              {site.contactEmail}
            </a>
          </div>
          {social.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-3">
              {social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer me" className="inline-flex min-h-6 items-center text-sm font-medium text-muted hover:text-text">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {footerNav.map((group) => (
            <nav key={group.title} aria-label={dict.footer.groups[group.title]}>
              <h2 className="text-sm font-bold text-text">{dict.footer.groups[group.title]}</h2>
              <ul className="mt-4 space-y-3">
                {group.links.map((l) => (
                  <li key={l.href}>
                    <Link href={localePath(locale, l.href)} className="text-sm2 text-muted transition-colors hover:text-text">
                      {dict.nav[l.label]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-x flex flex-col gap-2 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {site.name}. {dict.footer.rights}
          </p>
          <p>{dict.footer.madeFor}</p>
        </div>
      </div>
    </footer>
  );
}
