import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumbs from '../../ui/Breadcrumbs';
import { notFound } from 'next/navigation';
import { BODY_STYLES, bodyYears, findBody } from '../../../lib/body-styles';
import { bodyImage, modelHref } from '../../../lib/model-images';
import { enginesForBody } from '../../../lib/model-engines';
import { engineCardForRpo, engineCardHref } from '../../../lib/powertrain-cards';
import { MECH_SOURCE, mechForRpos } from '../../../lib/engine-mech-1998';
import { CHECK_NOTE, SOURCES, TRANSFER_CASES } from '../../../lib/verified-specs';
import { SCHEMATICS } from '../../../lib/schematics';
import ModelMaterials from './ModelMaterials';
import EntryBadges from '../../ui/EntryBadges';
import RecentTracker from '../../RecentTracker';

type Props = { params: Promise<{ id: string }> };

// Strona w pełni statyczna (bez ISR); nieznany id to 404.
export const dynamic = 'force-static';
export const revalidate = false;
export const dynamicParams = false;

const DESCRIPTIONS: Record<string, string> = {
  'tahoe-4d': 'Pięciodrzwiowy SUV na ramie GMT400, wprowadzony na rok modelowy 1995. Napęd 4x2 lub 4x4, głównie V8 5.7.',
  'tahoe-2d': 'Trzydrzwiowy SUV: K5 Blazer (1992–1994), od 1995 jako Tahoe 2-drzwi. Jedyna wersja z opcjonalnym 6.5 turbodieslem w 4WD.',
  suburban: 'Długi SUV (C/K 1500 i 2500) z trzecim rzędem siedzeń. W 2500 dostępne V8 7.4 i 6.5 turbodiesel.',
  yukon: 'Bliźniak Tahoe marki GMC: 2-drzwi od 1992, 4-drzwi od 1995. Denali od 1998 (4-drzwi).',
  'ck-reg': 'Pickup z kabiną pojedynczą, krótką lub długą skrzynią. Serie 1500/2500/3500, napęd C (4x2) lub K (4x4).',
  'ck-ext': 'Pickup z kabiną przedłużoną (Extended Cab). Od 1996 opcjonalne trzecie drzwi po stronie pasażera.',
  k1500: 'Półtonowy pickup 4x4 (K = napęd 4WD). Przednie zawieszenie niezależne na drążkach skrętnych.',
  sierra: 'Pickup marki GMC — technicznie bliźniak Chevroleta C/K, różni się atrapą, wyposażeniem i oznaczeniami.',
  dually: 'Ciężka seria 3500 z podwójnymi tylnymi kołami. C3500HD produkowany do 2002 roku.',
};

export function generateStaticParams() {
  return BODY_STYLES.map(body => ({ id: body.id }));
}

import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const body = findBody((await params).id);
  if (!body) return { title: 'Nie znaleziono modelu', robots: { index: false, follow: false } };
  const title = `${body.name} GMT400 (${bodyYears(body)}) — usterki, silniki, DIY`;
  const description = DESCRIPTIONS[body.id] || `${body.name} GMT400: lata, silniki, typowe usterki, DIY i kody OBD.`;
  return buildMetadata({
    title,
    description,
    alternates: { canonical: `https://www.gmt400.pl${modelHref(body)}` },
    openGraph: { type: 'article', locale: 'pl_PL', url: modelHref(body), title, description, images: [{ url: bodyImage(body) }] },
  }, { path: modelHref(body), type: 'website' });
}

