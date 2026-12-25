import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '../ui/Breadcrumbs';
import { CHECKLIST_PDF, CHECKLIST_SECTIONS, PAID_PACK } from '@/lib/monetyzacja';

export const metadata: Metadata = {
  title: 'Checklista GMT400 — oględziny i pierwsze 30 dni (PDF)',
  description:
    'Darmowa checklista zakupowa GMT400 do pobrania w PDF: oględziny Tahoe, Suburban i Silverado oraz plan pierwszych 30 dni po zakupie.',
  alternates: { canonical: 'https://www.gmt400.pl/checklista' },
};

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
          .
        </p>
        <a
          href={CHECKLIST_PDF.href}
          download
          data-testid="checklist-pdf"
          className="mt-4 inline-flex min-h-11 items-center rounded-full border border-amber-500/60 bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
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

      <section aria-labelledby="checklista-pakiet" className="mt-8">
        <article className="premium-card p-5" data-testid="paid-pack">
          <p className="inline-flex rounded-full border border-amber-500/60 px-2.5 py-1 text-xs font-semibold text-amber-300">
            {PAID_PACK.badge}
          </p>
          <h2 id="checklista-pakiet" className="mt-3 text-lg font-bold">{PAID_PACK.title}</h2>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm leading-6 text-neutral-300">
            {PAID_PACK.items.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-6 text-neutral-300">{PAID_PACK.priceNote}</p>
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="mt-4 inline-flex min-h-11 cursor-not-allowed items-center rounded-full border border-white/15 bg-neutral-800 px-4 py-2 text-sm font-semibold text-neutral-400"
          >
            Kup pakiet — wkrótce
          </button>
        </article>
      </section>
    </div>
  );
}
