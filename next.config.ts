import type { NextConfig } from "next";
import { withSentryConfig } from '@sentry/nextjs';
import supersededRedirects from './data/superseded-redirects.json';

const nextConfig: NextConfig = {
  // Osobny katalog buildu dla CI: drugi build z atrapą Notion (testy SSR list) obok zwykłego bez danych (test błędu pobierania).
  distDir: process.env.NEXT_DIST_DIR || '.next',
  cacheComponents: false,
  // Tylko WebP: AVIF w CI (sharp bez libheif) daje bledy optymalizatora i czerwone shardy UX.
  images: { formats: ['image/avif', 'image/webp'] },
  env: {
    // Tylko prawdziwe VERCEL_ENV — wcześniej fallback na NODE_ENV dawał „production” w każdym lokalnym/CI buildzie,
    // przez co testy na 127.0.0.1 raportowały do Sentry jako produkcja.
    NEXT_PUBLIC_VERCEL_ENV: process.env.VERCEL_ENV || '',
    NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA: process.env.VERCEL_GIT_COMMIT_SHA || '',
  },
  async redirects() {
    return [
      // Stare linki /?tab=... (dawniej searchParams w app/page.tsx — wymuszało dynamiczny render strony głównej).
      { source: '/', has: [{ type: 'query', key: 'tab', value: 'vin' }], destination: '/vin', permanent: false },
      { source: '/', has: [{ type: 'query', key: 'tab', value: 'modele' }], destination: '/modele', permanent: false },
      { source: '/', has: [{ type: 'query', key: 'tab', value: 'diy' }], destination: '/diy', permanent: false },
      { source: '/', has: [{ type: 'query', key: 'tab', value: 'diy_content' }], destination: '/diy', permanent: false },
      { source: '/', has: [{ type: 'query', key: 'tab', value: 'diycontent' }], destination: '/diy', permanent: false },
      { source: '/', has: [{ type: 'query', key: 'tab', value: 'usterki' }], destination: '/usterki', permanent: false },
      { source: '/', has: [{ type: 'query', key: 'tab', value: 'kody' }], destination: '/kody-obd', permanent: false },
      { source: '/', has: [{ type: 'query', key: 'tab', value: 'schematy' }], destination: '/schematy', permanent: false },
      { source: '/', has: [{ type: 'query', key: 'tab', value: '(?<tab>.+)' }], destination: '/baza?tab=:tab', permanent: false },
      { source: '/tips', destination: '/porady-wlasciciela', permanent: true },
      // Audyt pkt 4: Eksploatacja + Polecane połączone w katalog części — stare adresy żyją jako przekierowania.
      { source: '/eksploatacja', destination: '/katalog-czesci', permanent: true },
      { source: '/polecane', destination: '/katalog-czesci', permanent: true },
      { source: '/baza/problemy-z-rozrusznikiem-gmt400', destination: '/baza/rozrusznik-klika-i-nie-kreci-kreci-wolno-albo-nie-wylacza-sie-diagnostyka-spadko', permanent: true },
      { source: '/baza/3fad7bf1c1398100b7e0cd224833baf9', destination: '/baza/rozrusznik-klika-i-nie-kreci-kreci-wolno-albo-nie-wylacza-sie-diagnostyka-spadko', permanent: true },
      { source: '/baza/3fad7bf1-c139-8100-b7e0-cd224833baf9', destination: '/baza/rozrusznik-klika-i-nie-kreci-kreci-wolno-albo-nie-wylacza-sie-diagnostyka-spadko', permanent: true },
      ...supersededRedirects,
    ];
  },
  async headers() {
    return [
      { source: '/:path*', headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        // Tylko raportowanie — nic nie blokuje; zbieramy naruszenia w konsoli przed ewentualnym wymuszeniem CSP.
        { key: 'Content-Security-Policy-Report-Only', value: [
          "default-src 'self'",
          "script-src 'self' 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' https://www.googletagmanager.com https://www.clarity.ms https://va.vercel-scripts.com",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "font-src 'self' data: https://fonts.gstatic.com",
          "img-src 'self' data: blob: https:",
          "connect-src 'self' https://*.sentry.io https://*.ingest.sentry.io https://www.google-analytics.com https://www.googletagmanager.com https://www.clarity.ms https://va.vercel-scripts.com",
          "worker-src 'self' blob:",
          "form-action 'self' https://buttondown.com",
          "frame-ancestors 'self'",
          "object-src 'none'",
          "base-uri 'self'",
        ].join('; ') },
      ] },
      { source: '/sw.js', headers: [
        { key: 'Content-Type', value: 'application/javascript; charset=utf-8' },
        { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
        { key: 'Service-Worker-Allowed', value: '/' },
      ] },
      { source: '/manifest.json', headers: [{ key: 'Content-Type', value: 'application/manifest+json; charset=utf-8' }] },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withSentryConfig(nextConfig, {
  org: 'gmt400',
  project: 'gmt400-app',
  silent: true,
  sourcemaps: { disable: true },
});