export default async function ModelPage({ params }: Props) {
  const body = findBody((await params).id);
  if (!body) notFound();
  const engines = enginesForBody(body.id, body.from, body.to);
  const mech = body.to >= 1996 ? mechForRpos(engines.map(e => e.rpo)) : [];
  // Nagłówek wymienia 6.5 TD tylko wtedy, gdy dane mechaniczne diesla są na tej stronie.
  // 6.5 TD występował tylko w 2-drzwiowym Tahoe/Yukon 4WD — nie w Tahoe 4-drzwi.
  const mechHasDiesel = mech.some(m => m.rpo === 'L56');
  const index = BODY_STYLES.findIndex(b => b.id === body.id);
  const prev = BODY_STYLES[(index - 1 + BODY_STYLES.length) % BODY_STYLES.length];
  const next = BODY_STYLES[(index + 1) % BODY_STYLES.length];
  const has4wd = !['ck-ext'].includes(body.id);
  // Zakres lat, których dotyczy schemat (wg źródła w schematics.ts) — pokazujemy tylko pasujące do rocznika nadwozia.
  const yearRange: Record<string, [number, number]> = {
    'aldl-12-pin': [1988, 1995], 'obd-ii-16-pin': [1996, 2000], 'vortec-cooling': [1996, 2000], 'fuel-system': [1988, 2000],
    'vortec-intake-gaskets': [1996, 2000], 'ground-points': [1996, 1996], 'brakes-abs': [1995, 1999], 'fluids-1995-1999': [1995, 1999],
  };
  const inYears = (id: string) => { const r = yearRange[id]; return !r || (body.from <= r[1] && body.to >= r[0]); };
  const schematics = SCHEMATICS.filter(s => s.diagram && inYears(s.id) && (s.id !== 'fuse-locations' || ['tahoe-4d', 'tahoe-2d', 'suburban', 'yukon', 'ck-reg', 'ck-ext', 'k1500', 'sierra'].includes(body.id)));

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ href: '/modele', label: 'Modele' }, { label: body.name }]} />
      <RecentTracker id={`model-${body.id}`} title={body.name} href={modelHref(body)} type="Model" />

      <header className="premium-card mt-3 overflow-hidden">
        <div className="relative aspect-[16/9] w-full bg-neutral-900">
          <Image src={bodyImage(body)} alt={`${body.name} — zdjęcie poglądowe modelu GMT400`} fill priority sizes="(max-width: 1024px) 100vw, 1024px" className="object-cover" />
        </div>
        <div className="p-4 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Model GMT400</p>
          <h1 className="mt-1 text-3xl font-bold sm:text-4xl">{body.name}</h1>
          <div className="mt-3">
            <EntryBadges
              label={`Najważniejsze dane modelu ${body.name}`}
              badges={[
                { label: `Lata: ${bodyYears(body)}`, tone: 'accent' },
                ...(body.note ? [{ label: body.note }] : []),
                ...engines.map(e => ({ label: `${e.name} (${e.rpo})` })),
                ...(body.name.includes('4x4') ? [{ label: 'Napęd: 4x4' }] : []),
              ]}
            />
          </div>
          {DESCRIPTIONS[body.id] && <p className="mt-4 max-w-3xl text-base leading-relaxed text-neutral-300">{DESCRIPTIONS[body.id]}</p>}
          <p className="mt-3 text-xs text-neutral-400">Zdjęcie poglądowe z katalogu modeli — kolor i wyposażenie mogą się różnić od Twojego auta.</p>
        </div>
      </header>

      <ModelMaterials bodyId={body.id} bodyName={body.name} />

      {/* Ciemna sekcja wg DESIGN.md (bez białej wstawki --paper). */}
      <section aria-labelledby="engines-title" className="rounded-xl border border-white/10 bg-[var(--surface)] mt-8 p-4 sm:p-6">
        <h2 id="engines-title" className="text-2xl font-semibold">Silniki</h2>
        <p className="mt-1 text-sm text-neutral-300">Typowe opcje w latach {bodyYears(body)}. Dostępność zależy od serii (1500/2500/3500), GVWR i rynku.</p>
        <div className="mt-3 overflow-x-auto rounded-lg border border-white/10 bg-[var(--surface-strong)]">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Silniki modelu {body.name}: nazwa, kod RPO, lata i moc / moment</caption>
            <thead className="bg-[#0e2138]"><tr><th scope="col" className="p-2.5 text-[#ffd98a] sm:p-3">Silnik</th><th scope="col" className="p-2.5 text-[#ffd98a] sm:p-3">RPO</th><th scope="col" className="p-2.5 text-[#ffd98a] sm:p-3">Lata</th><th scope="col" className="p-2.5 text-[#ffd98a] sm:p-3">Moc / moment</th></tr></thead>
            <tbody>
              {engines.map(engine => (
                <tr key={engine.rpo + engine.name} className="border-t border-white/10 align-top">
                  <th scope="row" className="break-words p-2.5 font-semibold text-neutral-100 sm:p-3">{(() => { const card = engineCardForRpo(engine.rpo); return card ? <Link href={engineCardHref(card)} aria-label={`Karta silnika ${engine.name} (RPO ${engine.rpo})`} className="inline-flex min-h-11 items-center rounded px-1 font-semibold text-amber-300 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{engine.name}</Link> : engine.name; })()}</th>
                  <td className="tech-num p-2.5 font-medium text-amber-300 sm:p-3">{engine.rpo}</td>
                  <td className="whitespace-nowrap p-2.5 text-neutral-100 sm:p-3">{engine.years}</td>
                  <td className="break-words p-2.5 text-neutral-100 sm:p-3">{engine.output}{engine.note && <span className="block text-xs text-neutral-400">{engine.note}</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {mech.length > 0 && (
          <div className="mt-5" data-testid="engine-mech">
            <h3 className="text-lg font-semibold">Dane mechaniczne silników {mechHasDiesel ? 'Vortec i 6.5 TD' : 'Vortec'} (instrukcja GM 1998)</h3>
            <p className="mt-1 text-sm text-neutral-300">Wybrane dane ogólne z tabel „Engine Mechanical Specifications”. Dotyczą rocznika 1998 — w latach 1996–97 i 1999 mogą się różnić.</p>
            <div className="mt-3 space-y-2">
              {mech.map(m => (
                <details key={m.rpo} className="rounded-xl border border-white/10 bg-neutral-950">
                  <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-2 font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">{m.title}<span className="text-xs font-normal text-neutral-500">{m.pages}</span></summary>
                  <dl className="grid gap-x-4 gap-y-1 border-t border-white/10 px-4 py-3 text-sm sm:grid-cols-[minmax(0,14rem)_1fr]">
                    {m.rows.map(([k, v]) => <div key={k} className="contents"><dt className="text-neutral-400">{k}</dt><dd className="mb-1 text-neutral-100">{v}</dd></div>)}
                  </dl>
                  {m.note && <p className="border-t border-white/10 px-4 py-2 text-xs text-neutral-400">{m.note}</p>}
                </details>
              ))}
            </div>
            <p className="mt-2 text-xs text-neutral-400">Źródło: {MECH_SOURCE} (strony przy każdym silniku). Wartości graniczne (luzy, średnice) i próby sprężania — w instrukcji; jak czytać hałasy i ciśnienie oleju: <Link href="/diagnoza/halas-silnika" className="inline-flex min-h-11 items-center rounded px-1 font-medium text-amber-300 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">hałasy silnika</Link> · <Link href="/diagnoza/zuzycie-oleju-wycieki" className="inline-flex min-h-11 items-center rounded px-1 font-medium text-amber-300 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">olej i wycieki</Link>.</p>
          </div>
        )}
        {has4wd && <p className="mt-3 text-sm text-neutral-300">{TRANSFER_CASES}</p>}
        <p className="mt-3 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-amber-100">⚠ {CHECK_NOTE} Kod silnika (RPO) znajdziesz na naklejce Service Parts Identification w schowku.</p>
        <p className="mt-2 text-xs text-neutral-400">Źródła: <a className="inline-flex min-h-11 items-center rounded px-1 font-medium text-amber-300 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400" href={SOURCES.W1.url} target="_blank" rel="noopener noreferrer">{SOURCES.W1.label}</a> · <a className="inline-flex min-h-11 items-center rounded px-1 font-medium text-amber-300 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400" href={SOURCES.W2.url} target="_blank" rel="noopener noreferrer">{SOURCES.W2.label}</a></p>
      </section>

      {schematics.length > 0 && (
        <section aria-labelledby="schem-title" className="mt-8">
          <h2 id="schem-title" className="text-2xl font-semibold">Schematy dla tego modelu</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {schematics.map(s => (
              <li key={s.id}>
                <Link href={`/schematy#${s.id}`} className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-white/10 bg-neutral-950 px-4 py-3 text-neutral-100 hover:border-silver-600/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">
                  <span>{s.title}<span className="block text-xs text-neutral-400">{s.diagram?.models}</span></span>
                  <span aria-hidden="true" className="text-silver-400">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="other-title" className="mt-10">
        <h2 id="other-title" className="text-2xl font-semibold">Inne nadwozia GMT400</h2>
        <div className="mt-3 flex justify-between gap-2 text-sm">
          <Link href={modelHref(prev)} aria-label={`Poprzednie nadwozie: ${prev.name}`} className="inline-flex min-h-11 items-center rounded-md border border-white/15 px-4 text-neutral-200 hover:border-silver-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">← {prev.name}</Link>
          <Link href={modelHref(next)} aria-label={`Następne nadwozie: ${next.name}`} className="inline-flex min-h-11 items-center rounded-md border border-white/15 px-4 text-right text-neutral-200 hover:border-silver-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">{next.name} →</Link>
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {BODY_STYLES.filter(b => b.id !== body.id).map(b => (
            <li key={b.id}>
              <Link href={modelHref(b)} aria-label={`${b.name}, lata ${bodyYears(b)}`} className="block min-h-11 overflow-hidden rounded-lg border border-white/10 bg-neutral-950 hover:border-silver-600/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400">
                <Image src={bodyImage(b)} alt={`${b.name} (${bodyYears(b)}), widok z boku`} width={320} height={180} sizes="(max-width: 640px) 45vw, 300px" loading="lazy" className="aspect-video h-auto w-full object-cover" />
                <span className="block p-2.5 text-sm font-semibold text-neutral-100">{b.name}</span>
                <span className="block px-2.5 pb-2.5"><EntryBadges label={`Dane modelu ${b.name}`} badges={[{ label: bodyYears(b), tone: 'accent' }, ...(b.note ? [{ label: b.note }] : [])]} /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
