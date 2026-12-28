import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = 'Kody RPO — dekoder wyposażenia GMT400';
const description = 'Sprawdź znaczenie kodów RPO z naklejki SPID, wyszukuj wyposażenie i porównuj zastosowanie z dokumentami GM dla modelu i rocznika.';
const url = 'https://www.gmt400.pl/narzedzia/rpo';

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: 'website', locale: 'pl_PL', siteName: 'GMT400', title, description, url, images: ['/opengraph-image'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
}, { path: '/narzedzia/rpo', type: 'website' });

export default function RpoLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
