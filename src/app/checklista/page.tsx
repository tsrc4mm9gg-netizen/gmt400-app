import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '../ui/Breadcrumbs';
import { CHECKLIST_PDF, CHECKLIST_SECTIONS } from '@/lib/monetyzacja';

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Checklista GMT400 — oględziny i pierwsze 30 dni (PDF)',
  description:
    'Darmowa checklista zakupowa GMT400 do pobrania w PDF: oględziny Tahoe, Suburban i Silverado oraz plan pierwszych 30 dni po zakupie.',
  alternates: { canonical: 'https://www.gmt400.pl/checklista' },
}, { path: '/checklista', type: 'website' });

export default function ChecklistaPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 pb-28 text-white sm:py-10">
      <Breadcrumbs className="mb-2" items={[{ label: 'Checklista' }]} />
      <header className="premium-card p-5 sm:p-6">
        <p className="text-xs font-semibold tracking-[0.18em] text-amber-400 uppercase">GMT400.pl</p>
        <h1 className="mt-2 text-3xl font-bold">Checklista zakupowa i pierwsze 30 dni</h1>
        <p className="mt-2 max-w-3xl leading-7 text-neutral-300">
          Darmowy skrót na oględziny i pierwszy miesiąc z autem. Pełna, interaktywna lista jest w{' '}
          <Link href="/poradnik-kupujacego" className="text-amber-300 underline-offset-4 hover:underline">
            Poradniku kupującego
          </Link>
          , a kolejność zakupu układa{' '}
          <Link href="/poradniki/zakup-w-polsce" className="text-amber-300 underline-offset-4 hover:underline">
            przewodnik zakupu w Polsce
          </Link>
          . Korozję ramy, kabiny i przewodów rozkłada na czynniki pierwsze{' '}
          <Link href="/poradniki/korozja-ramy-przewodow" className="text-amber-300 underline-offset-4 hover:underline">
            przewodnik korozji ramy i przewodów
          </Link>
          .
        </p>
        <a
          href={CHECKLIST_PDF.href}
          download
          data-testid="checklist-pdf"
          className="mt-4 inline-flex min-h-11 items-center rounded-md border border-amber-500/60 bg-amber-600 px-4 py-2 text-sm font-semibold text-[#0B1120] hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
        >
          {CHECKLIST_PDF.label}
        </a>
      </header>

      {CHECKLIST_SECTIONS.map(section => (
        <section key={section.id} aria-labelledby={`checklista-${section.id}`} className="mt-8">
          <h2 id={`checklista-${section.id}`} className="text-xl font-bold text-silver-300">
            {section.title}
          </h2>
          <p className="mt-2 leading-7 text-neutral-300">{section.intro}</p>
          <ol className="mt-3 space-y-2">
            {section.items.map((item, index) => (
              <li key={item} className="premium-card flex gap-3 p-4 text-sm leading-6 text-neutral-200">
                <span className="font-bold text-amber-400">{index + 1}.</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </section>
      ))}

    </div>
  );
}
