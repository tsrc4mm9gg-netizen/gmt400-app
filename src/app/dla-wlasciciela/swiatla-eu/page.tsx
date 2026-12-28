import type { Metadata } from 'next';
import { getGuide } from '../../../lib/guides';
import GuideView from '../GuideView';

const guide = getGuide('swiatla-eu')!;
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: guide.seoTitle ?? guide.title,
  description: guide.seoDescription ?? guide.description,
  openGraph: { type: 'article', locale: 'pl_PL', siteName: 'GMT400', title: guide.seoTitle ?? guide.title, description: guide.seoDescription ?? guide.description, url: 'https://www.gmt400.pl/dla-wlasciciela/swiatla-eu' },
  alternates: { canonical: 'https://www.gmt400.pl/dla-wlasciciela/swiatla-eu' },
}, { path: '/dla-wlasciciela/swiatla-eu', type: 'article' });
export default function Page() { return <GuideView guide={guide} />; }
