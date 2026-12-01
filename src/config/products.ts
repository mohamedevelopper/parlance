// Application catalogue. Every product card, product page, download button, QR code and
// SoftwareApplication schema reads from here. Only verified facts belong in this file.
//
// Release status:
//   released — on the stores: storeUrls must be real, verified links;
//   upcoming — built and in testing, not on the stores yet;
//   planned  — announced goal, not built.

export type ReleaseStatus = 'released' | 'upcoming' | 'planned';

export type Product = {
  slug: string;
  name: string;
  /** Store identifier (Android package / iOS bundle ID). */
  appId?: string;
  /** Language taught, as a website locale key used for labels. */
  language: 'french' | 'english' | 'spanish' | 'german' | 'italian' | 'portuguese' | 'arabic';
  logo?: string;
  status: ReleaseStatus;
  version?: string;
  platforms: ('android' | 'ios')[];
  /** Verified store links only. Never fill with a guessed or search URL. */
  storeUrls: { android?: string; ios?: string };
  /** Real screenshots of this app, in /public/screenshots. */
  screenshots: { src: string; key: string }[];
  /** Has a dedicated page at /apps/<slug>. */
  hasPage: boolean;
  /** Facts shown as metrics. Each one must be true for the current build. */
  facts?: { lessons: number; levelsAvailable: string; levelsPlanned?: string; verbs: number; tenses: number; verbGroups: number };
};

export const products: Product[] = [
  {
    slug: 'french',
    name: 'PARLANCE Français',
    appId: 'com.parlancego.app',
    language: 'french',
    logo: '/logos/parlance-francais.png',
    status: 'released',
    version: '1.0.0',
    platforms: ['android'],
    storeUrls: { android: 'https://play.google.com/store/apps/details?id=com.parlancego.app' },
    screenshots: [
      { src: '/screenshots/fr-home.webp', key: 'home' },
      { src: '/screenshots/fr-academy.webp', key: 'academy' },
      { src: '/screenshots/fr-dialogue.webp', key: 'dialogue' },
      { src: '/screenshots/fr-exercise.webp', key: 'exercise' },
      { src: '/screenshots/fr-speaking.webp', key: 'speaking' },
      { src: '/screenshots/fr-verbs.webp', key: 'verbs' },
      { src: '/screenshots/fr-verb.webp', key: 'verb' },
      { src: '/screenshots/fr-verbgroup.webp', key: 'verbgroup' },
      { src: '/screenshots/fr-challenge.webp', key: 'challenge' },
      { src: '/screenshots/fr-progress.webp', key: 'progress' },
      { src: '/screenshots/fr-home-dark.webp', key: 'homeDark' },
    ],
    hasPage: true,
    facts: { lessons: 192, levelsAvailable: 'A1–B2', levelsPlanned: 'C1', verbs: 933, tenses: 11, verbGroups: 23 },
  },
  {
    slug: 'english',
    name: 'PARLANCE English',
    language: 'english',
    status: 'planned',
    platforms: ['android', 'ios'],
    storeUrls: {},
    screenshots: [],
    hasPage: true,
  },
  { slug: 'spanish', name: 'PARLANCE Español', language: 'spanish', status: 'planned', platforms: [], storeUrls: {}, screenshots: [], hasPage: false },
  { slug: 'german', name: 'PARLANCE Deutsch', language: 'german', status: 'planned', platforms: [], storeUrls: {}, screenshots: [], hasPage: false },
  { slug: 'italian', name: 'PARLANCE Italiano', language: 'italian', status: 'planned', platforms: [], storeUrls: {}, screenshots: [], hasPage: false },
  { slug: 'portuguese', name: 'PARLANCE Português', language: 'portuguese', status: 'planned', platforms: [], storeUrls: {}, screenshots: [], hasPage: false },
  { slug: 'arabic', name: 'PARLANCE العربية', language: 'arabic', status: 'planned', platforms: [], storeUrls: {}, screenshots: [], hasPage: false },
];

export const productPages = products.filter((p) => p.hasPage);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug && p.hasPage);
export const hasStoreLink = (p: Product) => p.status === 'released' && !!(p.storeUrls.android || p.storeUrls.ios);
