import { ConsentControl } from '@/components/marketing/consent-control';
import { LegalPage } from '@/components/marketing/legal-page';
import { features } from '@/config/features';
import { loadPage } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/cookies'>) {
  const { locale, dict } = await loadPage(params);
  return buildMetadata({ locale, path: '/cookies', title: dict.legal.cookies.meta.title, description: dict.legal.cookies.meta.description });
}

export default async function CookiesPage({ params }: PageProps<'/[lang]/cookies'>) {
  const { locale, dict } = await loadPage(params);
  const t = dict.legal.cookies;
  return (
    <LegalPage locale={locale} dict={dict} path="/cookies" label={dict.nav.cookies} title={t.title} intro={t.intro} sections={[]}>
      <div className="mt-10 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[36rem] text-start text-sm2">
          <thead className="bg-surface-2">
            <tr>
              {[t.tableHead.name, t.tableHead.purpose, t.tableHead.type, t.tableHead.duration].map((h) => (
                <th key={h} scope="col" className="px-4 py-3 text-start font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-surface">
            {t.rows.map((r) => (
              <tr key={r.name}>
                <td className="px-4 py-3 font-mono text-sm" dir="ltr">
                  {r.name}
                </td>
                <td className="px-4 py-3">{r.purpose}</td>
                <td className="px-4 py-3">{r.type}</td>
                <td className="px-4 py-3">{r.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="mt-8 list-disc space-y-2 ps-6 text-muted">
        {t.notes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
      <ConsentControl labels={{ manageTitle: t.manageTitle, manageText: t.manageText, current: t.current, reset: t.reset, disabled: t.disabled }} enabled={features.ga4} />
    </LegalPage>
  );
}
