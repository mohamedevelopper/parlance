'use client';
// Optional analytics. GA4 loads only after consent; Vercel Analytics is cookieless.
// Nothing renders when neither is configured.
import { Analytics as VercelAnalytics } from '@vercel/analytics/next';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import { buttonClass } from '@/components/ui/primitives';
import { CONSENT_KEY, getConsent } from '@/lib/analytics';

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const VERCEL = process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === '1';

function loadGa(id: string) {
  if (document.getElementById('ga4')) return;
  const s = document.createElement('script');
  s.id = 'ga4';
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
  const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  };
  w.gtag('js', new Date());
  w.gtag('config', id, { anonymize_ip: true });
}

export function Analytics({ labels, cookiesHref }: { labels: { text: string; accept: string; decline: string; more: string }; cookiesHref: string }) {
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    if (!GA_ID) return;
    const c = getConsent();
    if (c === 'granted') loadGa(GA_ID);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- consent is only known in the browser
    else if (c === null) setAsk(true);
    const onReset = () => setAsk(true);
    window.addEventListener('parlance:consent-reset', onReset);
    return () => window.removeEventListener('parlance:consent-reset', onReset);
  }, []);

  const decide = (granted: boolean) => {
    try {
      localStorage.setItem(CONSENT_KEY, granted ? 'granted' : 'denied');
    } catch {}
    setAsk(false);
    if (granted && GA_ID) loadGa(GA_ID);
  };

  return (
    <>
      {VERCEL && <VercelAnalytics />}
      {ask && (
        <div role="dialog" aria-live="polite" aria-label={labels.more} className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-2xl rounded-2xl border border-border bg-surface p-5 shadow-lg sm:inset-x-6 sm:bottom-6">
          <p className="text-sm2 leading-relaxed text-text">
            {labels.text}{' '}
            <Link href={cookiesHref} className="font-medium text-primary underline underline-offset-2">
              {labels.more}
            </Link>
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => decide(true)} className={buttonClass('primary', 'sm')}>
              {labels.accept}
            </button>
            <button type="button" onClick={() => decide(false)} className={buttonClass('secondary', 'sm')}>
              {labels.decline}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
