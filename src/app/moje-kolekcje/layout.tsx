import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Kolekcje są osobiste i zapisane tylko w przeglądarce użytkownika,
// dlatego strona ma noindex i nie trafia do sitemap.
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Moje kolekcje',
  description: 'Zapisane materiały i kolekcje przechowywane lokalnie w tej przeglądarce.',
  alternates: { canonical: 'https://www.gmt400.pl/moje-kolekcje' },
  robots: { index: false, follow: true },
}, { path: '/moje-kolekcje', type: 'website' });

export default function MojeKolekcjeLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
