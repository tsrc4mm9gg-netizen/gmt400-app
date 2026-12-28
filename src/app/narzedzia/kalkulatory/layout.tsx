import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = 'Kalkulator opon — czy większe opony zmienią prędkość';
const description = 'Porównaj obecne opony z planowanymi i sprawdź, jak zmieni się rzeczywista prędkość oraz efektywne przełożenie osi.';
const url = 'https://www.gmt400.pl/narzedzia/kalkulatory';

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: 'website', locale: 'pl_PL', siteName: 'GMT400', title, description, url },
  twitter: { card: 'summary', title, description },
}, { path: '/narzedzia/kalkulatory', type: 'website' });

export default function KalkulatoryLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
