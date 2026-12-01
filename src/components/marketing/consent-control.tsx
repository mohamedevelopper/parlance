'use client';
// Shows the visitor's analytics choice and lets them change it (reopens the banner).
import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/primitives';
import { CONSENT_KEY, getConsent } from '@/lib/analytics';

export function ConsentControl({ labels, enabled }: { labels: { manageTitle: string; manageText: string; current: { granted: string; denied: string; unset: string }; reset: string; disabled: string }; enabled: boolean }) {
  const [state, setState] = useState<'granted' | 'denied' | 'unset'>('unset');
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- consent lives in the browser only
    setState(getConsent() ?? 'unset');
  }, []);
  return (
    <section className="mt-12 rounded-[1.25rem] border border-border bg-surface p-6">
      <h2 className="font-display text-xl font-bold">{labels.manageTitle}</h2>
      {enabled ? (
        <>
          <p className="mt-3 text-muted">
            {labels.manageText} <strong className="text-text">{labels.current[state]}</strong>
          </p>
          <Button
            variant="secondary"
            className="mt-4"
            onClick={() => {
              try {
                localStorage.removeItem(CONSENT_KEY);
              } catch {}
              setState('unset');
              window.dispatchEvent(new Event('parlance:consent-reset'));
            }}>
            {labels.reset}
          </Button>
        </>
      ) : (
        <p className="mt-3 text-muted">{labels.disabled}</p>
      )}
    </section>
  );
}
