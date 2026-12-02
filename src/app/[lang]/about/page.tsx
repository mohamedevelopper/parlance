import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { FinalCta } from '@/components/marketing/sections';
import { PageHero, Section } from '@/components/ui/primitives';
import { Reveal } from '@/components/ui/reveal';
import { site } from '@/config/site';
import { loadPage } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/about'>) {
  const { locale, dict } = await loadPage(params);
  return buildMetadata({ locale, path: '/about', title: dict.pages.about.meta.title, description: dict.pages.about.meta.description });
}

export default async function AboutPage({ params }: PageProps<'/[lang]/about'>) {
  const { locale, dict } = await loadPage(params);
  const t = dict.pages.about;
  return (
    <>
      <Breadcrumbs locale={locale} homeLabel={dict.breadcrumbs.home} label={dict.breadcrumbs.label} items={[{ name: dict.nav.about, path: '/about' }]} />
      <PageHero eyebrow={dict.nav.about} title={t.title} text={t.intro} />
      <Section>
        <div className="tones grid gap-5 md:grid-cols-2">
          {t.blocks.map((b, i) => (
            <Reveal key={b.title} delay={(i % 2) * 0.06}>
              <div className="card h-full p-7">
                <h2 className="font-display text-xl font-bold">{b.title}</h2>
                <p className="mt-3 leading-relaxed text-muted">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-16 max-w-2xl text-center font-display text-2xl font-extrabold sm:text-3xl">
          {site.slogan}
          <span className="mt-2 block text-lg font-semibold text-muted">{site.secondarySlogan}</span>
        </p>
      </Section>
      <FinalCta dict={dict} locale={locale} />
    </>
  );
}
