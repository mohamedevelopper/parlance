import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { ArticleCard } from '@/components/marketing/article-card';
import { CategoryFilter } from '@/components/marketing/category-filter';
import { PageHero } from '@/components/ui/primitives';
import { articles } from '@/content/blog';
import { loadPage } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/blog'>) {
  const { locale, dict } = await loadPage(params);
  return buildMetadata({ locale, path: '/blog', title: dict.learn.blog.meta.title, description: dict.learn.blog.meta.description });
}

export default async function BlogPage({ params }: PageProps<'/[lang]/blog'>) {
  const { locale, dict } = await loadPage(params);
  const t = dict.learn.blog;
  return (
    <>
      <Breadcrumbs locale={locale} homeLabel={dict.breadcrumbs.home} label={dict.breadcrumbs.label} items={[{ name: dict.nav.blog, path: '/blog' }]} />
      <PageHero eyebrow={dict.nav.blog} title={t.title} text={t.intro}>
        {locale !== 'en' && <p className="mt-4 text-sm text-muted">{t.englishOnly}</p>}
      </PageHero>
      <section className="container-x py-14 sm:py-20">
        <CategoryFilter
          allLabel={t.all}
          label={t.category}
          categories={Object.entries(t.categories).map(([key, label]) => ({ key, label }))}
          items={articles.map((a) => ({ key: a.slug, category: a.category, node: <ArticleCard article={a} locale={locale} dict={dict} /> }))}
        />
      </section>
    </>
  );
}
