import Image from 'next/image';
import Link from 'next/link';
import { DECISION_GUIDES } from '../lib/guide-index';
import { StatBar } from '../components/ui/stat-bar';
import { buttonVariants } from '../components/ui/button';
import SearchWithSuggestions from './ui/SearchWithSuggestions';

/**
 * Hero PR3 (DESIGN.md): szeroki 2-kolumnowy układ desktop, 1 kolumna mobile.
 * Lewa: etykieta mono, nagłówek, wyszukiwarka z przykładami, max 2 CTA.
 * Prawa: Suburban wtopiony winietą w tło, metka mono. Pod hero ciemny StatBar.
 * Liczby dynamiczne z danych (przewodniki, OBD, RPO, momenty).
 */
export default function HomeIntro({ obdCount, rpoCount, torqueCount }: { obdCount: number; rpoCount: number; torqueCount: number }) {
  return (
    <section aria-labelledby="home-title" className="mx-auto w-full max-w-7xl px-4 pt-6 sm:px-6 lg:pt-10">
      <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
        <div className="min-w-0">
          <p className="tech-num text-[11px] font-bold uppercase tracking-[0.22em] text-silver-400" style={{ margin: 0 }}>
            Polska encyklopedia GMT400 · 1988–2000
          </p>
          <h1 id="home-title" className="text-5xl font-extrabold leading-none tracking-tight text-white sm:text-6xl" style={{ margin: '0.75rem 0 0' }}>
            GMT<span className="text-silver-400">400</span>
            <span className="mt-3 block text-base font-semibold tracking-normal text-neutral-100 sm:text-lg">
              Tahoe, Suburban, Silverado, Sierra, Yukon i Blazer
            </span>
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-snug text-neutral-300">
            Usterki, DIY i poradniki po polsku. Zacznij od objawu, kodu błędu albo części — ze źródłami GM.
          </p>
          <div className="mt-5">
            <SearchWithSuggestions />
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[13px]">
            <span className="text-neutral-400">Przykłady:</span>
            {[['P0300', '/szukaj?q=P0300'], ['G80', '/szukaj?q=G80'], ['4L60E', '/szukaj?q=4L60E'], ['momenty', '/momenty-dokrecania']].map(([label, href]) => (
              <a key={label} href={href} className="tech-num inline-flex min-h-11 items-center rounded-md border border-white/15 bg-white/5 px-2.5 font-semibold text-neutral-100 no-underline transition hover:border-silver-400 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400 sm:min-h-9">
                {label}
              </a>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href="/diagnoza" className={buttonVariants({ variant: 'primary', size: 'lg' })}>Diagnoza objawów</Link>
            <Link href="/vin" className={buttonVariants({ variant: 'outline', size: 'lg' })}>Sprawdź VIN / RPO</Link>
          </div>
        </div>
        <figure className="relative m-0 aspect-[1168/784] w-full overflow-hidden" style={{ margin: 0 }}>
          <Image
            src="/carousel-suburban-navy.jpg"
            alt="Chevrolet Suburban GMT400 (1992–1999), widok z boku"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 640px"
            className="object-cover object-[50%_50%]"
            style={{ WebkitMaskImage: 'radial-gradient(ellipse 78% 72% at 50% 50%, black 52%, transparent 96%)', maskImage: 'radial-gradient(ellipse 78% 72% at 50% 50%, black 52%, transparent 96%)' }}
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(90deg,#060f1e 0%,transparent 18%,transparent 82%,#060f1e 100%),linear-gradient(180deg,#060f1e 0%,transparent 22%,transparent 78%,#060f1e 100%)' }} />
          <figcaption className="tech-num absolute bottom-2 right-2 z-10 rounded-md border border-white/10 bg-neutral-950/70 px-2 py-1 text-[11px] font-semibold text-neutral-200">
            Suburban 1992–1999
          </figcaption>
        </figure>
      </div>
      <StatBar
        ariaLabel="Skala bazy wiedzy"
        className="mt-6"
        items={[
          { value: String(DECISION_GUIDES.length), label: 'przewodników' },
          { value: String(obdCount), label: 'kart kodów OBD' },
          { value: String(rpoCount), label: 'kodów RPO' },
          { value: String(torqueCount), label: 'momentów GM' },
        ]}
      />
    </section>
  );
}
