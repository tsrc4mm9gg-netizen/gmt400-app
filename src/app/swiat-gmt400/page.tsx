import type { Metadata } from 'next';
import Link from 'next/link';
import { stories, storyCategories } from '../../lib/gmt400-stories';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({ title: 'Świat GMT400 — historie i ciekawostki', description: 'Polskie opracowania: historia, design i historie właścicieli GMT400. Każdy tekst ze źródłem.', alternates: { canonical: 'https://www.gmt400.pl/swiat-gmt400' } }, { path: '/swiat-gmt400', type: 'website' });
const linkStyle = 'inline-flex min-h-11 items-center rounded px-2 text-silver-300 underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver-500';
export default function StoriesPage() {
  return <div className="min-h-screen bg-neutral-950 px-5 py-8 pb-28 text-white"><div className="mx-auto max-w-5xl">
    <Link href="/" className={linkStyle}>Wróć do encyklopedii</Link>
    <header className="my-8 max-w-3xl"><p className="text-sm uppercase tracking-widest text-silver-300">Czytelnia pasjonatów</p><h1 className="mt-3 text-4xl font-semibold">Świat GMT400</h1><p className="mt-4 text-lg leading-8 text-neutral-300">Poznaj samochody od innej strony: ich projekt, ludzi i historie. Krótkie opracowania po polsku z odnośnikami do oryginalnych publikacji.</p></header>
    <nav aria-label="Kategorie czytelni"><ul className="mb-8 flex flex-wrap gap-3">{storyCategories.map(category => <li key={category.id}><a href={'#' + category.id} className={linkStyle}>{category.title}</a></li>)}</ul></nav>
    {storyCategories.map(category => <section key={category.id} id={category.id} aria-labelledby={category.id + '-title'} className="mb-10 scroll-mt-8"><h2 id={category.id + '-title'} className="mb-4 text-2xl font-semibold">{category.title}</h2><ul className="grid gap-5 md:grid-cols-2">{stories.filter(story => story.category === category.id).map(story => <li key={story.slug}><article className="h-full rounded-xl border border-neutral-700 bg-neutral-900 p-5"><p className="text-xs uppercase tracking-wide text-neutral-300">Opracowanie po polsku · {story.sourcePublisher}</p><h3 className="mt-3 text-xl font-semibold"><Link href={'/swiat-gmt400/' + story.slug} className={linkStyle}>{story.title}</Link></h3><p className="mt-3 leading-7 text-neutral-300">{story.description}</p></article></li>)}</ul></section>)}
    <aside aria-labelledby="editorial-policy" className="rounded-xl border border-neutral-700 p-5"><h2 id="editorial-policy" className="text-xl font-semibold">Jak dobieramy materiały?</h2><p className="mt-3 leading-7 text-neutral-300">Oddzielamy fakty, opinie autora i relacje właścicieli. Publikujemy własne omówienia, nie pełne tłumaczenia cudzych artykułów. Kolejne tematy: narodziny generacji, archiwalne testy i reklamy, nietypowe wersje, wydarzenia oraz materiały z telewizji i internetu. Nowe kategorie pojawią się wraz ze sprawdzonymi tekstami, nie jako puste działy.</p></aside>
  </div></div>;
}
