// Website languages. To add one: add it here, add a dictionary in src/dictionaries/,
// and the router, sitemap, hreflang tags and language selector pick it up.

export const locales = ['en', 'fr', 'ar'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeInfo: Record<Locale, { label: string; english: string; dir: 'ltr' | 'rtl'; ogLocale: string }> = {
  en: { label: 'English', english: 'English', dir: 'ltr', ogLocale: 'en_US' },
  fr: { label: 'Français', english: 'French', dir: 'ltr', ogLocale: 'fr_FR' },
  ar: { label: 'العربية', english: 'Arabic', dir: 'rtl', ogLocale: 'ar_AR' },
};

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);
