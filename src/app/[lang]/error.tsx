'use client';
// Error boundary. Client component: the locale is read from the URL to pick the message.
import { RotateCcw } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { buttonClass } from '@/components/ui/primitives';

const TEXT = {
  en: { title: 'Something went wrong', text: 'An unexpected error occurred while loading this page.', retry: 'Try again', home: 'Back to home' },
  fr: { title: 'Une erreur est survenue', text: 'Une erreur inattendue s’est produite pendant le chargement de cette page.', retry: 'Réessayer', home: 'Retour à l’accueil' },
  ar: { title: 'حدث خطأ ما', text: 'وقع خطأ غير متوقع أثناء تحميل هذه الصفحة.', retry: 'إعادة المحاولة', home: 'العودة إلى الصفحة الرئيسية' },
} as const;

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const seg = usePathname().split('/')[1] as keyof typeof TEXT;
  const locale = seg in TEXT ? seg : 'en';
  const t = TEXT[locale];
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <h1 className="h-section text-3xl sm:text-4xl">{t.title}</h1>
      <p className="mt-4 max-w-md text-lg text-muted">{t.text}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className={buttonClass('primary')}>
          <RotateCcw className="size-4" aria-hidden />
          {t.retry}
        </button>
        <Link href={`/${locale}`} className={buttonClass('secondary')}>
          {t.home}
        </Link>
      </div>
    </section>
  );
}
