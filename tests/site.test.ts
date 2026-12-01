import { describe, expect, it } from 'vitest';

import { locales } from '@/config/locales';
import { hasStoreLink, products } from '@/config/products';
import { articles } from '@/content/blog';
import { ar } from '@/dictionaries/ar';
import { en } from '@/dictionaries/en';
import { fr } from '@/dictionaries/fr';
import { contactSchema, looksLikeSpam, MIN_FILL_MS, notifySchema } from '@/lib/forms';
import { localePath, negotiateLocale, stripLocale } from '@/lib/i18n';
import { __resetRateLimit, rateLimit } from '@/lib/rate-limit';
import { buildMetadata } from '@/lib/seo';

describe('i18n routing helpers', () => {
  it('builds and strips locale paths', () => {
    expect(localePath('fr', '/apps/french')).toBe('/fr/apps/french');
    expect(localePath('ar', '/')).toBe('/ar');
    expect(localePath('en', 'mailto:a@b.c')).toBe('mailto:a@b.c');
    expect(stripLocale('/fr/apps/french')).toBe('/apps/french');
    expect(stripLocale('/ar')).toBe('/');
  });
  it('negotiates the visitor language', () => {
    expect(negotiateLocale('fr-FR,fr;q=0.9,en;q=0.8')).toBe('fr');
    expect(negotiateLocale('ar-MA;q=0.9,en;q=0.5')).toBe('ar');
    expect(negotiateLocale('de-DE,de;q=0.9')).toBe('en');
    expect(negotiateLocale(null)).toBe('en');
  });
});

describe('dictionaries', () => {
  // Same keys and same array lengths in every language (TypeScript checks keys; this checks arrays).
  const shape = (v: unknown): unknown =>
    Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v;
  it('French and Arabic have exactly the English structure', () => {
    expect(shape(fr)).toEqual(shape(en));
    expect(shape(ar)).toEqual(shape(en));
  });
  it('keeps every placeholder in translations', () => {
    const strings = (v: unknown, path = ''): [string, string][] =>
      typeof v === 'string' ? [[path, v]] : v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => strings(x, `${path}.${k}`)) : [];
    const ph = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join(',');
    const ref = new Map(strings(en));
    for (const d of [fr, ar]) for (const [p, s] of strings(d)) expect(ph(s), p).toBe(ph(ref.get(p)!));
  });
});

describe('product honesty', () => {
  it('never shows store links for an app that is not released', () => {
    for (const p of products) {
      if (p.status !== 'released') expect(hasStoreLink(p), p.slug).toBe(false);
      for (const url of Object.values(p.storeUrls)) expect(url, p.slug).toMatch(/^https:\/\/(play\.google\.com|apps\.apple\.com)\//);
    }
  });
});

describe('blog content', () => {
  it('has 15 articles with unique slugs, valid related links and h2 ids', () => {
    expect(articles).toHaveLength(15);
    const slugs = new Set(articles.map((a) => a.slug));
    expect(slugs.size).toBe(15);
    for (const a of articles) {
      for (const r of a.related) expect(slugs.has(r), `${a.slug} → ${r}`).toBe(true);
      const ids = a.body.flatMap((b) => (b.type === 'h2' ? [b.id] : []));
      expect(new Set(ids).size, a.slug).toBe(ids.length);
      expect(a.description.length, a.slug).toBeLessThanOrEqual(170);
    }
  });
  it('links only to routes that exist', () => {
    const routes = /^\/(apps\/(french|english)|methodology|demo|levels(\/(a1|a2|b1|b2|c1|c2))?|blog\/[a-z0-9-]+|resources(\/[a-z-]+)?)$/;
    for (const a of articles) {
      const text = JSON.stringify(a.body);
      for (const m of text.matchAll(/\]\((\/[^)]+)\)/g)) expect(m[1], `${a.slug}: ${m[1]}`).toMatch(routes);
    }
  });
});

describe('forms', () => {
  const valid = { name: 'Sara', email: 'sara@example.com', subject: 'Question', category: 'general', message: 'Hello, I have a question.' };
  it('validates contact input', () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
    expect(contactSchema.safeParse({ ...valid, email: 'nope' }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, category: 'other' }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: 'short' }).success).toBe(false);
    expect(notifySchema.safeParse({ email: 'a@b.co', app: 'french' }).success).toBe(true);
  });
  it('detects bots by honeypot and timing', () => {
    const now = 1_000_000;
    expect(looksLikeSpam('', now - MIN_FILL_MS - 1, now)).toBe(false);
    expect(looksLikeSpam('http://spam', now - 60_000, now)).toBe(true);
    expect(looksLikeSpam('', now - 500, now)).toBe(true);
    expect(looksLikeSpam('', 'x', now)).toBe(true);
  });
  it('rate-limits repeated submissions', () => {
    __resetRateLimit();
    for (let i = 0; i < 5; i++) expect(rateLimit('ip', 5, 1000, 100)).toBe(true);
    expect(rateLimit('ip', 5, 1000, 200)).toBe(false);
    expect(rateLimit('ip', 5, 1000, 1200)).toBe(true);
  });
});

describe('SEO metadata', () => {
  it('sets canonical and hreflang alternates for every locale', () => {
    const m = buildMetadata({ locale: 'fr', path: '/features', title: 'T', description: 'D' });
    expect(m.alternates?.canonical).toBe('/fr/features');
    const langs = m.alternates?.languages as Record<string, string>;
    for (const l of locales) expect(langs[l]).toBe(`/${l}/features`);
    expect(langs['x-default']).toBe('/en/features');
  });
  it('points English-only pages viewed in another locale to the English canonical', () => {
    const m = buildMetadata({ locale: 'ar', path: '/blog/x', title: 'T', description: 'D', availableIn: ['en'] });
    expect(m.alternates?.canonical).toBe('/en/blog/x');
  });
});
