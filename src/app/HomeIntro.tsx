import Image from 'next/image';
import { DECISION_GUIDES } from '../lib/guide-index';

/**
 * Premium pierwszy ekran strony głównej („Apple”): duży tytuł, jedno zdanie,
 * duże zdjęcie auta ze studia, kafelki intencji i jasny pasek liczb.
 * Zdjęcie to ten sam plik co w karuzeli modeli (body-styles: Suburban 1992–1999);
 * w kodzie nie ma podpisu/licencji zdjęcia, więc ich nie dopisujemy.
 * Kolejność zachowana: intencje (w tym „Sprawdź VIN” nad zgięciem na telefonie)
 * → wyszukiwarka → wybór modelu (testy etap2/vin-full).
 */
export default function HomeIntro({ obdCount }: { obdCount: number }) {
  return (
    <section aria-labelledby="home-title" className="px-3 pt-3 pb-3 sm:px-4 sm:pt-4 sm:pb-3">
      <div className="home-hero overflow-hidden rounded-[28px] border border-white/15 px-4 pt-5 pb-4 text-center shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:px-8 sm:pt-7 sm:pb-5">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-silver-400" style={{ margin: 0 }}>
          Polska encyklopedia GMT400
        </p>
        <h1 id="home-title" className="mx-auto max-w-2xl text-5xl font-extrabold leading-none tracking-tight text-white sm:text-6xl" style={{ margin: '0.6rem auto 0' }}>
          GMT<span className="text-silver-400">400</span>
          <span className="mt-3 block text-base font-semibold tracking-normal text-neutral-100 sm:text-lg">
            Tahoe, Suburban, Silverado, Sierra, Yukon i Blazer
          </span>
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-[15px] leading-snug text-neutral-300" style={{ marginInline: 'auto' }}>
          Usterki, DIY i poradniki po polsku. Zacznij od objawu, kodu błędu albo części — ze źródłami GM.
        </p>

        <figure className="studio relative mx-auto mt-3 h-[8.5rem] w-full max-w-xl overflow-hidden rounded-3xl border border-white/10 sm:mt-4 sm:h-48" style={{ marginInline: 'auto' }}>
          <Image
            src="/carousel-suburban-navy.jpg"
            alt="Suburban (1992–1999)"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 576px"
            className="object-cover object-[50%_50%]"
          />
          <figcaption className="absolute bottom-2.5 left-2.5 z-10 rounded-full bg-neutral-950/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            Suburban 1992–1999
          </figcaption>
        </figure>

        <nav aria-label="Od czego zacząć" className="mx-auto mt-3 flex flex-wrap items-center justify-center gap-1.5 text-[13px] font-semibold sm:mt-4 sm:gap-2" style={{ padding: 0 }}>
          {[['Diagnoza objawów', '/diagnoza'], ['Przewodniki', '/poradniki'], ['Kody OBD i RPO', '/kody-obd'], ['Sprawdź VIN', '/vin'], ['Momenty i płyny GM', '/momenty-dokrecania'], ['Poradniki PL', '/dla-wlasciciela']].map(([label, href], i) => (
            <a
              key={href}
              href={href}
              className={i === 0
                ? 'inline-flex min-h-11 items-center rounded-full bg-silver-500 px-3 sm:px-4 font-bold text-neutral-950 transition hover:bg-silver-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-300'
                : 'inline-flex min-h-11 items-center rounded-full border border-white/20 bg-white/5 px-3 sm:px-4 text-neutral-100 transition hover:border-silver-400 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400'}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>

      {/* Jasna sekcja „paper”: liczby zaufania, ciemny tekst na #f5f7fa (kontrast AA). */}
      <dl aria-label="Skala bazy wiedzy" className="premium-paper mx-auto mt-3 grid grid-cols-3 gap-y-2 rounded-[24px] px-2 py-2.5 text-center sm:grid-cols-6 sm:py-3">
        {[[String(DECISION_GUIDES.length), 'przewodników'], [String(obdCount), 'kart kodów OBD'], ['736', 'kodów RPO'], ['930', 'momentów GM'], ['9', 'modeli'], ['1988–2000', 'roczniki']].map(([value, label]) => (
          <div key={label} className="flex flex-col px-1">
            <dt className="order-2 mt-0.5 block text-[11px] font-semibold uppercase tracking-wide text-[#3d5875]">{label}</dt>
            <dd className="order-1 m-0 whitespace-nowrap text-lg font-extrabold tracking-tight text-[#7c4a03] sm:text-xl">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
