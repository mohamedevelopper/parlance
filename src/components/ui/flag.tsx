// Language flags drawn as inline SVG (emoji flags do not render on Windows).
// English uses the Union Jack; Arabic has no single country, so it shows the letter ع.
import { useId } from 'react';

import type { Product } from '@/config/products';

import { cx } from './primitives';

type Lang = Product['language'];

function Tricolour({ a, b, c, vertical = true }: { a: string; b: string; c: string; vertical?: boolean }) {
  return vertical ? (
    <>
      <rect width="10" height="20" fill={a} />
      <rect x="10" width="10" height="20" fill={b} />
      <rect x="20" width="10" height="20" fill={c} />
    </>
  ) : (
    <>
      <rect width="30" height="6.67" fill={a} />
      <rect y="6.67" width="30" height="6.67" fill={b} />
      <rect y="13.33" width="30" height="6.67" fill={c} />
    </>
  );
}

function UnionJack() {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" className="size-full">
      <clipPath id={`${id}t`}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${id}t)`} stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

function Art({ lang }: { lang: Lang }) {
  switch (lang) {
    case 'english':
      return <UnionJack />;
    case 'arabic':
      return (
        <svg viewBox="0 0 30 20" className="size-full">
          <rect width="30" height="20" fill="#0f766e" />
          <text x="15" y="14.5" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">
            ع
          </text>
        </svg>
      );
    case 'portuguese':
      return (
        <svg viewBox="0 0 30 20" className="size-full">
          <rect width="12" height="20" fill="#046a38" />
          <rect x="12" width="18" height="20" fill="#da291c" />
          <circle cx="12" cy="10" r="4" fill="#ffe900" stroke="#fff" strokeWidth="0.8" />
        </svg>
      );
    case 'spanish':
      return (
        <svg viewBox="0 0 30 20" className="size-full">
          <rect width="30" height="20" fill="#aa151b" />
          <rect y="5" width="30" height="10" fill="#f1bf00" />
        </svg>
      );
    default: {
      const colours: Record<string, [string, string, string, boolean]> = {
        french: ['#002395', '#ffffff', '#ed2939', true],
        italian: ['#009246', '#ffffff', '#ce2b37', true],
        german: ['#000000', '#dd0000', '#ffce00', false],
      };
      const [a, b, c, v] = colours[lang] ?? colours.french;
      return (
        <svg viewBox="0 0 30 20" preserveAspectRatio="none" className="size-full">
          <Tricolour a={a} b={b} c={c} vertical={v} />
        </svg>
      );
    }
  }
}

/** A flag with rounded corners, a light inner edge and a soft shadow. Decorative: pass a label to announce it. */
export function Flag({ lang, className, label }: { lang: Lang; className?: string; label?: string }) {
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cx(className?.includes('absolute') ? '' : 'relative', 'inline-block aspect-[3/2] overflow-hidden rounded-[22%/33%] shadow-[0_4px_14px_-4px_rgb(2_6_23/0.45)]', className)}>
      <Art lang={lang} />
      <span className="absolute inset-0 rounded-[inherit] bg-[linear-gradient(135deg,rgb(255_255_255/0.28),transparent_45%,rgb(0_0_0/0.12))] ring-1 ring-inset ring-black/10" />
    </span>
  );
}
