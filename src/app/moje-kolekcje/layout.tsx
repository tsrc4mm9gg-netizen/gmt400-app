import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Kolekcje są osobiste i zapisane tylko w przeglądarce użytkownika,
// dlatego strona ma noindex i nie trafia do sitemap.
export const metadata: Metadata = {
  title: 'Moje kolekcje',
  description: 'Zapisane materiały i kolekcje przechowywane lokalnie w tej przeglądarce.',
  alternates: { canonical: 'https://www.gmt400.pl/moje-kolekcje' },
  robots: { index: false, follow: true },
};

export default function MojeKolekcjeLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
