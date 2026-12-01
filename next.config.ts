import type { NextConfig } from 'next';

import { GOOGLE_TAG_ID } from './src/config/google-tag';

const isDev = process.env.NODE_ENV !== 'production';
const ga = !!GOOGLE_TAG_ID;

// Content Security Policy. Inline scripts are allowed because the theme script and Next.js
// hydration data are inline and pages are statically generated (nonces would force dynamic
// rendering). Everything else is restricted to this origin, plus Google Analytics when enabled.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}${ga ? ' https://www.googletagmanager.com' : ''} https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${ga ? ' https://www.google-analytics.com https://www.googletagmanager.com' : ''}`,
  "font-src 'self'",
  `connect-src 'self'${ga ? ' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com' : ''} https://vitals.vercel-insights.com${isDev ? ' ws:' : ''}`,
  "media-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // Microphone is allowed for this origin only (pronunciation practice asks first).
  { key: 'Permissions-Policy', value: 'camera=(), geolocation=(), microphone=(self), payment=(), usb=(), interest-cohort=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: { formats: ['image/avif', 'image/webp'] },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/app-ads.txt', headers: [{ key: 'Content-Type', value: 'text/plain; charset=utf-8' }] },
    ];
  },
  async redirects() {
    // Canonical host is parlancego.com (non-www).
    return [{ source: '/:path*', has: [{ type: 'host', value: 'www.parlancego.com' }], destination: 'https://parlancego.com/:path*', permanent: true }];
  },
};

export default nextConfig;
