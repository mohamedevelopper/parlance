'use client';
// Swipeable screenshot gallery: native scroll-snap (touch swipe), previous/next buttons and
// dot navigation for keyboard and screen-reader users.
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { PhoneFrame, cx } from '@/components/ui/primitives';

export function Gallery({ shots, labels }: { shots: { src: string; alt: string }[]; labels: { region: string; prev: string; next: string; goTo: string } }) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  const goTo = useCallback((i: number) => {
    const el = track.current?.children[i] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, []);

  useEffect(() => {
    const root = track.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
      },
      { root, threshold: 0.6 },
    );
    Array.from(root.children).forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <section aria-roledescription="carousel" aria-label={labels.region}>
      <ul ref={track} className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-[max(1rem,calc(50%-130px))] pb-4 pt-2">
        {shots.map((s, i) => (
          <li key={s.src} data-index={i} aria-roledescription="slide" aria-label={`${i + 1} / ${shots.length}`} className="w-[240px] shrink-0 snap-center sm:w-[260px]">
            <PhoneFrame src={s.src} alt={s.alt} className={cx('transition-transform duration-300', i === active ? 'scale-100' : 'scale-[0.94] opacity-80')} sizes="260px" />
            <p className="mt-4 text-center text-sm font-medium text-muted">{s.alt}</p>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-center gap-4">
        <button type="button" onClick={() => goTo(Math.max(0, active - 1))} aria-label={labels.prev} disabled={active === 0} className="flex size-10 items-center justify-center rounded-full border border-border bg-surface text-text disabled:opacity-40">
          <ChevronLeft className="size-5 rtl:rotate-180" aria-hidden />
        </button>
        <div className="flex">
          {shots.map((s, i) => (
            <button key={s.src} type="button" onClick={() => goTo(i)} aria-label={`${labels.goTo} ${i + 1}`} aria-current={i === active ? 'true' : undefined} className="flex h-6 min-w-6 items-center justify-center">
              <span aria-hidden className={cx('block h-2 rounded-full transition-[width,background-color] duration-200 ease-out', i === active ? 'w-6 bg-primary' : 'w-2 bg-border-strong')} />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => goTo(Math.min(shots.length - 1, active + 1))} aria-label={labels.next} disabled={active === shots.length - 1} className="flex size-10 items-center justify-center rounded-full border border-border bg-surface text-text disabled:opacity-40">
          <ChevronRight className="size-5 rtl:rotate-180" aria-hidden />
        </button>
      </div>
    </section>
  );
}
