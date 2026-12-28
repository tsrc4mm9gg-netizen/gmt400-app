import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = 'Czy ta część pasuje? — zamienność części';
const description = 'Sprawdź zamienność elementów GMT400 na podstawie opublikowanych tabel Encyklopedii (wpisy 01–05). Każda odpowiedź zachowuje status źródła i wskazuje wpis w bazie wiedzy.';
const url = 'https://www.gmt400.pl/narzedzia/czy-ta-czesc-pasuje';

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: 'website', locale: 'pl_PL', siteName: 'GMT400', title, description, url },
  twitter: { card: 'summary', title, description },
}, { path: '/narzedzia/czy-ta-czesc-pasuje', type: 'website' });

export default function CzyTaCzescPasujeLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
