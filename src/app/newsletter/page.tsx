import type { Metadata } from 'next';
import Breadcrumbs from '../ui/Breadcrumbs';
import { NEWSLETTER } from '@/lib/monetyzacja';
import NewsletterForm from './NewsletterForm';

export const metadata: Metadata = {
  title: 'Newsletter GMT400 po polsku — raz w miesiącu',
  description:
    'Miesięczny newsletter dla właścicieli GMT400: nowy przewodnik, pułapka techniczna, część z numerem OE. Bez spamu.',
  alternates: { canonical: 'https://www.gmt400.pl/newsletter' },
};

export default function NewsletterPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6 pb-28 text-white sm:py-10">
      <Breadcrumbs className="mb-2" items={[{ label: 'Newsletter' }]} />
      <header className="premium-card p-5 sm:p-6">
        <p className="text-xs font-semibold tracking-[0.18em] text-amber-400 uppercase">GMT400.pl</p>
        <h1 className="mt-2 text-3xl font-bold">{NEWSLETTER.title}</h1>
        <p className="mt-2 leading-7 text-neutral-300">{NEWSLETTER.frequency}</p>
        <ul className="mt-3 list-inside list-disc space-y-1 leading-7 text-neutral-300">
          {NEWSLETTER.contents.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </header>
      <NewsletterForm />
    </div>
  );
}
