import type { Metadata } from 'next';
import SearchPage from './SearchPage';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({ title: 'Szukaj w bazie wiedzy', robots: { index: false, follow: true } }, { path: '/szukaj', type: 'website' });
export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const params = await searchParams;
  const query = typeof params.q === 'string' ? params.q.slice(0, 120) : '';
  return <SearchPage query={query} />;
}
