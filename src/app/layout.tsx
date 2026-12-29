import Script from "next/script";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./header-reflow.css";
import VehicleProfileProvider from "./VehicleProfileProvider";
import BackToTop from './ui/BackToTop';
import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";
import { ModelSelectionProvider } from "./ModelSelectionContext";
import MobileTabBar from "./MobileTabBar";
import ServiceWorkerRegister from "./pwa/ServiceWorkerRegister";
import IosInstallHint from "./pwa/IosInstallHint";
import GoogleAnalytics from "./analytics/GoogleAnalytics";
import { shouldRenderAnalytics } from "../lib/analytics.mjs";
import { shouldEnableGaConsent } from "../lib/ga-consent.mjs";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.gmt400.pl"),
  title: {
    default: "GMT400 Encyklopedia",
    template: "%s | GMT400",
  },
  description: "Baza wiedzy dla właścicieli Chevrolet C/K, Tahoe, Suburban i GMC (1988–2000)",
  manifest: "/manifest.json",
  applicationName: "GMT400",
  appleWebApp: { capable: true, title: "GMT400", statusBarStyle: "black-translucent" },
  formatDetection: { telephone: false },
  verification: { google: "CRZKB8K1Wy3Y3PttqCWtCLdWWyzEee7T7wqLE8z_Trc" },
  other: { "apple-mobile-web-app-capable": "yes" },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: "GMT400",
    title: "GMT400 Encyklopedia",
    description: "Baza wiedzy dla właścicieli Chevrolet C/K, Tahoe, Suburban i GMC (1988–2000)",
    url: "/",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "GMT400 Encyklopedia" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "GMT400 Encyklopedia" }],
    title: "GMT400 Encyklopedia",
    description: "Baza wiedzy dla właścicieli Chevrolet C/K, Tahoe, Suburban i GMC (1988–2000)",
  },
};

export const viewport: Viewport = {
  themeColor: "#081426",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const renderAnalytics = shouldRenderAnalytics(process.env.NEXT_PUBLIC_DISABLE_ANALYTICS);
  const enableGaConsent = shouldEnableGaConsent({
    disableFlag: process.env.NEXT_PUBLIC_DISABLE_ANALYTICS,
    testModeFlag: process.env.NEXT_PUBLIC_GA_TEST_MODE,
    nodeEnv: process.env.NODE_ENV,
    isTestEnv: Boolean(
      process.env.VITEST || process.env.PLAYWRIGHT_TEST || process.env.NODE_TEST_CONTEXT,
    ),
  });
  return (
    <html lang="pl">
      <body className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col antialiased`}>
        {renderAnalytics && (
          <>
            <Script id="vercel-va-init" strategy="afterInteractive">
              {`window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };`}
            </Script>
            <Script id="vercel-va-script" src="/_vercel/insights/script.js" strategy="afterInteractive" />
          </>
        )}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-silver-600 focus:px-4 focus:py-2 focus:font-semibold focus:text-neutral-950"
        >
          Przejdź do treści
        </a>
        <ModelSelectionProvider>
          <SiteHeader />
          <div className="flex-1">
            <main id="main-content" tabIndex={-1} className="outline-none">
              <VehicleProfileProvider>{children}</VehicleProfileProvider>
            </main>
          </div>
          <SiteFooter showCookieSettings={enableGaConsent} />
          <BackToTop />
          <MobileTabBar />
          <IosInstallHint />
          <GoogleAnalytics
            enabled={enableGaConsent}
            measurementId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}
            clarityProjectId={process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID}
          />
          <ServiceWorkerRegister />
        </ModelSelectionProvider>
      </body>
    </html>
  );
}
