'use client';
// Light / dark / system theme. Dark is the default look of the site. The choice is kept in localStorage ("parlance-theme") and
// applied before paint by THEME_SCRIPT in the root layout, so there is no flash.
import { Monitor, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

import { cx } from '@/components/ui/primitives';

type Mode = 'light' | 'dark' | 'system';
const KEY = 'parlance-theme';

export const THEME_SCRIPT = `(function(){try{var m=localStorage.getItem('${KEY}');var d=!m||m==='dark'||(m==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

function apply(mode: Mode) {
  const dark = mode === 'dark' || (mode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
}

export function ThemeToggle({ labels }: { labels: { theme: string; light: string; dark: string; system: string } }) {
  const [mode, setMode] = useState<Mode>('dark');

  useEffect(() => {
    let saved: Mode = 'dark';
    try {
      const v = localStorage.getItem(KEY);
      if (v === 'light' || v === 'dark' || v === 'system') saved = v;
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from storage after hydration
    setMode(saved);
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      try {
        const v = localStorage.getItem(KEY);
        if (v === 'system') apply('system');
      } catch {}
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const choose = (m: Mode) => {
    setMode(m);
    try {
      localStorage.setItem(KEY, m);
    } catch {}
    apply(m);
  };

  const options: { m: Mode; label: string; Icon: typeof Sun }[] = [
    { m: 'light', label: labels.light, Icon: Sun },
    { m: 'dark', label: labels.dark, Icon: Moon },
    { m: 'system', label: labels.system, Icon: Monitor },
  ];

  return (
    <div role="radiogroup" aria-label={labels.theme} className="inline-flex items-center rounded-full border border-border bg-surface p-0.5">
      {options.map(({ m, label, Icon }) => (
        <button
          key={m}
          type="button"
          role="radio"
          aria-checked={mode === m}
          aria-label={label}
          title={label}
          onClick={() => choose(m)}
          className={cx('inline-flex size-9 items-center justify-center rounded-full transition-colors', mode === m ? 'bg-primary-soft text-primary' : 'text-muted hover:text-text')}>
          <Icon className="size-4" aria-hidden />
        </button>
      ))}
    </div>
  );
}
