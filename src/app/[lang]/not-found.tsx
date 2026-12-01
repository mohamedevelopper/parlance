import { Home } from 'lucide-react';

import { ButtonLink } from '@/components/ui/primitives';
import { defaultLocale, isLocale } from '@/config/locales';
import { getDictionary } from '@/dictionaries';
import { localePath } from '@/lib/i18n';
import { lang as rootLang } from 'next/root-params';

export default async function NotFound() {
  const value = await rootLang();
  const locale = value && isLocale(value) ? value : defaultLocale;
  const dict = await getDictionary(locale);
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-display text-7xl font-extrabold text-primary sm:text-8xl">404</p>
      <h1 className="h-section mt-6 text-3xl sm:text-4xl">{dict.notFound.title}</h1>
      <p className="mt-4 max-w-md text-lg text-muted">{dict.notFound.text}</p>
      <ButtonLink href={localePath(locale, '/')} className="mt-8">
        <Home className="size-4" aria-hidden />
        {dict.actions.backHome}
      </ButtonLink>
    </section>
  );
}
