import { articles } from '@/content/blog';
import type { Article, Block } from '@/types/content';

import { countWords, readingMinutes } from './format';
import { plain } from './inline';

function blockText(b: Block): string {
  switch (b.type) {
    case 'h2':
    case 'h3':
    case 'p':
    case 'tip':
    case 'quote':
      return ('title' in b && b.title ? b.title + ' ' : '') + b.text;
    case 'ul':
    case 'ol':
      return b.items.join(' ');
    case 'examples':
      return b.items.map((i) => `${i.text} ${i.note ?? ''}`).join(' ');
    case 'table':
      return [...b.head, ...b.rows.flat()].join(' ');
  }
}

export const articleMinutes = (a: Article) => readingMinutes(countWords(plain(a.body.map(blockText).join(' '))));

export const relatedArticles = (a: Article) =>
  a.related.map((s) => articles.find((x) => x.slug === s)).filter((x): x is Article => !!x).slice(0, 3);

/** Articles are written in English for now. */
export const ARTICLE_LOCALES = ['en'] as const;
