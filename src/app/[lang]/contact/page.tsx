import { LifeBuoy, Mail } from 'lucide-react';
import Link from 'next/link';

import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { ContactForm } from '@/components/marketing/contact-form';
import { PageHero, Section } from '@/components/ui/primitives';
import { site } from '@/config/site';
import { localePath } from '@/lib/i18n';
import { loadPage } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/contact'>) {
  const { locale, dict } = await loadPage(params);
  return buildMetadata({ locale, path: '/contact', title: dict.pages.contact.meta.title, description: dict.pages.contact.meta.description });
}

export default async function ContactPage({ params }: PageProps<'/[lang]/contact'>) {
  const { locale, dict } = await loadPage(params);
  const t = dict.pages.contact;
  return (
    <>
      <Breadcrumbs locale={locale} homeLabel={dict.breadcrumbs.home} label={dict.breadcrumbs.label} items={[{ name: dict.nav.contact, path: '/contact' }]} />
      <PageHero eyebrow={dict.nav.contact} title={t.title} text={t.intro} />
      <Section className="!pt-12">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="card p-6 sm:p-8">
            <ContactForm t={t} locale={locale} email={site.contactEmail} />
          </div>
          <aside className="space-y-4">
            <div className="card p-6">
              <p className="flex items-center gap-2 font-display font-bold">
                <Mail className="size-5 text-primary" aria-hidden />
                {t.alternative}
              </p>
              <a href={`mailto:${site.contactEmail}`} className="mt-3 inline-block font-semibold text-primary hover:underline" dir="ltr">
                {site.contactEmail}
              </a>
            </div>
            <Link href={localePath(locale, '/support')} className="card flex items-center gap-3 p-6 font-display font-bold hover:shadow-md">
              <LifeBuoy className="size-5 text-primary" aria-hidden />
              {dict.pages.support.title}
            </Link>
          </aside>
        </div>
      </Section>
    </>
  );
}
