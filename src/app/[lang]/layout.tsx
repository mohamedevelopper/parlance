import '../globals.css';

import type { Metadata, Viewport } from 'next';
import { Inter, Manrope, Noto_Sans_Arabic } from 'next/font/google';
import { notFound } from 'next/navigation';

import { Analytics } from '@/components/layout/analytics';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { THEME_SCRIPT } from '@/components/layout/theme-toggle';
import { ScrollProgress, CardSpotlight, SmoothScroll } from '@/components/ui/motion';
import { JsonLd } from '@/components/ui/primitives';
import { isLocale, localeInfo, locales } from '@/config/locales';
import { mainNav } from '@/config/navigation';
import { site } from '@/config/site';
import { getDictionary } from '@/dictionaries';
import { localePath } from '@/lib/i18n';
import { organizationLd, websiteLd } from '@/lib/seo';

const inter = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-inter', display: 'swap' });
const manrope = Manrope({ subsets: ['latin', 'latin-ext'], variable: '--font-manrope', display: 'swap' });
const arabic = Noto_Sans_Arabic({ subsets: ['arabic'], variable: '--font-arabic', display: 'swap' });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: '#04070f',
};

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.name} — ${site.slogan}`, template: `%s – ${site.titleSuffix}` },
    description: dict.meta.siteDescription,
    applicationName: site.name,
    formatDetection: { telephone: false },
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } } : {}),
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <html lang={lang} dir={localeInfo[lang].dir} suppressHydrationWarning className={`dark ${inter.variable} ${manrope.variable} ${arabic.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen) add attributes to <body> before React loads. */}
      <body className="flex min-h-dvh flex-col" suppressHydrationWarning>
        <ScrollProgress />
        <SmoothScroll />
        <CardSpotlight />
        <div aria-hidden className="ambient">
          <span className="a1" />
          <span className="a2" />
          <span className="a3" />
        </div>
        <div aria-hidden className="grain" />
        <Header
          locale={lang}
          labels={{
            siteName: site.name,
            links: mainNav.map((n) => ({ href: n.href, label: dict.nav[n.label] })),
            download: dict.header.download,
            openMenu: dict.header.openMenu,
            closeMenu: dict.header.closeMenu,
            language: dict.header.language,
            theme: dict.header.theme,
            themeLight: dict.header.themeLight,
            themeDark: dict.header.themeDark,
            themeSystem: dict.header.themeSystem,
            mainNav: dict.header.mainNav,
            skip: dict.skipToContent,
          }}
        />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer locale={lang} dict={dict} />
        <Analytics labels={dict.cookieBanner} cookiesHref={localePath(lang, '/cookies')} />
        <JsonLd data={[organizationLd(), websiteLd(lang)]} />
      </body>
    </html>
  );
}
