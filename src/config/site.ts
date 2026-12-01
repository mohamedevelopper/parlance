// Brand identity, domain and contact details. Change the brand or the domain here only:
// every page, metadata tag, sitemap entry and legal page reads from this file.

export const site = {
  name: 'PARLANCE',
  /** Shown in titles after the page name: "Page – PARLANCE". */
  titleSuffix: 'PARLANCE',
  domain: 'parlancego.com',
  /** Canonical origin. Non-www is canonical; www redirects here (see README → Domain). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://parlancego.com',
  slogan: 'From Words to Real Conversations.',
  secondarySlogan: 'Think naturally. Speak confidently.',
  contactEmail: 'parlancego@gmail.com',
  privacyEmail: 'parlancego@gmail.com',
  /** Legal publisher shown on legal pages. Fill in before publication (see README → Before publishing). */
  publisher: {
    name: '[Publisher name or company]',
    address: '[Postal address]',
  },
  /** Date the legal pages were last updated, ISO format. */
  legalUpdated: '2026-11-30',
} as const;

/**
 * Verified social profiles only. Leave a value empty until the profile exists:
 * empty entries are never rendered.
 */
export const social: { label: string; href: string }[] = [
  // { label: 'Instagram', href: 'https://instagram.com/...' },
];
