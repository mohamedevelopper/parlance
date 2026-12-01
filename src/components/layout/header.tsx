'use client';
// Sticky header: transparent at the top, frosted surface once the page scrolls.
// Below 1024px the links move into a full-screen menu.
import { Download, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { Logo, buttonClass, cx } from '@/components/ui/primitives';
import type { Locale } from '@/config/locales';
import { localePath, stripLocale } from '@/lib/i18n';

import { LanguageSwitcher } from './language-switcher';
import { ThemeToggle } from './theme-toggle';

export type HeaderLabels = {
  siteName: string;
  links: { href: string; label: string }[];
  download: string;
  openMenu: string;
  closeMenu: string;
  language: string;
  theme: string;
  themeLight: string;
  themeDark: string;
  themeSystem: string;
  mainNav: string;
  skip: string;
};

export function Header({ locale, labels }: { locale: Locale; labels: HeaderLabels }) {
  const pathname = usePathname();
  const current = stripLocale(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu when the route changes (state adjusted during render, no effect needed).
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }
  // Close with Escape; lock page scroll while the menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const isActive = (href: string) => (href === '/' ? current === '/' : current === href || current.startsWith(`${href}/`));

  return (
    <>
      <a href="#main" className="sr-only z-[60] rounded-full bg-primary px-4 py-2 font-semibold text-on-primary focus:not-sr-only focus:fixed focus:start-4 focus:top-4">
        {labels.skip}
      </a>
      <header
        className={cx(
          'sticky top-0 z-50 transition-[background,border-color,backdrop-filter] duration-300',
          scrolled || open ? 'border-b border-border bg-bg/80 backdrop-blur-xl' : 'border-b border-transparent',
        )}>
        <div className="container-x flex h-16 items-center gap-4 lg:h-[4.5rem]">
          <Link href={localePath(locale, '/')} className="shrink-0 rounded-lg" aria-label={labels.siteName}>
            <Logo name={labels.siteName} />
          </Link>

          <nav aria-label={labels.mainNav} className="ms-6 hidden lg:block">
            <ul className="flex items-center gap-1">
              {labels.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={localePath(locale, l.href)}
                    aria-current={isActive(l.href) ? 'page' : undefined}
                    className={cx(
                      'rounded-full px-3.5 py-2 text-sm2 font-medium transition-colors',
                      isActive(l.href) ? 'bg-primary-soft text-primary' : 'text-muted hover:text-text',
                    )}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ms-auto flex items-center gap-1.5">
            <div className="hidden items-center gap-1.5 sm:flex">
              <LanguageSwitcher locale={locale} label={labels.language} />
              <ThemeToggle labels={{ theme: labels.theme, light: labels.themeLight, dark: labels.themeDark, system: labels.themeSystem }} />
            </div>
            <Link href={localePath(locale, '/download')} className={cx(buttonClass('primary', 'sm'), 'max-sm:hidden')}>
              <Download className="size-4" aria-hidden />
              {labels.download}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? labels.closeMenu : labels.openMenu}
              className="inline-flex size-11 items-center justify-center rounded-full text-text hover:bg-surface-2 lg:hidden">
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div id="mobile-menu" className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-bg lg:hidden">
            <nav aria-label={labels.mainNav} className="container-x py-6">
              <ul className="flex flex-col gap-1">
                {labels.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={localePath(locale, l.href)}
                      aria-current={isActive(l.href) ? 'page' : undefined}
                      className={cx('block rounded-2xl px-4 py-3.5 font-display text-2xl font-bold', isActive(l.href) ? 'bg-primary-soft text-primary' : 'text-text hover:bg-surface-2')}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
                <LanguageSwitcher locale={locale} label={labels.language} />
                <ThemeToggle labels={{ theme: labels.theme, light: labels.themeLight, dark: labels.themeDark, system: labels.themeSystem }} />
              </div>
              <Link href={localePath(locale, '/download')} className={cx(buttonClass('primary', 'lg'), 'mt-6 w-full')}>
                <Download className="size-5" aria-hidden />
                {labels.download}
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
