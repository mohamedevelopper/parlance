import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

import { JsonLd } from '@/components/ui/primitives';
import type { Locale } from '@/config/locales';
import { localePath } from '@/lib/i18n';
import { breadcrumbLd } from '@/lib/seo';

/** Visible breadcrumb trail plus its BreadcrumbList structured data. `items` excludes Home. */
export function Breadcrumbs({ locale, homeLabel, label, items }: { locale: Locale; homeLabel: string; label: string; items: { name: string; path: string }[] }) {
  const trail = [{ name: homeLabel, path: '/' }, ...items];
  return (
    <>
      <nav aria-label={label} className="container-x pt-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
          {trail.map((it, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={it.path} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className="font-medium text-text">
                    {it.name}
                  </span>
                ) : (
                  <Link href={localePath(locale, it.path)} className="inline-flex min-h-6 items-center hover:text-text">
                    {it.name}
                  </Link>
                )}
                {!last && <ChevronRight className="size-3.5 rtl:rotate-180" aria-hidden />}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbLd(trail.map((t) => ({ name: t.name, path: localePath(locale, t.path) })))} />
    </>
  );
}
