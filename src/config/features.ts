import { GOOGLE_TAG_ID } from './google-tag';

// Website feature switches. Optional services stay off until their environment variables are set.

export const features = {
  /** Google tag (Analytics) — loaded only after the visitor accepts analytics cookies. */
  ga4: !!GOOGLE_TAG_ID,
  /** Vercel Web Analytics — cookieless; enable in the Vercel dashboard and set the flag. */
  vercelAnalytics: process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === '1',
  /** Search Console verification meta tag. */
  searchConsole: !!process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
} as const;
