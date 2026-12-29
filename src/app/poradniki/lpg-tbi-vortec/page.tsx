import type { Metadata } from 'next';
import Link from 'next/link';
import AccordionSection from '../../ui/AccordionSection';
import Breadcrumbs from '../../ui/Breadcrumbs';
import EntryBadges from '../../ui/EntryBadges';
import FAQ from '../../ui/FAQ';
import JsonLd from '../../ui/JsonLd';
import { WorkshopNotice } from '../../../components/ui/workshop-notice';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'LPG w GMT400: TBI (1988–1995) vs Vortec (1996–2000)',
  description: 'Praktyka warsztatowa: LPG GMT400 — TBI 4.3/5.0/5.7/7.4 (9–13 psi, ALDL) kontra Vortec L35/L30/L31/L29 (60–66 psi, OBD-II), diagnoza na benzynie.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/lpg-tbi-vortec' },
  openGraph: { type: 'website', locale: 'pl_PL', siteName: 'GMT400', url: 'https://www.gmt400.pl/poradniki/lpg-tbi-vortec', title: 'LPG w GMT400: TBI vs Vortec', description: 'Dlaczego rocznik i architektura wtrysku decydują o instalacji LPG, pułapki zapłonu, korekt paliwowych i pompy paliwa.' },
}, { path: '/poradniki/lpg-tbi-vortec', type: 'article' });

const ROWS: [string, string, string][] = [
  ['Silniki', '4.3 / 5.0 / 5.7 / 7.4 TBI (1988–1995)', '4.3 L35 / 5.0 L30 / 5.7 L31 / 7.4 L29 Vortec (1996–2000)'],
  ['Wtrysk benzyny', 'Centralny wtrysk do korpusu przepustnicy (throttle body), niskie ciśnienie paliwa 9–13 psi wg danych serwisu', 'CSFI z centralnym modułem i wtryskiwaczami poppet albo konwersja MPFI; ciśnienie paliwa 60–66 psi wg danych serwisu'],
  ['Diagnostyka', 'OBD1 / złącze ALDL, kody migowe i ograniczone dane na żywo', 'OBD-II: kody Pxxxx, korekty paliwowe STFT/LTFT i dane na żywo ze skanera'],
  ['Zapłon', 'Rozdzielacz i układ EST; stan kopułki, palca, przewodów i świec krytyczny jak w każdej benzynie na gazie', 'Rozdzielacz z kopułką typu crab, czujniki CKP/CMP i korelacja P1345; słaby zapłon szybko wychodzi jako misfire P0300'],
  ['Wymagania pod LPG (praktyka)', 'Prostsza architektura dolotu, ale ubogie dane diagnostyczne utrudniają strojenie i szukanie usterek po montażu', 'Sekwencyjny wtrysk gazu wymaga sprawnego układu benzynowego jako punktu odniesienia; błędy montażu w kolektorze dają strzały i misfire'],
  ['Typowa pułapka', 'Diagnozowanie „na gazie” bez powrotu do benzyny i bez danych korekt — przyczyna ginie między dwoma układami', 'Korekty STFT/LTFT rozjechane przez gaz maskują usterki benzynowe: P0171/P0174, P0300, słaba pompa CSFI'],
];

const faqItems = [
  { question: 'Czy najpierw naprawić benzynę, czy stroić gaz?', answer: 'Zawsze benzynę. Instalacja LPG pracuje na bazie sprawnego silnika benzynowego; strojenie gazu na uszkodzonym zapłonie albo słabej pompie paliwa tylko przykrywa usterkę i wraca jako misfire oraz kody ubogiej mieszanki.' },
  { question: 'Dlaczego auto na LPG szarpie, a na benzynie jedzie dobrze?', answer: 'Najpierw sprawdź zapłon: kopułkę, palec, przewody i świece. Gaz stawia układowi zapłonowemu wyższe wymagania niż benzyna, więc graniczny zapłon często objawu się dopiero na LPG. Potem korekty STFT/LTFT i dopiero regulacja instalacji.' },
  { question: 'Czy można jeździć na LPG z pustym bakiem benzyny?', answer: 'Nie rób tego. Pompa paliwa w baku jest chłodzona i smarowana benzyną; jazda na rezerwie skraca jej życie, a w Vortec CSFI spadek ciśnienia paliwa szybko kończy się trudnym rozruchem i misfire także na gazie przy przełączaniu.' },
];

