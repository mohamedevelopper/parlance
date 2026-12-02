import { Clock } from 'lucide-react';
import Link from 'next/link';

import type { Locale } from '@/config/locales';
import type { Dictionary } from '@/dictionaries/types';
import { articleMinutes } from '@/lib/blog';
import { fill } from '@/lib/format';
import { localePath } from '@/lib/i18n';
import type { Article } from '@/types/content';

export function ArticleCard({ article, locale, dict }: { article: Article; locale: Locale; dict: Dictionary }) {
  return (
    <article className="card lift group relative flex h-full flex-col p-6">
      <p className="text-tone inline-flex w-fit items-center gap-2 text-sm font-semibold"><span aria-hidden className="size-2 rounded-full bg-current shadow-[0_0_10px_currentColor]" />{dict.learn.blog.categories[article.category]}</p>
      <h3 className="mt-3 font-display text-xl font-bold leading-snug text-text" lang="en">
        <Link href={localePath(locale, `/blog/${article.slug}`)} className="after:absolute after:inset-0 group-hover:text-(--tone)">
          <span className="relative">{article.title}</span>
        </Link>
      </h3>
      <p className="mt-3 line-clamp-3 text-sm2 leading-relaxed text-muted" lang="en">
        {article.description}
      </p>
      <p className="mt-auto flex items-center gap-1.5 pt-5 text-sm text-muted">
        <Clock className="size-4" aria-hidden />
        {fill(dict.readingTime, { n: articleMinutes(article) })}
      </p>
    </article>
  );
}
