// Renders structured article blocks (src/types/content.ts).
import { Lightbulb } from 'lucide-react';

import type { Locale } from '@/config/locales';
import { Inline } from '@/lib/inline';
import type { Block } from '@/types/content';

export function Blocks({ blocks, locale }: { blocks: Block[]; locale: Locale }) {
  return (
    <div className="rich space-y-6 text-md leading-[1.8] text-text">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'h2':
            return (
              <h2 key={i} id={b.id} className="h-section !mt-14 text-2xl sm:text-3xl">
                {b.text}
              </h2>
            );
          case 'h3':
            return (
              <h3 key={i} className="!mt-10 font-display text-xl font-bold">
                {b.text}
              </h3>
            );
          case 'p':
            return (
              <p key={i}>
                <Inline text={b.text} locale={locale} />
              </p>
            );
          case 'ul':
          case 'ol': {
            const List = b.type === 'ul' ? 'ul' : 'ol';
            return (
              <List key={i} className={b.type === 'ul' ? 'list-disc space-y-2 ps-6 marker:text-primary' : 'list-decimal space-y-2 ps-6 marker:font-semibold marker:text-primary'}>
                {b.items.map((it, j) => (
                  <li key={j} className="ps-1">
                    <Inline text={it} locale={locale} />
                  </li>
                ))}
              </List>
            );
          }
          case 'tip':
            return (
              <aside key={i} className="flex gap-4 rounded-2xl border border-primary/20 bg-primary-soft p-5">
                <Lightbulb className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                <div>
                  {b.title && <p className="font-display font-bold text-text">{b.title}</p>}
                  <p className="text-base leading-relaxed">
                    <Inline text={b.text} locale={locale} />
                  </p>
                </div>
              </aside>
            );
          case 'examples':
            return (
              <ul key={i} className="space-y-2.5 rounded-2xl border border-border bg-surface p-5">
                {b.items.map((it, j) => (
                  <li key={j} className="border-s-2 border-primary/40 ps-4">
                    <span className="font-medium">
                      <Inline text={it.text} locale={locale} />
                    </span>
                    {it.note && (
                      <span className="block text-sm2 text-muted">
                        <Inline text={it.note} locale={locale} />
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            );
          case 'table':
            return (
              <div key={i} className="overflow-x-auto rounded-2xl border border-border">
                <table className="w-full min-w-[32rem] border-collapse text-start text-sm2">
                  <thead className="bg-surface-2">
                    <tr>
                      {b.head.map((h, j) => (
                        <th key={j} scope="col" className="px-4 py-3 text-start font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-surface">
                    {b.rows.map((r, j) => (
                      <tr key={j}>
                        {r.map((c, k) => (
                          <td key={k} className="px-4 py-3 align-top">
                            <Inline text={c} locale={locale} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case 'quote':
            return (
              <blockquote key={i} className="border-s-4 border-primary ps-5 font-display text-xl font-semibold italic text-text">
                <Inline text={b.text} locale={locale} />
              </blockquote>
            );
        }
      })}
    </div>
  );
}
