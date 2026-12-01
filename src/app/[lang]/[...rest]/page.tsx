// Any unknown path under a locale renders the localized 404 page.
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return [{ lang: 'en', rest: ['__not-found'] }];
}

export default function CatchAll() {
  notFound();
}
