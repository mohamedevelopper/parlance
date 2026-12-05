// Reusable product page. Every product with `hasPage: true` in src/config/products.ts gets one;
// its texts live in dict.pages.product[<slug>].
import { CheckCircle2, Info, Lock, Smartphone, Tag } from 'lucide-react';
import Image from 'next/image';
import { notFound } from 'next/navigation';

import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { Demo } from '@/components/learning/demo';
import { Gallery } from '@/components/marketing/gallery';
import { HowSteps } from '@/components/marketing/how-steps';
import { Faq } from '@/components/marketing/sections';
import { StoreButtons } from '@/components/marketing/store-buttons';
import { JsonLd, PhoneFrame, Section, StatusBadge } from '@/components/ui/primitives';
import { locales } from '@/config/locales';
import { getProduct, productPages } from '@/config/products';
import { frenchCurriculum } from '@/content/french-curriculum';
import type { Dictionary } from '@/dictionaries/types';
import { localePath } from '@/lib/i18n';
import { FRENCH_COVERAGE, LEVEL_CODES } from '@/lib/levels';
import { loadPage, screenshotsOf } from '@/lib/page';
import { buildMetadata, softwareAppLd } from '@/lib/seo';

type Slug = keyof Dictionary['pages']['product'] & ('french' | 'english');

export function generateStaticParams() {
  return locales.flatMap((lang) => productPages.map((p) => ({ lang, app: p.slug })));
}

export async function generateMetadata({ params }: PageProps<'/[lang]/apps/[app]'>) {
  const { locale, dict } = await loadPage(params);
  const p = getProduct((await params).app);
  if (!p) return {};
  const t = dict.pages.product[p.slug as Slug];
  return buildMetadata({ locale, path: `/apps/${p.slug}`, title: t.meta.title, description: t.meta.description });
}

