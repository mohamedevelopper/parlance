'use client';
// Select a CEFR level to see what you can do at that level and what PARLANCE covers.
import { ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import { Badge, cx } from '@/components/ui/primitives';

export type LevelView = { code: string; name: string; summary: string; can: string[]; availability: 'available' | 'planned' | 'none'; availabilityLabel: string; href: string };

export function LevelExplorer({ levels, labels }: { levels: LevelView[]; labels: { select: string; canDo: string; inApp: string; more: string } }) {
  const [active, setActive] = useState(0);
  const lv = levels[active];
  return (
    <div>
      <div role="tablist" aria-label={labels.select} className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {levels.map((l, i) => (
          <button
            key={l.code}
            type="button"
            role="tab"
            id={`level-tab-${l.code}`}
            aria-selected={i === active}
            aria-controls="level-panel"
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                const dir = (e.key === 'ArrowRight') !== (document.dir === 'rtl') ? 1 : -1;
                const n = (i + dir + levels.length) % levels.length;
                setActive(n);
                document.getElementById(`level-tab-${levels[n].code}`)?.focus();
              }
            }}
            tabIndex={i === active ? 0 : -1}
            className={cx(
              'flex min-w-24 flex-1 flex-col items-start rounded-2xl border px-4 py-3 text-start transition-[color,background-color,border-color,box-shadow] duration-200 ease-out',
              i === active ? 'border-primary bg-primary text-white shadow-md' : 'border-border bg-surface text-text hover:border-border-strong',
            )}>
            <span className="font-display text-xl font-extrabold">{l.code}</span>
            <span className={cx('text-xs font-medium', i === active ? 'text-white' : 'text-muted')}>{l.name}</span>
          </button>
        ))}
      </div>

      <div id="level-panel" role="tabpanel" aria-labelledby={`level-tab-${lv.code}`} className="card mt-5 grid gap-8 p-6 sm:p-8 md:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="font-display text-5xl font-extrabold text-primary">{lv.code}</p>
          <p className="mt-1 font-display text-xl font-bold">{lv.name}</p>
          <p className="mt-4 leading-relaxed text-muted">{lv.summary}</p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-text">{labels.inApp}:</span>
            <Badge tone={lv.availability === 'available' ? 'success' : lv.availability === 'planned' ? 'primary' : 'muted'}>{lv.availabilityLabel}</Badge>
          </div>
          <Link href={lv.href} className="mt-6 inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
            {labels.more}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
          </Link>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-muted">{labels.canDo}</p>
          <ul className="mt-4 space-y-3">
            {lv.can.map((c) => (
              <li key={c} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success-soft">
                  <Check className="size-3.5 text-success" aria-hidden />
                </span>
                <span className="text-text">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
