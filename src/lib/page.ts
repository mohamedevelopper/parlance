// Helpers shared by page files.
import { notFound } from 'next/navigation';

import { isLocale, type Locale } from '@/config/locales';
import { products } from '@/config/products';
import { getDictionary } from '@/dictionaries';
import type { Dictionary } from '@/dictionaries/types';

/** Validates the [lang] param and loads its dictionary. */
export async function loadPage(params: Promise<{ lang: string }>): Promise<{ locale: Locale; dict: Dictionary }> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return { locale: lang, dict: await getDictionary(lang) };
}

/** Real screenshots of an app with their localized descriptions. */
export function screenshotsOf(slug: string, dict: Dictionary) {
  const p = products.find((x) => x.slug === slug);
  return (p?.screenshots ?? []).map((s) => ({ src: s.src, alt: dict.screenshots[s.key as keyof Dictionary['screenshots']] ?? p!.name }));
}
