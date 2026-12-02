import { ArrowUpRight, Mail } from 'lucide-react';
import Link from 'next/link';

import { StoreButtons } from '@/components/marketing/store-buttons';
import { Flag } from '@/components/ui/flag';
import { Logo, cx } from '@/components/ui/primitives';
import type { Locale } from '@/config/locales';
import { footerNav } from '@/config/navigation';
import { products } from '@/config/products';
import { site, social } from '@/config/site';
import type { Dictionary } from '@/dictionaries/types';
import { localePath } from '@/lib/i18n';

import { CopyrightYear } from './copyright-year';
import { LanguageSwitcher } from './language-switcher';

const GROUP_TONE = ['tone-blue', 'tone-red', 'tone-sky', 'tone-violet'];

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const french = products.find((p) => p.slug === 'french')!;
  const languages = products.filter((p) => p.hasPage);
  return (
    <footer className="relative isolate mt-10 overflow-hidden border-t border-border bg-[linear-gradient(180deg,var(--surface),color-mix(in_srgb,var(--bg)_70%,var(--surface)))]">
      {/* French tricolour along the top edge, and soft light in the logo colours. */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-[linear-gradient(90deg,#1257d8_0%,#1257d8_33%,#ffffff_33%,#ffffff_66%,#e11d2e_66%,#e11d2e_100%)] opacity-90" />
      <div aria-hidden className="pointer-events-none absolute -start-40 -top-40 -z-10 size-[520px] rounded-full bg-[color-mix(in_srgb,var(--t-blue)_22%,transparent)] blur-[110px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -end-32 -z-10 size-[460px] rounded-full bg-[color-mix(in_srgb,var(--t-red)_16%,transparent)] blur-[110px]" />

      <div className="container-x pt-16">
        {/* Get the app: a glass panel above the link columns. */}
        <div className="card tone-blue flex flex-col items-start justify-between gap-6 p-6 sm:p-8 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <span className="relative">
              <Flag lang="french" className="w-14" />
              <span aria-hidden className="absolute -end-1.5 -top-1.5 size-3.5 animate-pulse rounded-full bg-success ring-2 ring-surface" />
            </span>
            <div>
              <p className="font-display text-xl font-extrabold text-text sm:text-2xl">{french.name}</p>
              <p className="text-sm2 text-muted">{dict.statusLong[french.status]}</p>
            </div>
          </div>
          <StoreButtons product={french} locale={locale} dict={dict} />
        </div>
      </div>

      <div className="container-x grid gap-12 py-14 lg:grid-cols-[1.3fr_2fr]">
        <div className="max-w-sm">
          <Link href={localePath(locale, '/')} className="inline-block rounded-lg" aria-label={site.name}>
            <Logo name={site.name} size={52} tagline={site.secondarySlogan} />
          </Link>
          <p className="mt-5 leading-relaxed text-muted">{dict.footer.description}</p>
          <p className="text-brand mt-5 font-display text-base font-extrabold">{site.slogan}</p>

          {/* Languages with their flags. */}
          <ul className="mt-6 flex flex-wrap gap-2">
            {languages.map((p) => (
              <li key={p.slug}>
                <Link
                  href={localePath(locale, `/apps/${p.slug}`)}
                  className="inline-flex h-9 items-center gap-2 glass-panel rounded-full pe-3 ps-1.5 text-sm font-medium text-text transition-colors hover:border-border-strong">
                  <Flag lang={p.language} className="w-6" />
                  {dict.languagesTaught[p.language]}
                  <span className={cx('size-1.5 rounded-full', p.status === 'released' ? 'bg-success' : 'bg-muted')} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <LanguageSwitcher locale={locale} label={dict.header.language} up />
            <a href={`mailto:${site.contactEmail}`} className="inline-flex h-9 items-center gap-2 glass-panel rounded-full px-3 text-sm font-medium text-text transition-colors hover:border-border-strong">
              <Mail className="size-4 text-primary" aria-hidden />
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
          {footerNav.map((group, i) => (
            <nav key={group.title} aria-label={dict.footer.groups[group.title]} className={GROUP_TONE[i % GROUP_TONE.length]}>
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-text">
                <span aria-hidden className="size-2 rounded-full bg-(--tone) shadow-[0_0_10px_var(--tone)]" />
                {dict.footer.groups[group.title]}
              </h2>
              <ul className="mt-5 space-y-3">
                {group.links.map((l) => (
                  <li key={l.href}>
                    <Link href={localePath(locale, l.href)} className="group inline-flex items-center gap-1 text-sm2 text-muted transition-colors hover:text-(--tone)">
                      {dict.nav[l.label]}
                      <ArrowUpRight className="size-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 rtl:-scale-x-100" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      {/* Large outlined wordmark, cut by the bottom edge. */}
      <div aria-hidden className="pointer-events-none select-none overflow-hidden">
        <p className="footer-wordmark -mb-[0.24em] text-center font-display font-extrabold leading-none tracking-[-0.04em]">PARLANCE</p>
      </div>

      <div className="relative border-t border-border bg-bg/60 backdrop-blur">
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
