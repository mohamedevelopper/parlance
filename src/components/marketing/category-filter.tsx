'use client';
// Filters a server-rendered list by category without leaving the page.
import { useState, type ReactNode } from 'react';

import { cx } from '@/components/ui/primitives';

export function CategoryFilter({ allLabel, label, categories, items }: { allLabel: string; label: string; categories: { key: string; label: string }[]; items: { category: string; node: ReactNode; key: string }[] }) {
  const [active, setActive] = useState<string | null>(null);
  const shown = items.filter((i) => !active || i.category === active);
  const chips = [{ key: null as string | null, label: allLabel }, ...categories.filter((c) => items.some((i) => i.category === c.key))];
  return (
    <>
      <div role="group" aria-label={label} className="mb-10 flex flex-wrap gap-2">
        {chips.map((c) => (
          <button
            key={c.key ?? 'all'}
            type="button"
            aria-pressed={active === c.key}
            onClick={() => setActive(c.key)}
            className={cx('rounded-full border px-4 py-2 text-sm font-semibold transition-colors', active === c.key ? 'border-primary bg-primary text-white' : 'border-border bg-surface text-muted hover:text-text')}>
            {c.label}
          </button>
        ))}
      </div>
      <ul className="tones grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((i) => (
          <li key={i.key}>{i.node}</li>
        ))}
      </ul>
    </>
  );
}
