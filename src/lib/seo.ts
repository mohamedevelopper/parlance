// Page metadata and structured data. Canonical URLs, hreflang alternates and Open Graph
// tags are generated here so every page gets them the same way.
import type { Metadata } from 'next';

import { localeInfo, locales, type Locale } from '@/config/locales';
import { site } from '@/config/site';

import { localePath } from './i18n';

export const absoluteUrl = (path: string) => new URL(path, site.url).toString();

type MetaInput = {
  locale: Locale;
  /** Path without locale, e.g. "/apps/french". */
  path: string;
  title: string;
  description: string;
  /** Locales in which this page exists (default: all). */
  availableIn?: readonly Locale[];
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  /** Use the title as is, without the brand suffix (home page). */
  absoluteTitle?: boolean;
  noIndex?: boolean;
};

export function buildMetadata(input: MetaInput): Metadata {
  const { locale, path, title, description } = input;
  const available = input.availableIn ?? locales;
  // A page shown in a locale it was not written in (e.g. an English-only article under /fr)
  // points its canonical URL to the original language, to avoid duplicate content.
  const canonical = localePath(available.includes(locale) ? locale : available[0], path);
  const languages: Record<string, string> = {};
  for (const l of available) languages[l] = localePath(l, path);
  if (available.includes('en')) languages['x-default'] = localePath('en', path);
  const fullTitle = input.absoluteTitle ? `${title} – ${site.titleSuffix}` : title;

  return {
    title: input.absoluteTitle ? { absolute: fullTitle } : title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: input.type ?? 'website',
      url: canonical,
      siteName: site.name,
      title: fullTitle,
      description,
      locale: localeInfo[locale].ogLocale,
      alternateLocale: available.filter((l) => l !== locale).map((l) => localeInfo[l].ogLocale),
      images: [{ url: '/og.png', width: 1200, height: 630, alt: `${site.name} — ${site.slogan}` }],
      ...(input.publishedTime ? { publishedTime: input.publishedTime, modifiedTime: input.modifiedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: ['/og.png'] },
    ...(input.noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

/* ---------- Structured data (JSON-LD) ---------- */

export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    url: site.url,
    logo: absoluteUrl('/icon.png'),
    email: site.contactEmail,
    slogan: site.slogan,
  };
}

export function websiteLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: absoluteUrl(localePath(locale, '/')),
    inLanguage: locale,
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  };
}

export function articleLd(a: { title: string; description: string; url: string; published: string; updated: string; author: string; locale: Locale }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    mainEntityOfPage: absoluteUrl(a.url),
    datePublished: a.published,
    dateModified: a.updated,
    inLanguage: a.locale,
    author: { '@type': 'Organization', name: a.author },
    publisher: { '@type': 'Organization', name: site.name, logo: { '@type': 'ImageObject', url: absoluteUrl('/icon.png') } },
    image: absoluteUrl('/og.png'),
  };
}

/**
 * SoftwareApplication for a released or upcoming app. No rating or review is ever added:
 * we do not publish ratings we do not have. Price is included only when known.
 */
export function softwareAppLd(app: { name: string; description: string; url: string; platforms: string[]; free?: boolean; screenshot?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: app.name,
    description: app.description,
    url: absoluteUrl(app.url),
    applicationCategory: 'EducationalApplication',
    operatingSystem: app.platforms.join(', '),
    ...(app.screenshot ? { screenshot: absoluteUrl(app.screenshot) } : {}),
    ...(app.free ? { offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } } : {}),
  };
}
