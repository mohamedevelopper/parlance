import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { Demo } from '@/components/learning/demo';
import { Gallery } from '@/components/marketing/gallery';
import { Hero } from '@/components/marketing/hero';
import { PhraseBand } from '@/components/marketing/phrase-band';
import { ConversationTimeline } from '@/components/marketing/conversation-timeline';
import { LevelExplorer } from '@/components/marketing/level-explorer';
import { ProductCard } from '@/components/marketing/product-card';
import { Capabilities, Faq, FinalCta } from '@/components/marketing/sections';
import { Why } from '@/components/marketing/why';
import { Section } from '@/components/ui/primitives';
import { products } from '@/config/products';
import { localePath } from '@/lib/i18n';
import { levelViews } from '@/lib/levels';
import { loadPage, screenshotsOf } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]'>) {
  const { locale, dict } = await loadPage(params);
  return buildMetadata({ locale, path: '/', title: dict.home.meta.title, description: dict.home.meta.description, absoluteTitle: true });
}

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { locale, dict } = await loadPage(params);
  const h = dict.home;
  const french = products.find((p) => p.slug === 'french')!;
  const english = products.find((p) => p.slug === 'english')!;

  return (
    <>
      <Hero locale={locale} dict={dict} />
      <PhraseBand />
      <ConversationTimeline steps={dict.pages.method.steps} locale={locale} labels={{ title: h.how.title, text: h.how.eyebrow }} />

      <Section id="languages" eyebrow={h.languages.eyebrow} title={h.languages.title} text={h.languages.text}>
        <div className="tones grid gap-6 md:grid-cols-2">
          <ProductCard product={french} locale={locale} dict={dict} tagline={h.languages.french.tagline} features={h.languages.french.features} />
          <ProductCard product={english} locale={locale} dict={dict} tagline={h.languages.english.tagline} features={h.languages.english.features} />
        </div>
        <p className="mt-8 text-center text-muted">
          {h.languages.future}{' '}
          <Link href={localePath(locale, '/languages')} className="font-semibold text-primary hover:underline">
            {dict.actions.seeAll}
          </Link>
        </p>
      </Section>

      <Why dict={dict} />

      <Section id="demo" eyebrow={h.demo.eyebrow} title={h.demo.title} text={h.demo.text}>
        <Demo t={dict.learn.demo} locale={locale} />
      </Section>


      <Section id="levels" eyebrow={h.levels.eyebrow} title={h.levels.title} text={h.levels.text}>
        <LevelExplorer levels={levelViews(dict, locale)} labels={{ select: dict.pages.levels.selectLevel, canDo: dict.pages.levels.canDo, inApp: dict.pages.levels.inApp, more: dict.actions.learnMore }} />
        <p className="mt-6 text-sm text-muted">{dict.pages.levels.disclaimer}</p>
      </Section>

      <Capabilities dict={dict} />

      <Section eyebrow={h.gallery.eyebrow} title={h.gallery.title} center>
        <Gallery shots={screenshotsOf('french', dict)} labels={{ region: dict.screenshots.gallery, prev: dict.screenshots.prev, next: dict.screenshots.next, goTo: dict.screenshots.goTo }} />
        <p className="mt-6 text-center text-sm text-muted">{dict.screenshots.caption}</p>
      </Section>

      <Section eyebrow={h.faq.eyebrow} title={h.faq.title} center className="bg-surface-2/50 dark:bg-transparent">
        <Faq items={dict.pages.faq.slice(0, 6)} />
        <div className="mt-10 text-center">
          <Link href={`${localePath(locale, '/apps/french')}#faq`} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary hover:underline">
            {dict.actions.seeAll}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
          </Link>
        </div>
      </Section>

      <FinalCta dict={dict} locale={locale} />
    </>
  );
}
