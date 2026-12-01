// Locale routing: every page lives under /en, /fr or /ar. A request without a locale is
// redirected to the visitor's preferred language (Accept-Language), English by default.
import { NextResponse, type NextRequest } from 'next/server';

import { isLocale } from '@/config/locales';
import { negotiateLocale } from '@/lib/i18n';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split('/')[1] ?? '';
  if (isLocale(first)) return;

  const url = request.nextUrl.clone();
  // The mobile app links to /privacy.html (its policy is in French): keep that link working.
  if (pathname === '/privacy.html') {
    url.pathname = '/fr/privacy';
    return NextResponse.redirect(url, 308);
  }
  const locale = negotiateLocale(request.headers.get('accept-language'));
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, API routes and any file with an extension (icons, app-ads.txt,
  // robots.txt, sitemap.xml, images…), except /privacy.html handled above.
  matcher: ['/((?!_next|api|.*\\.(?!html$)[a-zA-Z0-9]+$).*)', '/privacy.html'],
};
