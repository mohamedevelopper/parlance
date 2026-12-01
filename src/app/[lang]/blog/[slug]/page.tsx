import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { notFound } from 'next/navigation';

import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { ArticleCard } from '@/components/marketing/article-card';
import { ReadTracker } from '@/components/marketing/read-tracker';
import { Blocks } from '@/components/marketing/blocks';
import { ButtonLink, JsonLd } from '@/components/ui/primitives';
import { locales } from '@/config/locales';
import { articles, getArticle } from '@/content/blog';
import { ARTICLE_LOCALES, articleMinutes, relatedArticles } from '@/lib/blog';
import { fill, formatDate } from '@/lib/format';
import { localePath } from '@/lib/i18n';
import { loadPage } from '@/lib/page';
import { articleLd, buildMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return locales.flatMap((lang) => articles.map((a) => ({ lang, slug: a.slug })));
}

export async function generateMetadata({ params }: PageProps<'/[lang]/blog/[slug]'>) {
  const { locale } = await loadPage(params);
  const a = getArticle((await params).slug);
  if (!a) return {};
  return {
    ...buildMetadata({ locale, path: `/blog/${a.slug}`, title: a.title, description: a.description, type: 'article', publishedTime: a.published, modifiedTime: a.updated, availableIn: ARTICLE_LOCALES }),
    keywords: a.keywords,
  };
}

export default async function ArticlePage({ params }: PageProps<'/[lang]/blog/[slug]'>) {
  const { locale, dict } = await loadPage(params);
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const t = dict.learn.blog;
  const toc = a.body.filter((b) => b.type === 'h2');
  const related = relatedArticles(a);
  const ctaHref = a.cta === 'resources' ? '/resources' : `/apps/${a.cta}`;
  const ctaLabel = a.cta === 'resources' ? dict.nav.resources : a.cta === 'french' ? dict.nav.french : dict.nav.english;

  return (
    <>
      <Breadcrumbs
        locale={locale}
        homeLabel={dict.breadcrumbs.home}
        label={dict.breadcrumbs.label}
        items={[
          { name: dict.nav.blog, path: '/blog' },
          { name: a.title, path: `/blog/${a.slug}` },
        ]}
      />
      <article lang="en" dir="ltr" className="container-x pb-20 pt-10">
        <header className="mx-auto max-w-3xl">
          {locale !== 'en' && (
            <p lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className="mb-6 rounded-xl bg-surface-2 px-4 py-2.5 text-sm text-muted">
              {t.englishOnly}
            </p>
          )}
          <p className="eyebrow">{dict.learn.blog.categories[a.category]}</p>
          <h1 className="h-display mt-4 text-4xl sm:text-5xl">{a.title}</h1>
          <p className="mt-5 text-xl leading-relaxed text-muted">{a.description}</p>
          <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted" lang={locale}>
            <span>
              {t.by} <strong className="font-semibold text-text">{a.author}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="size-4" aria-hidden />
              <time dateTime={a.updated}>
                {a.updated === a.published ? dict.published : dict.updated} {formatDate(a.updated, locale)}
              </time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" aria-hidden />
              {fill(dict.readingTime, { n: articleMinutes(a) })}
            </span>
          </p>
        </header>

        <div className="mx-auto mt-12 grid max-w-6xl gap-12 lg:grid-cols-[1fr_15rem]">
          <div className="mx-auto w-full max-w-3xl lg:order-1">
            <Blocks blocks={a.body} locale={locale} />
          </div>
          {a.toc && toc.length > 0 && (
            <nav aria-label={dict.onThisPage} className="lg:order-2" lang={locale}>
              <div className="rounded-2xl border border-border bg-surface p-5 lg:sticky lg:top-24">
                <p className="text-sm font-bold text-text">{dict.onThisPage}</p>
                <ol className="mt-3 space-y-2 text-sm" lang="en">
                  {toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="text-muted hover:text-primary">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>
          )}
        </div>

        <aside lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className="mx-auto mt-16 max-w-3xl rounded-[1.5rem] bg-navy p-8 text-white">
          <p className="font-display text-2xl font-bold">{t.ctaTitle}</p>
          <p className="mt-2 text-slate-300">{dict.home.cta.text}</p>
          <ButtonLink href={localePath(locale, ctaHref)} className="mt-6">
            {ctaLabel}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
          </ButtonLink>
        </aside>
      </article>

      {related.length > 0 && (
        <section className="border-t border-border bg-surface-2/50 py-16">
          <div className="container-x">
            <h2 className="h-section text-2xl sm:text-3xl">{t.related}</h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <ArticleCard article={r} locale={locale} dict={dict} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <ReadTracker slug={a.slug} />
      <JsonLd data={articleLd({ title: a.title, description: a.description, url: localePath('en', `/blog/${a.slug}`), published: a.published, updated: a.updated, author: a.author, locale: 'en' })} />
    </>
  );
}
