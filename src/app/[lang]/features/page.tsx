import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { FinalCta, Goals, Showcase } from '@/components/marketing/sections';
import { PageHero, Section } from '@/components/ui/primitives';
import { loadPage } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/features'>) {
  const { locale, dict } = await loadPage(params);
  return buildMetadata({ locale, path: '/features', title: dict.pages.features.meta.title, description: dict.pages.features.meta.description });
}

export default async function FeaturesPage({ params }: PageProps<'/[lang]/features'>) {
  const { locale, dict } = await loadPage(params);
  const t = dict.pages.features;
  return (
    <>
      <Breadcrumbs locale={locale} homeLabel={dict.breadcrumbs.home} label={dict.breadcrumbs.label} items={[{ name: dict.nav.features, path: '/features' }]} />
      <PageHero eyebrow={dict.nav.features} title={t.title} text={t.intro} />
      <Section>
        <Showcase dict={dict} items={t.items} />
      </Section>
      <Goals dict={dict} />
      <FinalCta dict={dict} locale={locale} />
    </>
  );
}
