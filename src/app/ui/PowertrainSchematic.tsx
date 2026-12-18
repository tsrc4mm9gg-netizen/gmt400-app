/**
 * Ilustracje techniczne kart silników i skrzyń — rysunki blueprint własnego
 * autorstwa (public/powertrain-illustrations/*.svg), styl premium granat +
 * bursztyn. To NIE są zdjęcia: pokazują cechy rozpoznawcze części, żeby karta
 * miała profesjonalną grafikę bez podstawiania zdjęcia innego egzemplarza.
 * Legenda i napisy są w HTML pod ilustracją, nie w obrazie.
 */

type IllustrationSpec = {
  title: string;
  caption: string;
  badge: string;
  view: string;
  labels: string[];
};

const ILLUSTRATIONS: Record<string, IllustrationSpec> = {
  '5-7-vortec-l31': {
    title: 'Ilustracja techniczna silnika 5.7 Vortec L31',
    caption: 'Small-block Vortec: kolektor CSFI, przepustnica z przodu, aparat zapłonowy z tyłu, pokrywy zaworów ze śrubami centralnymi.',
    badge: 'L31 · 5.7 VORTEC', view: 'Widok 3/4 z przodu',
    labels: ['Kolektor CSFI', 'Przepustnica', 'Aparat zapłonowy z tyłu', 'Pokrywy: śruby centralne'],
  },
  '5-0-vortec-l30': {
    title: 'Ilustracja techniczna silnika 5.0 Vortec L30',
    caption: 'Small-block Vortec: kolektor CSFI, przepustnica z przodu, aparat zapłonowy z tyłu, pokrywy zaworów ze śrubami centralnymi.',
    badge: 'L30 · 5.0 VORTEC', view: 'Widok 3/4 z przodu',
    labels: ['Kolektor CSFI', 'Przepustnica', 'Aparat zapłonowy z tyłu', 'Pokrywy: śruby centralne'],
  },
  '7-4-vortec-l29': {
    title: 'Ilustracja techniczna silnika 7.4 Vortec L29',
    caption: 'Big-block Vortec 7400: szeroki kolektor SFI z listwami wtryskiwaczy po bokach, aparat zapłonowy z tyłu.',
    badge: 'L29 · 7.4 VORTEC', view: 'Widok 3/4 z przodu',
    labels: ['Kolektor SFI big-block', 'Listwy wtryskiwaczy', 'Aparat zapłonowy z tyłu', 'Szerokie pokrywy zaworów'],
  },
  '7-4-v8-tbi-l19': {
    title: 'Ilustracja techniczna silnika 7.4 V8 TBI L19',
    caption: 'Big-block TBI: jeden zespół przepustnicy TBI na środku kolektora, aparat zapłonowy z tyłu.',
    badge: 'L19 · 7.4 TBI', view: 'Widok 3/4 z przodu',
    labels: ['Przepustnica TBI', 'Kolektor big-block', 'Aparat zapłonowy z tyłu', 'Szerokie pokrywy zaworów'],
  },
  '4l60-e': {
    title: 'Ilustracja techniczna skrzyni 4L60-E',
    caption: 'Automat sterowany elektronicznie: prostokątna miska na 16 śrub, złącze elektryczne PCM, brak linki TV.',
    badge: '4L60-E', view: 'Widok 3/4 z boku',
    labels: ['Miska: 16 śrub', 'Złącze elektryczne PCM', 'Bez linki TV', 'Obudowa aluminiowa'],
  },
  '700r4-4l60': {
    title: 'Ilustracja techniczna skrzyni 700R4 / 4L60',
    caption: 'Automat z nadbiegiem sterowany hydraulicznie: prostokątna miska na 16 śrub, linka TV, brak sterowania elektronicznego.',
    badge: '700R4 / 4L60', view: 'Widok 3/4 z boku',
    labels: ['Miska: 16 śrub', 'Linka TV', 'Sterowanie hydrauliczne', 'Obudowa aluminiowa'],
  },
  'th400-3l80': {
    title: 'Ilustracja techniczna skrzyni TH400 / 3L80',
    caption: 'Ciężki 3-biegowy automat: nieregularna miska na 13 śrub — najszybszy sposób odróżnienia od 700R4 i 4L60-E.',
    badge: 'TH400 / 3L80', view: 'Widok 3/4 z boku',
    labels: ['Miska: 13 śrub', 'Kształt nieregularny', 'Modulator podciśnienia', '3 biegi, bez nadbiegu'],
  },
  sm465: {
    title: 'Ilustracja techniczna skrzyni SM465',
    caption: 'Ciężki manual: żeliwna obudowa, górna pokrywa na 8 śrub, przyłącza PTO po bokach, długi drążek.',
    badge: 'SM465', view: 'Widok 3/4 z boku',
    labels: ['Żeliwna obudowa', 'Pokrywa górna · 8 śrub', 'Przyłącza PTO', 'Dzwon osobny'],
  },
  'hm290-5lm60': {
    title: 'Ilustracja techniczna skrzyni HM290 / 5LM60',
    caption: 'Manual 5-biegowy: aluminiowa obudowa zintegrowana z dzwonem, wieżyczka drążka u góry.',
    badge: 'HM290 / 5LM60', view: 'Widok 3/4 z boku',
    labels: ['Aluminiowa obudowa', 'Dzwon zintegrowany', 'Wieżyczka drążka', 'Żebrowanie obudowy'],
  },
  nv3500: {
    title: 'Ilustracja techniczna skrzyni NV3500',
    caption: 'Manual 5-biegowy: dwuczęściowa aluminiowa obudowa z dzwonem, wieżyczka drążka u góry, jeden wałek wyboru.',
    badge: 'NV3500', view: 'Widok 3/4 z boku',
    labels: ['Obudowa dwuczęściowa', 'Dzwon zintegrowany', 'Jeden wałek wyboru', 'Wieżyczka drążka'],
  },
};

