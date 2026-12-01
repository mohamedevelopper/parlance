// Google tag for parlancego.com (Google Analytics property "ParlanceGo", web stream 16452373544).
// Accepts a Tag Manager container (GTM-…) or a GA4 measurement ID (G-…).
// NEXT_PUBLIC_GA_ID overrides it; set it to "off" to disable analytics.
const fromEnv = process.env.NEXT_PUBLIC_GA_ID?.trim();
export const GOOGLE_TAG_ID: string | null = fromEnv === 'off' ? null : fromEnv || 'G-3WJ4QSJMGN';