export default function Page() {
  const jsonLd = { '@context': 'https://schema.org', '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' },  name: 'LPG w GMT400: TBI vs Vortec', description: metadata.description, url: 'https://www.gmt400.pl/poradniki/lpg-tbi-vortec', step: [{ '@type': 'HowToStep', name: 'Ustal architekturę silnika', text: 'TBI 1988–1995 kontra Vortec CSFI/MPFI 1996–2000 po roczniku, VIN i RPO.' }, { '@type': 'HowToStep', name: 'Doprowadź benzynę do sprawności', text: 'Zapłon, ciśnienie paliwa, korekty STFT/LTFT i brak kodów P0171/P0174/P0300.' }, { '@type': 'HowToStep', name: 'Diagnozuj usterki najpierw na benzynie', text: 'Odłącz gaz, potwierdź objaw na benzynie, dopiero potem oceniaj instalację LPG.' }] };
  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'LPG: TBI vs Vortec' }]} />
      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik warsztatowy · architektura i diagnostyka</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Instalacja LPG w GMT400: TBI vs Vortec</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">O instalacji LPG w GMT400 nie decyduje pojemność, tylko architektura zasilania: centralny wtrysk TBI z lat 1988–1995 to inny świat niż Vortec CSFI/MPFI z lat 1996–2000 — inne ciśnienie paliwa, inna diagnostyka i inne pułapki. Ten przewodnik porządkuje różnice i zasady, które chronią silnik niezależnie od wybranej instalacji. Formalności, koszty i przepisy opisuje osobny poradnik dla właściciela.</p>
        <div className="mt-3"><EntryBadges label="Zakres przewodnika LPG TBI Vortec" badges={[{ label: 'TBI 88–95 · Vortec 96–00', tone: 'accent' }, { label: 'Zapłon · STFT/LTFT' }, { label: 'Bez marek LPG' }, { label: 'Praktyka (poza GM)' }]} /></div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[['/dla-wlasciciela/lpg', 'LPG: koszty i formalności'], ['/swiece', 'Świece zapłonowe'], ['/poradniki/tbi', 'Przewodnik: TBI'], ['/poradniki/paliwo-csfi', 'Przewodnik: paliwo CSFI'], ['/poradniki/konwersja-mpfi', 'Przewodnik: konwersja MPFI'], ['/poradniki/zaplon', 'Przewodnik: zapłon Vortec'], ['/kody-obd/p0171', 'Kod P0171'], ['/kody-obd/p0174', 'Kod P0174'], ['/kody-obd/p0300', 'Kod P0300']].map(([href, label]) => (<li key={href}><Link href={href} className="inline-flex min-h-11 items-center rounded-md border border-white/15 bg-white/5 px-3 py-1.5 font-semibold text-neutral-200 transition hover:border-amber-400/60 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{label}</Link></li>))}
        </ul>
      </header>

      <WorkshopNotice className="mt-6">
        <p className="m-0">GM nie sprzedawał GMT400 z instalacją LPG na rynek polski, więc manuale fabryczne nie zawierają procedur montażu ani strojenia gazu. Dane o architekturze silników, ciśnieniach paliwa i kodach pochodzą ze zweryfikowanych materiałów serwisu; wnioski o eksploatacji na LPG to praktyka warsztatowa. Nie polecamy konkretnych marek instalacji ani ustawień reduktora — te dobiera montażysta do konkretnego auta.</p>
      </WorkshopNotice>

      <section aria-labelledby="lpg-tabela" className="mt-10">
        <h2 id="lpg-tabela" className="text-2xl font-semibold">Architektura zasilania: TBI kontra Vortec</h2>
        <div className="mt-4 overflow-x-auto rounded-lg border border-white/10 bg-[#0c1b30]">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead><tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400"><th scope="col" className="px-4 py-2.5">Cecha</th><th scope="col" className="px-4 py-2.5">TBI (1988–1995)</th><th scope="col" className="px-4 py-2.5">Vortec CSFI/MPFI (1996–2000)</th></tr></thead>
            <tbody>{ROWS.map(([feature, tbi, vortec]) => (<tr key={feature} className="border-b border-white/5 align-top last:border-0"><th scope="row" className="px-4 py-3 font-medium text-neutral-100">{feature}</th><td className="px-4 py-3 text-neutral-300">{tbi}</td><td className="px-4 py-3 text-neutral-300">{vortec}</td></tr>))}</tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-neutral-400">Ciśnienia paliwa: TBI <span className="tech-num">9–13 psi</span> i CSFI <span className="tech-num">60–66 psi</span> wg przewodników serwisu (<Link href="/poradniki/tbi" className="font-semibold text-amber-300 underline underline-offset-2">TBI</Link>, <Link href="/poradniki/paliwo-csfi" className="font-semibold text-amber-300 underline underline-offset-2">paliwo CSFI</Link>).</p>
      </section>

      <section aria-labelledby="lpg-zaplon" className="mt-10">
        <h2 id="lpg-zaplon" className="text-2xl font-semibold">Pułapka 1: zapłon na granicy sprawności</h2>
        <div className="mt-4 space-y-4 rounded-lg border border-white/10 bg-[#0c1b30] p-4 text-sm leading-relaxed text-neutral-300 sm:p-5">
          <p>Gaz wymaga od układu zapłonowego więcej niż benzyna, więc kopułka, palec, przewody i świece w stanie „jeszcze jeździ” na benzynie potrafią dawać szarpanie i misfire dopiero na LPG. Przed montażem i przy każdej reklamacji na gaz sprawdź cały tor zapłonu, a świece dobierz z tabeli serwisu: <Link href="/swiece" className="font-semibold text-amber-300 underline underline-offset-2">świece zapłonowe GMT400</Link>. W Vortec dołóż korelację rozdzielacza — błąd P1345 i rozjechany cam retard potrafią udawać problem gazowy.</p>
        </div>
      </section>

      <section aria-labelledby="lpg-korekty" className="mt-10">
        <h2 id="lpg-korekty" className="text-2xl font-semibold">Pułapka 2: korekty paliwowe i uboga mieszanka</h2>
        <div className="mt-4 space-y-4 rounded-lg border border-white/10 bg-[#0c1b30] p-4 text-sm leading-relaxed text-neutral-300 sm:p-5">
          <p>W Vortec sterownik benzynowy cały czas koryguje dawkę korektami krótkoterminowymi STFT i długoterminowymi LTFT — także wtedy, gdy silnik pracuje na gazie. Źle zestrojona instalacja rozjeżdża korekty, a auto wraca na benzynę z adaptacjami, które nie pasują do benzyny: trudny rozruch, szarpanie i kody <Link href="/kody-obd/p0171" className="font-semibold text-amber-300 underline underline-offset-2">P0171</Link> / <Link href="/kody-obd/p0174" className="font-semibold text-amber-300 underline underline-offset-2">P0174</Link> (uboga mieszanka) oraz <Link href="/kody-obd/p0300" className="font-semibold text-amber-300 underline underline-offset-2">P0300</Link> (misfire). Długotrwała jazda na ubogiej mieszance to ryzyko przegrzania zaworów i katalizatora, więc kody ubogiej mieszanki na LPG traktuj jako usterkę do usunięcia, nie „urok gazu”.</p>
          <p>W TBI nie ma korekt w tym rozumieniu ani bogatych danych na żywo — diagnostyka opiera się na kodach ALDL i pomiarach. To prostszy układ, ale po montażu gazu trudniej udowodnić, czy objaw pochodzi z benzyny, czy z instalacji.</p>
        </div>
      </section>

      <section aria-labelledby="lpg-pompa" className="mt-10">
        <h2 id="lpg-pompa" className="text-2xl font-semibold">Pułapka 3: pompa paliwa i układ CSFI</h2>
        <div className="mt-4 space-y-4 rounded-lg border border-white/10 bg-[#0c1b30] p-4 text-sm leading-relaxed text-neutral-300 sm:p-5">
          <p>Pompa paliwa w baku pracuje także podczas jazdy na gazie i jest chłodzona oraz smarowana benzyną. Nie jeździj na rezerwie „bo i tak na gazie”: niski poziom paliwa skraca życie pompy, a jej awaria unieruchamia auto niezależnie od pełnego zbiornika LPG, bo rozruch i przełączanie odbywają się na benzynie.</p>
          <p>W Vortec układ CSFI jest wrażliwy na ciśnienie paliwa — spadek poniżej zakresu roboczego daje trudny rozruch i misfire, które łatwo przypisać gazowi. Konwersja na MPFI zmienia tę charakterystykę; różnice opisuje <Link href="/poradniki/konwersja-mpfi" className="font-semibold text-amber-300 underline underline-offset-2">przewodnik konwersji CSFI→MPFI</Link>. Niezależnie od wariantu: ciśnienie paliwa mierzy się manometrem, nie zgaduje po objawach.</p>
        </div>
      </section>

      <section aria-labelledby="lpg-diagnostyka" className="mt-10">
        <h2 id="lpg-diagnostyka" className="text-2xl font-semibold">Zasada diagnostyki: najpierw benzyna</h2>
        <div className="mt-4 space-y-4 rounded-lg border border-white/10 bg-[#0c1b30] p-4 text-sm leading-relaxed text-neutral-300 sm:p-5">
          <p>Każdą usterkę silnika w aucie z LPG diagnozuj najpierw wyłącznie na benzynie, po odcięciu gazu. Jeśli objaw występuje na benzynie, naprawiasz silnik benzynowy: zapłon, ciśnienie paliwa, szczelność dolotu, czujniki. Jeśli na benzynie jest czysto, a objaw wraca tylko na gazie, dopiero wtedy winna jest instalacja albo jej strojenie. Mieszanie obu układów w jednej diagnostyce to najszybsza droga do wymiany sprawnych części.</p>
          <p>Koszty montażu, zbiorniki, badanie roczne i formalności w Polsce zbiera <Link href="/dla-wlasciciela/lpg" className="font-semibold text-amber-300 underline underline-offset-2">poradnik LPG dla właściciela</Link> — ten przewodnik celowo ich nie powtarza.</p>
        </div>
      </section>

      <div className="mt-10">
        <AccordionSection title="Częste pytania o LPG w GMT400"><FAQ items={faqItems} /></AccordionSection>
        <AccordionSection title="Źródła i granice tego przewodnika"><ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300"><li>Architektura silników, ciśnienia paliwa TBI 9–13 psi i CSFI 60–66 psi oraz kody P0171/P0174/P0300: zweryfikowane przewodniki i karty kodów serwisu.</li><li>Wnioski eksploatacyjne o LPG: praktyka warsztatowa poza manualem GM, bez marek instalacji i bez ustawień reduktora.</li><li>Montaż i strojenie instalacji LPG wykonuje uprawniony montażysta; ten przewodnik nie zastępuje jego procedury ani badania technicznego.</li></ul></AccordionSection>
      </div>
      <JsonLd data={jsonLd} />
    </div>
  );
}
