import { Mail } from 'lucide-react';

import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { Faq } from '@/components/marketing/sections';
import { ButtonLink, PageHero, Section } from '@/components/ui/primitives';
import { site } from '@/config/site';
import { localePath } from '@/lib/i18n';
import { loadPage } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/support'>) {
  const { locale, dict } = await loadPage(params);
  return buildMetadata({ locale, path: '/support', title: dict.pages.support.meta.title, description: dict.pages.support.meta.description });
}

export default async function SupportPage({ params }: PageProps<'/[lang]/support'>) {
  const { locale, dict } = await loadPage(params);
  const t = dict.pages.support;
  return (
    <>
      <Breadcrumbs locale={locale} homeLabel={dict.breadcrumbs.home} label={dict.breadcrumbs.label} items={[{ name: dict.nav.support, path: '/support' }]} />
      <PageHero eyebrow={dict.nav.support} title={t.title} text={t.intro} />
      <Section>
        <Faq items={t.topics} />
        <div className="mx-auto mt-12 flex max-w-3xl flex-col items-center gap-4 rounded-[1.25rem] bg-primary-soft p-8 text-center">
          <p className="font-display text-xl font-bold">{dict.pages.contact.title}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href={localePath(locale, '/contact')}>{dict.actions.contactUs}</ButtonLink>
            <a href={`mailto:${site.contactEmail}`} className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-surface px-5 font-semibold text-text hover:border-primary">
              <Mail className="size-4" aria-hidden />
              {site.contactEmail}
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
