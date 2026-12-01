'use client';
// Sends one `article_read` event when the reader reaches 75% of the article.
import { useEffect } from 'react';

import { track } from '@/lib/analytics';

export function ReadTracker({ slug }: { slug: string }) {
  useEffect(() => {
    let sent = false;
    const onScroll = () => {
      const h = document.documentElement;
      if (!sent && (h.scrollTop + h.clientHeight) / h.scrollHeight > 0.75) {
        sent = true;
        track('article_read', { slug });
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);
  return null;
}
