// XML sitemap with hreflang alternates for every localized page.
import type { MetadataRoute } from 'next';

import { TOOL_KEYS } from '@/components/learning/tools/types';
import { locales, type Locale } from '@/config/locales';
import { productPages } from '@/config/products';
import { site } from '@/config/site';
import { articles } from '@/content/blog';
import { ARTICLE_LOCALES } from '@/lib/blog';
import { localePath } from '@/lib/i18n';
import { LEVEL_CODES } from '@/lib/levels';
import { absoluteUrl } from '@/lib/seo';

const STATIC = ['/', '/languages', '/methodology', '/features', '/demo', '/levels', '/blog', '/resources', '/about', '/contact', '/download', '/support', '/privacy', '/terms', '/cookies'];

function entry(path: string, available: readonly Locale[], lastModified: string, priority: number): MetadataRoute.Sitemap {
  const languages: Record<string, string> = {};
  for (const l of available) languages[l] = absoluteUrl(localePath(l, path));
  return available.map((l) => ({ url: absoluteUrl(localePath(l, path)), lastModified, priority, alternates: { languages } }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = site.legalUpdated;
  return [
    ...STATIC.flatMap((p) => entry(p, locales, updated, p === '/' ? 1 : 0.7)),
    ...productPages.flatMap((p) => entry(`/apps/${p.slug}`, locales, updated, 0.9)),
    ...LEVEL_CODES.flatMap((c) => entry(`/levels/${c}`, locales, updated, 0.6)),
    ...TOOL_KEYS.flatMap((k) => entry(`/resources/${k}`, locales, updated, 0.8)),
    ...articles.flatMap((a) => entry(`/blog/${a.slug}`, ARTICLE_LOCALES, a.updated, 0.6)),
  ];
}
