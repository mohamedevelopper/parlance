// Header and footer links. Labels come from the dictionary key named in `label`.
import type { Dictionary } from '@/dictionaries/types';

type NavKey = keyof Dictionary['nav'];

export const mainNav: { href: string; label: NavKey }[] = [
  { href: '/', label: 'home' },
  { href: '/languages', label: 'languages' },
  { href: '/methodology', label: 'methodology' },
  { href: '/features', label: 'features' },
  { href: '/blog', label: 'blog' },
  { href: '/about', label: 'about' },
];

export const footerNav: { title: keyof Dictionary['footer']['groups']; links: { href: string; label: NavKey }[] }[] = [
  {
    title: 'products',
    links: [
      { href: '/apps/french', label: 'french' },
      { href: '/apps/english', label: 'english' },
      { href: '/languages', label: 'languages' },
      { href: '/download', label: 'download' },
    ],
  },
  {
    title: 'learn',
    links: [
      { href: '/methodology', label: 'methodology' },
      { href: '/features', label: 'features' },
      { href: '/demo', label: 'demo' },
      { href: '/levels', label: 'levels' },
      { href: '/resources', label: 'resources' },
      { href: '/blog', label: 'blog' },
    ],
  },
  {
    title: 'company',
    links: [
      { href: '/about', label: 'about' },
      { href: '/contact', label: 'contact' },
      { href: '/support', label: 'support' },
    ],
  },
  {
    title: 'legal',
    links: [
      { href: '/privacy', label: 'privacy' },
      { href: '/terms', label: 'terms' },
      { href: '/cookies', label: 'cookies' },
    ],
  },
];
