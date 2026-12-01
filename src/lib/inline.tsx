// Renders the small inline syntax used in content strings: **bold**, *italic*, `code`, [text](href).
// Internal links (starting with "/") get the current locale prefix.
import Link from 'next/link';
import type { ReactNode } from 'react';

import type { Locale } from '@/config/locales';

import { localePath } from './i18n';

const TOKEN = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

export function Inline({ text, locale }: { text: string; locale: Locale }): ReactNode {
  const parts = text.split(TOKEN).filter((p) => p !== '');
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>;
    if (part.startsWith('`') && part.endsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      if (href.startsWith('/')) return <Link key={i} href={localePath(locale, href)}>{label}</Link>;
      return (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

/** Plain text of a formatted string (for word counts and descriptions). */
export const plain = (text: string) => text.replace(/\*\*|`|\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
