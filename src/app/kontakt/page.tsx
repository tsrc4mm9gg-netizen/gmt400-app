import type { Metadata } from 'next';
import Breadcrumbs from '../ui/Breadcrumbs';
import FAQ from '../ui/FAQ';
import AccordionSection from '../ui/AccordionSection';
import { Card } from '../../components/ui/card';
import { CopyButton } from '../../components/ui/copy-button';
import { buttonVariants } from '../../components/ui/button';
import { SITE_CONFIG } from '../../lib/site-config';
import { cn } from '../../lib/cn';

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Kontakt',
  description: 'Skontaktuj się z GMT400.pl. Pytania, sugestie, współpraca.',
  alternates: { canonical: 'https://www.gmt400.pl/kontakt' },
}, { path: '/kontakt', type: 'website' });

const EMAIL = SITE_CONFIG.dataController.contactEmail;

const topics = [
  'Zgłoszenie błędu w danych GM — podaj adres strony i źródło, jeśli je masz.',
  'Brakujący numer części albo moment dokręcania — podaj model, rocznik, silnik i RPO.',
  'Propozycja poradnika lub uzupełnienia istniejącego przewodnika.',
];

const faqItems = [
  {
    question: 'Jak szybko otrzymam odpowiedź?',
    answer: 'Staramy się odpowiadać w ciągu 24–48 godzin. W przypadku złożonych pytań technicznych może to potrwać dłużej.',
  },
  {
    question: 'Czy mogę zgłosić błąd na stronie?',
    answer: 'Tak, napisz e-mail i podaj adres strony, na której wystąpił błąd, oraz poprawną wartość ze źródłem, jeśli je znasz.',
  },
  {
    question: 'Czy mogę zaproponować nową treść?',
    answer: 'Tak, chętnie przyjmiemy sugestie. Napisz e-mail i opisz, czego brakuje lub co można poprawić.',
  },
];

export default function KontaktPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8 pb-28 text-white">
      <Breadcrumbs items={[{ label: 'Kontakt' }]} />
      <header className="mt-4">
        <h1 className="text-3xl font-bold text-silver-400">Kontakt</h1>
        <p className="mt-2 text-neutral-300">
          Masz pytanie, sugestię lub chcesz zgłosić błąd? Napisz bezpośrednio na adres e-mail.
        </p>
      </header>

      <Card className="mt-8 p-5" data-testid="contact-card">
        <p className="tech-num font-mono text-[11px] font-bold tracking-[0.18em] text-[#a9bcd4]">
          KONTAKT E-MAIL
        </p>
        <a
          href={`mailto:${EMAIL}`}
          className="mt-3 block break-all text-xl font-bold text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
        >
          {EMAIL}
        </a>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href={`mailto:${EMAIL}`} className={cn(buttonVariants({ variant: 'primary', size: 'md' }))}>
            Napisz e-mail
          </a>
          <CopyButton text={EMAIL} label="Kopiuj adres" className="min-h-11 px-4" />
        </div>
        <h2 className="mt-6 text-base font-bold text-white">W jakich sprawach pisać</h2>
        <ul className="mt-2 list-inside list-disc space-y-1 text-sm leading-6 text-neutral-300">
          {topics.map(topic => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </Card>

      <div className="mt-6">
        <AccordionSection title="Częste pytania">
          <FAQ items={faqItems} />
        </AccordionSection>
      </div>
    </div>
  );
}
