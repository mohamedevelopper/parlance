'use client';
// Event tracking. Events go to Google Analytics only when GA4 is configured AND the visitor
// accepted analytics cookies, and to Vercel Analytics when enabled (cookieless).
// Never pass typed answers, spoken answers, recordings or personal details as parameters.
import { track as vercelTrack } from '@vercel/analytics';

export type AnalyticsEvent =
  | 'download_click'
  | 'language_select'
  | 'demo_complete'
  | 'resource_use'
  | 'article_read'
  | 'contact_submit'
  | 'notify_submit';

type Params = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export const CONSENT_KEY = 'parlance-consent';

export function getConsent(): 'granted' | 'denied' | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

export function track(event: AnalyticsEvent, params: Params = {}) {
  if (typeof window === 'undefined') return;
  if (window.gtag && getConsent() === 'granted') window.gtag('event', event, params);
  if (process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === '1') {
    try {
      vercelTrack(event, params);
    } catch {}
  }
}
