import { ArrowRight, Check } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Flag } from '@/components/ui/flag';
import { PhoneFrame, StatusBadge, buttonClass, cx } from '@/components/ui/primitives';
import type { Locale } from '@/config/locales';
import type { Product } from '@/config/products';
import type { Dictionary } from '@/dictionaries/types';
import { localePath } from '@/lib/i18n';

import { StoreButtons } from './store-buttons';

// French takes the logo blue, English the logo red; anything else cycles with its grid.
const TONE: Partial<Record<Product['language'], string>> = { french: 'tone-blue', english: 'tone-red' };

// Greetings shown around the flag of a language that has no screenshots yet.
const GREETING: Partial<Record<Product['language'], [string, string]>> = { english: ['Hello!', 'Nice to meet you.'] };

export function ProductCard({ product, locale, dict, tagline, features }: { product: Product; locale: Locale; dict: Dictionary; tagline: string; features: string[] }) {
  const planned = product.status === 'planned';
  const shot = product.screenshots[0];
  const language = dict.languagesTaught[product.language];
  const greeting = GREETING[product.language];
  return (
    <article className={cx('card lift group relative flex flex-col overflow-hidden', TONE[product.language])}>
      <div className="relative flex h-72 items-end justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_110%,color-mix(in_srgb,var(--tone)_38%,transparent),transparent_70%),linear-gradient(180deg,color-mix(in_srgb,var(--tone)_14%,var(--surface)),var(--surface))]">
        {/* Faint grid that fades out, for depth. */}
        <div aria-hidden className="bg-dots absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <Flag lang={product.language} label={language} className="absolute start-5 top-5 z-10 w-10" />
        {shot ? (
          <PhoneFrame src={shot.src} alt={dict.screenshots[shot.key as keyof Dictionary['screenshots']] ?? product.name} className="w-[190px] translate-y-24 transition-transform duration-300 ease-out group-hover:translate-y-20" sizes="190px" />
        ) : (
          <div aria-hidden className="relative mb-auto mt-auto flex items-center justify-center">
            <span className="absolute size-44 rounded-full bg-(--tone) opacity-25 blur-3xl" />
            <span className="animate-spin-slow absolute size-48 rounded-full border border-dashed border-(--tone)/40" />
            <Flag lang={product.language} className="animate-float relative w-32 [--r:-6deg] shadow-[0_20px_40px_-12px_rgb(2_6_23/0.6)]" />
            {greeting && (
              <span lang="en">
                <span className="animate-pop absolute -top-10 start-[-4.5rem] whitespace-nowrap glass-panel rounded-2xl rounded-ee-sm px-3.5 py-2 text-sm font-semibold text-text [animation-delay:0.3s]">{greeting[0]}</span>
                <span className="animate-pop absolute -bottom-9 end-[-5.5rem] whitespace-nowrap rounded-2xl rounded-ss-sm bg-(--tone) px-3.5 py-2 text-sm font-semibold text-white shadow-lg [animation-delay:0.7s]">{greeting[1]}</span>
              </span>
            )}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {product.logo ? (
              <span className="relative shrink-0">
                <Image src={product.logo} alt="" width={44} height={44} className="rounded-xl ring-1 ring-border" />
                <Flag lang={product.language} className="absolute -bottom-1 -end-1.5 w-5 ring-2 ring-surface" />
              </span>
            ) : (
              <span className="tone-tile size-11 shrink-0 p-2">
                <Flag lang={product.language} className="w-full" />
              </span>
            )}
            <div>
              <h3 className="font-display text-xl font-extrabold text-text">{product.name}</h3>
              <p className="text-tone text-sm font-medium">{language}</p>
            </div>
          </div>
          <StatusBadge status={product.status} label={dict.status[product.status]} />
        </div>
        <p className="mt-5 text-md leading-relaxed text-text">{tagline}</p>
        <ul className="mt-5 space-y-2.5">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm2 text-muted">
              <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--tone)_16%,transparent)] text-(--tone)">
                <Check className="size-3" strokeWidth={3} aria-hidden />
              </span>
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
          <Link
            href={localePath(locale, `/apps/${product.slug}`)}
            className={cx(buttonClass(planned ? 'secondary' : 'primary'), planned && 'group/btn border-(--tone)/50 text-(--tone) hover:border-(--tone) hover:bg-[color-mix(in_srgb,var(--tone)_10%,transparent)] hover:text-(--tone)')}>
            {dict.actions.learnMore}
            <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5 rtl:rotate-180" aria-hidden />
          </Link>
          {product.status === 'released' && <StoreButtons product={product} locale={locale} dict={dict} />}
        </div>
      </div>
    </article>
  );
}