export const hasSchematic = (slug: string) => slug in ILLUSTRATIONS;

export function PowertrainSchematic({ slug }: { slug: string }) {
  const spec = ILLUSTRATIONS[slug];
  if (!spec) return null;
  return (
    <figure
      data-testid="powertrain-schematic"
      className="overflow-hidden rounded-2xl border border-amber-400/25 bg-[#071426] shadow-[0_18px_50px_-18px_rgba(0,0,0,0.8)]"
    >
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element -- statyczna ilustracja z public/, bez optymalizacji next/image */}
        <img
          src={`/powertrain-illustrations/${slug}.svg`}
          alt={spec.title}
          width={1024}
          height={768}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] h-auto w-full object-cover"
        />
        {/* tabliczka rysunkowa jak w katalogu części */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-3">
          <span className="rounded-md border border-amber-400/50 bg-[#071426]/85 whitespace-nowrap px-2 py-1 font-mono text-[10px] font-bold tracking-[0.12em] sm:px-2.5 sm:text-[11px] sm:tracking-[0.18em] text-amber-300 backdrop-blur-sm">
            {spec.badge}
          </span>
          <span className="rounded-md border border-white/15 bg-[#071426]/70 whitespace-nowrap px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-neutral-300 sm:px-2.5 sm:text-[10px] sm:tracking-[0.14em] backdrop-blur-sm">
            {spec.view}
          </span>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[#071426]/90 via-[#071426]/40 to-transparent p-3 pt-8">
          <span className="whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.1em] text-neutral-400 sm:text-[10px] sm:tracking-[0.14em]">
            Rys. techniczny · GMT400
          </span>
          <span className="whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.1em] text-amber-300/90 sm:text-[10px] sm:tracking-[0.14em]">
            Schemat poglądowy
          </span>
        </div>
      </div>
      <figcaption className="border-t border-white/10 px-4 py-3">
        <p className="text-xs leading-relaxed text-neutral-400">
          <span className="font-semibold text-neutral-200">Schemat poglądowy (ilustracja techniczna, nie zdjęcie).</span>{' '}
          {spec.caption}
        </p>
        <ol className="mt-2.5 grid grid-cols-1 gap-x-4 gap-y-1.5 min-[420px]:grid-cols-2">
          {spec.labels.map((label, i) => (
            <li key={label} className="flex items-center gap-2 text-xs text-neutral-300">
              <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border border-amber-400/60 font-mono text-[10px] font-bold text-amber-300">
                {i + 1}
              </span>
              {label}
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
