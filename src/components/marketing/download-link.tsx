'use client';
import { Apple, Play } from 'lucide-react';

import { buttonClass } from '@/components/ui/primitives';
import { track } from '@/lib/analytics';

export function DownloadLink({ href, store, app, label }: { href: string; store: 'android' | 'ios'; app: string; label: string }) {
  const Icon = store === 'ios' ? Apple : Play;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" onClick={() => track('download_click', { store, app })} className={buttonClass('dark', 'lg')}>
      <Icon className="size-5" aria-hidden />
      {label}
    </a>
  );
}
