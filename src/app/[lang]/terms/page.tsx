import { LegalPage } from '@/components/marketing/legal-page';
import { loadPage } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/terms'>) {
  const { locale, dict } = await loadPage(params);
  return buildMetadata({ locale, path: '/terms', title: dict.legal.terms.meta.title, description: dict.legal.terms.meta.description });
}

export default async function TermsPage({ params }: PageProps<'/[lang]/terms'>) {
  const { locale, dict } = await loadPage(params);
  const t = dict.legal.terms;
  return <LegalPage locale={locale} dict={dict} path="/terms" label={dict.nav.terms} title={t.title} intro={t.intro} sections={t.sections} />;
}
