import { AlertCircle, ArrowRight } from 'lucide-react';

import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { HowSteps } from '@/components/marketing/how-steps';
import { ButtonLink, PageHero, Section } from '@/components/ui/primitives';
import { Reveal } from '@/components/ui/reveal';
import { localePath } from '@/lib/i18n';
import { loadPage } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/methodology'>) {
  const { locale, dict } = await loadPage(params);
  return buildMetadata({ locale, path: '/methodology', title: dict.pages.method.meta.title, description: dict.pages.method.meta.description });
}

export default async function MethodologyPage({ params }: PageProps<'/[lang]/methodology'>) {
  const { locale, dict } = await loadPage(params);
  const t = dict.pages.method;
  return (
    <>
      <Breadcrumbs locale={locale} homeLabel={dict.breadcrumbs.home} label={dict.breadcrumbs.label} items={[{ name: dict.nav.methodology, path: '/methodology' }]} />
      <PageHero eyebrow={dict.nav.methodology} title={t.title} text={t.intro} />

      <Section title={dict.home.how.title} text={dict.home.how.text}>
        <HowSteps steps={t.steps} appLabel={dict.home.how.title} />
      </Section>

      <Section title={t.principlesTitle} className="bg-surface dark:bg-transparent">
        <div className="tones grid gap-5 md:grid-cols-2">
          {t.principles.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.06}>
              <div className="h-full rounded-[1.25rem] border border-border bg-bg p-7">
                <p className="font-display text-4xl font-extrabold text-primary/30">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 font-display text-xl font-bold">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl rounded-[1.25rem] border border-warning/30 bg-warning-soft p-7">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold">
            <AlertCircle className="size-5 text-warning" aria-hidden />
            {t.limitsTitle}
          </h2>
          <p className="mt-3 leading-relaxed text-text">{t.limits}</p>
        </div>
        <div className="mt-10 flex justify-center">
          <ButtonLink href={localePath(locale, '/demo')} size="lg">
            {dict.actions.tryDemo}
            <ArrowRight className="size-5 rtl:rotate-180" aria-hidden />
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
