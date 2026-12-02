// Basic building blocks shared by every page.
import Image from 'next/image';
import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';

import type { ReleaseStatus } from '@/config/products';


export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

type Variant = 'primary' | 'secondary' | 'ghost' | 'dark';
const VARIANTS: Record<Variant, string> = {
  primary: 'bg-primary text-on-primary shadow-[0_8px_24px_-8px_color-mix(in_srgb,var(--primary)_70%,transparent)] hover:bg-primary-strong',
  secondary: 'bg-surface text-text border border-border-strong hover:border-primary hover:text-primary',
  ghost: 'text-primary hover:bg-primary-soft',
  dark: 'bg-navy text-white hover:bg-black dark:bg-white dark:text-navy dark:hover:bg-slate-200',
};
const SIZES = { md: 'h-11 px-5 text-sm2', lg: 'h-13 px-7 text-base', sm: 'h-9 px-3.5 text-sm' } as const;

export function buttonClass(variant: Variant = 'primary', size: keyof typeof SIZES = 'md') {
  return cx(
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background,color,border,transform] duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap',
    VARIANTS[variant],
    SIZES[size],
  );
}

export function ButtonLink({ variant, size, className, ...props }: ComponentProps<typeof Link> & { variant?: Variant; size?: keyof typeof SIZES }) {
  return <Link {...props} className={cx(buttonClass(variant, size), className)} />;
}

export function Button({ variant, size, className, ...props }: ComponentProps<'button'> & { variant?: Variant; size?: keyof typeof SIZES }) {
  return <button {...props} className={cx(buttonClass(variant, size), className)} />;
}

const STATUS_TONE: Record<ReleaseStatus, string> = {
  released: 'bg-success-soft text-success',
  upcoming: 'bg-primary-soft text-primary',
  planned: 'bg-surface-2 text-muted',
};

export function StatusBadge({ status, label }: { status: ReleaseStatus; label: string }) {
  return (
    <span className={cx('inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold', STATUS_TONE[status])}>
      <span aria-hidden className={cx('size-1.5 rounded-full', status === 'released' ? 'bg-success' : status === 'upcoming' ? 'bg-primary animate-pulse' : 'bg-muted')} />
      {label}
    </span>
  );
}

export function Badge({ children, tone = 'muted' }: { children: ReactNode; tone?: 'muted' | 'primary' | 'secondary' | 'success' | 'warning' }) {
  const tones = {
    muted: 'bg-surface-2 text-muted',
    primary: 'bg-primary-soft text-primary',
    secondary: 'bg-secondary-soft text-secondary',
    success: 'bg-success-soft text-success',
    warning: 'bg-warning-soft text-warning',
  };
  return <span className={cx('inline-flex items-center rounded-md px-2 py-1 text-xs font-semibold', tones[tone])}>{children}</span>;
}

export function Section({ id, eyebrow, title, text, children, className, center, as: As = 'section' }: { id?: string; eyebrow?: string; title?: string; text?: string; children?: ReactNode; className?: string; center?: boolean; as?: 'section' | 'div' }) {
  return (
    <As id={id} className={cx('pb-24 pt-20 sm:pb-32 sm:pt-28', className)}>
      <div className="container-x">
        {(eyebrow || title || text) && (
          <header className={cx('mb-12 max-w-3xl sm:mb-16', center && 'mx-auto text-center')}>
            {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
            {title && <h2 className="h-section text-3xl text-text sm:text-5xl">{title}</h2>}
            {text && <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-muted">{text}</p>}
          </header>
        )}
        {children}
      </div>
    </As>
  );
}

/** Page header for inner pages. */
export function PageHero({ eyebrow, title, text, children }: { eyebrow?: string; title: string; text?: string; children?: ReactNode }) {
  return (
    <section className="page-glow relative overflow-hidden border-b border-border">
      <div aria-hidden className="bg-dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="container-x relative pb-16 pt-14 sm:pb-20 sm:pt-20">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="h-display max-w-4xl text-4xl text-text sm:text-6xl">{title}</h1>
        {text && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{text}</p>}
        {children}
      </div>
    </section>
  );
}

/**
 * A real app screenshot inside the PARLANCE phone mockup (public/images/phone-frame.webp, 887×1774).
 * The screenshot fills the frame's screen area (measured from the mockup), the frame sits on top.
 */
export function PhoneFrame({ src, alt, priority, className, sizes = '(max-width: 768px) 70vw, 320px' }: { src: string; alt: string; priority?: boolean; className?: string; sizes?: string }) {
  // Screenshots have no status bar: keep a strip above them so the camera island never covers content.
  const darkScreen = src.includes('dark');
  return (
    <div className={cx('relative drop-shadow-[0_28px_40px_rgb(15_23_42/0.28)]', className)} style={{ aspectRatio: '887 / 1774' }}>
      <div className={cx('absolute overflow-hidden', darkScreen ? 'bg-[#050c1d]' : 'bg-[#f3f6fc]')} style={{ left: '9.02%', top: '4.28%', width: '81.85%', height: '91.37%', borderRadius: '12% / 5.6%' }}>
        <div className="absolute inset-x-0 bottom-0" style={{ top: '6.6%' }}>
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
        </div>
      </div>
      <Image src="/images/phone-frame.webp" alt="" aria-hidden fill sizes={sizes} priority={priority} className="pointer-events-none select-none" />
    </div>
  );
}

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

/** PARLANCE brand mark: the "P" speech bubble from the official logo. */
export function LogoMark({ size = 36, className }: { size?: number; className?: string }) {
  return <Image src="/logos/parlance-mark.png" alt="" width={size} height={size} priority className={cx('shrink-0 drop-shadow-[0_2px_6px_rgb(37_99_235/0.25)]', className)} />;
}

export function Logo({ name, size = 36, tagline }: { name: string; size?: number; tagline?: string }) {
  return (
    <span className="group/logo inline-flex items-center gap-2.5">
      <LogoMark size={size} className="transition-transform duration-300 ease-out group-hover/logo:-rotate-6 group-hover/logo:scale-110" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-extrabold tracking-[0.14em] text-text">{name}</span>
        {tagline && <span className="mt-1 text-xs font-medium tracking-wide text-muted">{tagline}</span>}
      </span>
    </span>
  );
}
