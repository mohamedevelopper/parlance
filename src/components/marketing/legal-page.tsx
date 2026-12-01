import { AlertTriangle } from 'lucide-react';
import type { ReactNode } from 'react';

import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import type { Locale } from '@/config/locales';
import { site } from '@/config/site';
import type { Dictionary } from '@/dictionaries/types';
import { fill, formatDate } from '@/lib/format';

const values = { publisher: site.publisher.name, address: site.publisher.address, email: site.contactEmail, domain: site.domain };

/** Linkifies e-mail addresses and URLs in legal text. */
function Text({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+)/g);
  return (
    <>
      {parts.map((p, i) =>
        /^https?:\/\//.test(p) ? (
          <a key={i} href={p} target="_blank" rel="noopener noreferrer" dir="ltr">
            {p}
          </a>
        ) : /@/.test(p) && /^[\w.+-]+@/.test(p) ? (
          <a key={i} href={`mailto:${p}`} dir="ltr">
            {p}
          </a>
        ) : (
          p
        ),
      )}
    </>
  );
}

export function LegalPage({ locale, dict, path, label, title, intro, sections, children }: { locale: Locale; dict: Dictionary; path: string; label: string; title: string; intro: string; sections: { title: string; body: string[] }[]; children?: ReactNode }) {
  return (
    <>
      <Breadcrumbs locale={locale} homeLabel={dict.breadcrumbs.home} label={dict.breadcrumbs.label} items={[{ name: label, path }]} />
      <article className="container-x pb-20 pt-10">
        <div className="mx-auto max-w-3xl">
          <p role="note" className="flex items-start gap-2.5 rounded-xl border border-warning/30 bg-warning-soft px-4 py-3 text-sm text-text">
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden />
            {dict.legalReview}
          </p>
          <h1 className="h-display mt-8 text-4xl sm:text-5xl">{title}</h1>
          <p className="mt-3 text-sm text-muted">
            {dict.updated} <time dateTime={site.legalUpdated}>{formatDate(site.legalUpdated, locale)}</time>
          </p>
          <p className="rich mt-6 text-lg leading-relaxed text-muted">
            <Text text={fill(intro, values)} />
          </p>
          <div className="rich mt-10 space-y-10">
            {sections.map((s) => (
              <section key={s.title}>
                <h2 className="font-display text-2xl font-bold">{s.title}</h2>
                <div className="mt-4 space-y-4 text-md leading-[1.8]">
                  {s.body.map((p) => (
                    <p key={p}>
                      <Text text={fill(p, values)} />
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
          {children}
        </div>
      </article>
    </>
  );
}
