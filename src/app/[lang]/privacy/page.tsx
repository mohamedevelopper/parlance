import { LegalPage } from '@/components/marketing/legal-page';
import { loadPage } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/privacy'>) {
  const { locale, dict } = await loadPage(params);
  return buildMetadata({ locale, path: '/privacy', title: dict.legal.privacy.meta.title, description: dict.legal.privacy.meta.description });
}

export default async function PrivacyPage({ params }: PageProps<'/[lang]/privacy'>) {
  const { locale, dict } = await loadPage(params);
  const t = dict.legal.privacy;
  return <LegalPage locale={locale} dict={dict} path="/privacy" label={dict.nav.privacy} title={t.title} intro={t.intro} sections={t.sections} />;
}
