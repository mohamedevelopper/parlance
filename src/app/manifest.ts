// Web app manifest: name, icons and colours used when the site is added to a home screen.
import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'PARLANCE — Learn a language, live the conversation',
    short_name: 'PARLANCE',
    description: 'Learn French through real-life conversations: lessons, dialogues, verbs and speaking practice. Free mobile app for Android and iPhone.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#f8fafc',
    theme_color: '#1257d8',
    categories: ['education'],
    lang: 'en',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    related_applications: [{ platform: 'play', url: 'https://play.google.com/store/apps/details?id=com.parlancego.app', id: 'com.parlancego.app' }],
  };
}
