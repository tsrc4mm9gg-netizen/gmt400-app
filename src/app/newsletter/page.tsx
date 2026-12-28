import type { Metadata } from 'next';
import Breadcrumbs from '../ui/Breadcrumbs';
import { getNewsletterSignupAction, NEWSLETTER } from '@/lib/monetyzacja';
import NewsletterForm from './NewsletterForm';

const SIGNUP_ACTIVE = getNewsletterSignupAction(process.env.NEXT_PUBLIC_BUTTONDOWN_USERNAME) !== null;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Newsletter GMT400 po polsku — raz w miesiącu',
  description:
    'Miesięczny newsletter dla właścicieli GMT400: nowy przewodnik, pułapka techniczna, część z numerem OE. Bez spamu.',
  alternates: { canonical: 'https://www.gmt400.pl/newsletter' },
  ...(SIGNUP_ACTIVE ? {} : { robots: { index: false, follow: true } }),
}, { path: '/newsletter', type: 'website' });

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
      {SIGNUP_ACTIVE ? (
        <NewsletterForm />
      ) : (
        <p role="status" data-testid="newsletter-inactive" className="premium-card mt-4 p-5 leading-7 text-neutral-300">
          Zapisy do newslettera nie są jeszcze aktywne, dlatego nie zbieramy tu adresów e-mail.
          Gdy zapisy ruszą, formularz pojawi się na tej stronie.
        </p>
      )}
    </div>
  );
}
