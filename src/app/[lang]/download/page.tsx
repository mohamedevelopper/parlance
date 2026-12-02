import Image from 'next/image';
import Link from 'next/link';

import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { NotifyForm } from '@/components/marketing/contact-form';
import { StoreButtons } from '@/components/marketing/store-buttons';
import { PageHero, Section, StatusBadge } from '@/components/ui/primitives';
import { productPages } from '@/config/products';
import { site } from '@/config/site';
import { localePath } from '@/lib/i18n';
import { loadPage } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/download'>) {
  const { locale, dict } = await loadPage(params);
  return buildMetadata({ locale, path: '/download', title: dict.pages.download.meta.title, description: dict.pages.download.meta.description });
}

export default async function DownloadPage({ params }: PageProps<'/[lang]/download'>) {
  const { locale, dict } = await loadPage(params);
  const t = dict.pages.download;
  return (
    <>
      <Breadcrumbs locale={locale} homeLabel={dict.breadcrumbs.home} label={dict.breadcrumbs.label} items={[{ name: dict.nav.download, path: '/download' }]} />
      <PageHero eyebrow={dict.nav.download} title={t.title} text={t.intro} />
      <Section className="!pt-12">
        <div className="tones grid gap-6 md:grid-cols-2">
          {productPages.map((p) => (
            <div key={p.slug} className="card flex flex-col p-7">
              <div className="flex items-center justify-between gap-3">
                <Link href={localePath(locale, `/apps/${p.slug}`)} className="flex items-center gap-3 hover:text-primary">
                  {p.logo ? <Image src={p.logo} alt="" width={48} height={48} className="rounded-xl ring-1 ring-border" /> : <span className="flex size-12 items-center justify-center rounded-xl bg-surface-2 font-display font-extrabold text-muted">EN</span>}
                  <span className="font-display text-xl font-extrabold">{p.name}</span>
                </Link>
                <StatusBadge status={p.status} label={dict.status[p.status]} />
              </div>
              <p className="mt-4 text-sm2 text-muted">{dict.statusLong[p.status]}</p>
              <div className="mt-6">
                <StoreButtons product={p} locale={locale} dict={dict} withQr />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">{dict.store.noLinksYet}</p>

        <div id="notify" className="mx-auto mt-16 max-w-3xl rounded-[1.5rem] border border-border bg-surface p-7 sm:p-9">
          <h2 className="h-section text-2xl sm:text-3xl">{t.notifyTitle}</h2>
          <p className="mt-3 text-muted">{t.notifyText}</p>
          <div className="mt-6">
            <NotifyForm t={t} appLabels={{ french: dict.nav.french, english: dict.nav.english }} locale={locale} email={site.contactEmail} />
          </div>
          <p className="mt-4 text-sm text-muted">{dict.pages.contact.privacyNote}</p>
        </div>
      </Section>
    </>
  );
}