export default async function ProductPage({ params }: PageProps<'/[lang]/apps/[app]'>) {
  const { locale, dict } = await loadPage(params);
  const p = getProduct((await params).app);
  if (!p) notFound();
  const t = dict.pages.product[p.slug as Slug];
  const shared = dict.pages.product;
  const shots = screenshotsOf(p.slug, dict);
  const isFrench = p.slug === 'french';

  return (
    <>
      <Breadcrumbs
        locale={locale}
        homeLabel={dict.breadcrumbs.home}
        label={dict.breadcrumbs.label}
        items={[
          { name: dict.nav.languages, path: '/languages' },
          { name: p.name, path: `/apps/${p.slug}` },
        ]}
      />

      <section className="relative overflow-hidden">
        <div aria-hidden className="bg-dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]" />
        <div className="container-x relative grid items-center gap-12 pb-16 pt-10 sm:pb-16 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              {p.logo && <Image src={p.logo} alt="" width={56} height={56} className="rounded-2xl ring-1 ring-border" priority />}
              <StatusBadge status={p.status} label={dict.status[p.status]} />
            </div>
            <p className="eyebrow mt-6">{t.eyebrow}</p>
            <h1 className="h-display mt-3 text-4xl sm:text-6xl">{t.title}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{t.text}</p>
            <div className="mt-8">
              <StoreButtons product={p} locale={locale} dict={dict} withQr />
            </div>
            <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted">
              <Tag className="size-4" aria-hidden />
              <strong className="font-semibold text-text">{shared.pricingTitle}:</strong> {t.pricing}
            </p>
          </div>
          {shots[0] ? (
            <div className="relative mx-auto flex w-full max-w-md justify-center">
              <PhoneFrame src={shots[0].src} alt={shots[0].alt} priority className="relative z-10 w-[250px] sm:w-[280px]" sizes="280px" />
              {shots[3] && <PhoneFrame src={shots[3].src} alt={shots[3].alt} className="absolute end-0 top-12 hidden w-[200px] rotate-6 opacity-90 sm:block" sizes="200px" />}
            </div>
          ) : (
            <div className="card mx-auto flex aspect-[4/5] w-full max-w-sm flex-col items-center justify-center gap-4 p-8 text-center">
              <Smartphone className="size-12 text-muted" aria-hidden />
              <p className="text-muted">{shared.noScreens}</p>
            </div>
          )}
        </div>
      </section>

      <Section className="bg-surface dark:bg-transparent">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {t.description.map((d) => (
              <p key={d}>{d}</p>
            ))}
          </div>
          <div>
            <h2 className="h-section text-2xl sm:text-3xl">{t.featureTitle}</h2>
            <ul className="tones mt-8 grid gap-4 sm:grid-cols-2">
              {t.features.map((f) => (
                <li key={f.title} className="rounded-2xl border border-border bg-bg p-5">
                  <p className="flex items-center gap-2 font-display font-bold">
                    <CheckCircle2 className={isFrench ? 'size-5 text-success' : 'size-5 text-muted'} aria-hidden />
                    {f.title}
                  </p>
                  <p className="mt-2 text-sm2 leading-relaxed text-muted">{f.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section eyebrow={dict.nav.methodology} title={dict.home.how.title} text={dict.home.how.text}>
        <HowSteps steps={dict.pages.method.steps} appLabel={dict.home.how.title} />
      </Section>

      <Section title={t.curriculumTitle} text={t.curriculumText} className="bg-surface-2/50 dark:bg-transparent">
        {isFrench ? (
          <>
            <div className="tones grid gap-5 md:grid-cols-2">
              {LEVEL_CODES.filter((c) => frenchCurriculum[c]).map((code) => {
                const lv = frenchCurriculum[code];
                const status = FRENCH_COVERAGE[code];
                return (
                  <div key={code} className="card p-6">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-display text-xl font-extrabold">
                        <span className="text-primary">{code.toUpperCase()}</span> <span lang="fr">· {lv.title}</span>
                      </p>
                      <span className={status === 'available' ? 'rounded-full bg-success-soft px-2.5 py-1 text-xs font-semibold text-success' : 'rounded-full bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary'}>
                        {dict.pages.levels.availability[status]}
                      </span>
                    </div>
                    <ol className="mt-4 grid gap-1.5 text-sm2" lang="fr">
                      {lv.modules.map((m, i) => (
                        <li key={m.id} className="flex gap-2">
                          <span className="w-5 shrink-0 text-muted">{i + 1}.</span>
                          <span className="text-text">{m.title}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                );
              })}
            </div>
            <p className="mt-6 text-sm text-muted">{dict.pages.product.french.c1Note}</p>
          </>
        ) : (
          <p className="card p-6 text-muted">{t.curriculumText}</p>
        )}
      </Section>

      <Section title={shared.demoTitle}>
        <Demo t={dict.learn.demo} locale={locale} />
      </Section>

      {shots.length > 0 && (
        <Section title={shared.galleryTitle} center className="bg-surface dark:bg-transparent">
          <Gallery shots={shots} labels={{ region: dict.screenshots.gallery, prev: dict.screenshots.prev, next: dict.screenshots.next, goTo: dict.screenshots.goTo }} />
          <p className="mt-6 text-center text-sm text-muted">{dict.screenshots.caption}</p>
        </Section>
      )}

      <Section>
        <div className="tones grid gap-5 md:grid-cols-3">
          <div className="card p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold">
              <Smartphone className="size-5 text-primary" aria-hidden />
              {t.requirementsTitle}
            </h2>
            <ul className="mt-4 list-disc space-y-2 ps-5 text-sm2 text-muted">
              {t.requirements.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <div className="card p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold">
              <Lock className="size-5 text-primary" aria-hidden />
              {t.privacyTitle}
            </h2>
            <p className="mt-4 text-sm2 leading-relaxed text-muted">{t.privacy}</p>
            <a href={localePath(locale, '/privacy')} className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
              {dict.nav.privacy}
            </a>
          </div>
          <div className="card p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold">
              <Info className="size-5 text-primary" aria-hidden />
              {t.releaseTitle}
            </h2>
            <p className="mt-4 text-sm2 leading-relaxed text-muted">{t.release}</p>
          </div>
        </div>
      </Section>

      <Section id="faq" title={shared.faqTitle} center className="bg-surface-2/50 dark:bg-transparent">
        <Faq items={dict.pages.faq} />
      </Section>

      <Section id="download" title={shared.downloadTitle} center>
        <div className="mx-auto flex max-w-md justify-center">
          <StoreButtons product={p} locale={locale} dict={dict} withQr />
        </div>
      </Section>

      {p.status !== 'planned' && (
        <JsonLd
          data={softwareAppLd({
            name: p.name,
            description: t.meta.description,
            url: localePath(locale, `/apps/${p.slug}`),
            platforms: p.platforms.map((x) => (x === 'ios' ? 'iOS' : 'Android')),
            free: isFrench,
            screenshot: p.screenshots[0]?.src,
          })}
        />
      )}
    </>
  );
}
