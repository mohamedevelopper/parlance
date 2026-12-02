'use client';
// Floating glass capsule header; the active link sits on a pill that slides between items.
// Below 1024px the links move into a full-screen menu.
import { Download, Menu, X } from 'lucide-react';
import { LayoutGroup, motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { useReducedMotion } from '@/components/ui/motion';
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
  const [hovered, setHovered] = useState<string | null>(null);
  const reduce = useReducedMotion();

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
      <header className={cx('sticky top-0 z-50 px-3 pt-3 transition-[padding] duration-300 sm:px-4', open && 'max-lg:bg-bg max-lg:pb-0')}>
        <div
          className={cx(
            'glass mx-auto flex h-16 max-w-[1200px] items-center gap-4 rounded-full ps-4 pe-2 transition-[box-shadow,background] duration-300 sm:ps-5',
            scrolled && 'shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_20px_50px_-20px_rgb(37_99_235/0.45)]',
          )}>
          <Link href={localePath(locale, '/')} className="shrink-0 rounded-lg" aria-label={labels.siteName}>
            <Logo name={labels.siteName} />
          </Link>

          <nav aria-label={labels.mainNav} className="ms-4 hidden lg:block">
            <LayoutGroup>
              <ul className="flex items-center gap-0.5" onMouseLeave={() => setHovered(null)}>
                {labels.links.map((l) => {
                  const active = isActive(l.href);
                  return (
                    <li key={l.href} className="relative">
                      {active && (
                        <motion.span
                          layoutId="nav-active"
                          transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                          aria-hidden
                          className="absolute inset-0 rounded-full bg-primary"
                        />
                      )}
                      {!active && hovered === l.href && (
                        <motion.span layoutId="nav-hover" transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 500, damping: 40 }} aria-hidden className="absolute inset-0 rounded-full bg-text/[0.07]" />
                      )}
                      <Link
                        href={localePath(locale, l.href)}
                        aria-current={active ? 'page' : undefined}
                        onMouseEnter={() => setHovered(l.href)}
                        className={cx('relative block rounded-full px-3.5 py-2 text-sm2 font-semibold transition-colors', active ? 'text-white' : 'text-muted hover:text-text')}>
                        {l.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </LayoutGroup>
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
          <div id="mobile-menu" className="h-[calc(100dvh-4.75rem)] overflow-y-auto bg-bg lg:hidden">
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
