import { ArrowRight, Check, Clock } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { PhoneFrame, StatusBadge, buttonClass, cx } from '@/components/ui/primitives';
import type { Locale } from '@/config/locales';
import type { Product } from '@/config/products';
import type { Dictionary } from '@/dictionaries/types';
import { localePath } from '@/lib/i18n';

import { StoreButtons } from './store-buttons';

export function ProductCard({ product, locale, dict, tagline, features }: { product: Product; locale: Locale; dict: Dictionary; tagline: string; features: string[] }) {
  const planned = product.status === 'planned';
  const shot = product.screenshots[0];
  return (
    <article className="card lift group relative flex flex-col overflow-hidden">
      <div className={cx('relative flex h-72 items-end justify-center overflow-hidden', planned ? 'bg-surface-2' : 'bg-gradient-to-b from-primary-soft to-surface')}>
        {shot ? (
          <PhoneFrame src={shot.src} alt={dict.screenshots[shot.key as keyof Dictionary['screenshots']] ?? product.name} className="w-[190px] translate-y-24 transition-transform duration-300 ease-out group-hover:translate-y-20" sizes="190px" />
        ) : (
          <div className="mb-auto mt-auto flex flex-col items-center gap-3 text-muted">
            <Clock className="size-10" aria-hidden />
            <span className="text-sm font-medium">{dict.statusLong.planned}</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {product.logo ? (
              <Image src={product.logo} alt="" width={44} height={44} className="rounded-xl ring-1 ring-border" />
            ) : (
              <span className="flex size-11 items-center justify-center rounded-xl bg-surface-2 font-display text-sm font-extrabold text-muted ring-1 ring-border">EN</span>
            )}
            <div>
              <h3 className="font-display text-xl font-extrabold text-text">{product.name}</h3>
              <p className="text-sm text-muted">{dict.languagesTaught[product.language]}</p>
            </div>
          </div>
          <StatusBadge status={product.status} label={dict.status[product.status]} />
        </div>
        <p className="mt-5 text-md leading-relaxed text-text">{tagline}</p>
        <ul className="mt-5 space-y-2.5">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm2 text-muted">
              <Check className={cx('mt-0.5 size-4 shrink-0', planned ? 'text-muted' : 'text-success')} aria-hidden />
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
          <Link href={localePath(locale, `/apps/${product.slug}`)} className={buttonClass(planned ? 'secondary' : 'primary')}>
            {dict.actions.learnMore}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
          </Link>
          {product.status === 'released' && <StoreButtons product={product} locale={locale} dict={dict} />}
        </div>
      </div>
    </article>
  );
}
