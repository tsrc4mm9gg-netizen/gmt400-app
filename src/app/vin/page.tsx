import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '../ui/Breadcrumbs';
import AffiliateBox from '../ui/AffiliateBox';
import FAQ from '../ui/FAQ';
import PartLink from '../ui/PartLink';
import AccordionSection from '../ui/AccordionSection';
import VinDecoder from '../VinDecoder';

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Sprawdź swój VIN — dekoder GMT400 1988–2000',
  description: 'Wpisz 17-znakowy VIN Chevroleta lub GMC C/K, Suburbana, Tahoe albo Yukona 1988–2000: rocznik, silnik, nadwozie i fabryka ze źródłami GM, a do tego kody RPO z naklejki.',
  alternates: { canonical: 'https://www.gmt400.pl/vin' },
}, { path: '/vin', type: 'website' });

const TIPS = [
  { title: 'Gdzie znaleźć VIN', tip: 'VIN jest na tabliczce w lewym dolnym rogu przedniej szyby, na słupku drzwi kierowcy, na ramie (pod siedzeniem pasażera) oraz w dokumentach.' },
  { title: 'Co oznacza VIN', tip: 'VIN (Vehicle Identification Number) to 17-znakowy kod. Zawiera informacje o producencie, modelu, roczniku, silniku, fabryce i numerze seryjnym.' },
  { title: 'Po zdekodowaniu', tip: 'Zapisz wynik w „Mój samochód”. Sprawdź kody RPO na naklejce w schowku. Użyj informacji do doboru części.' },
];

const faqItems = [
  {
    question: 'Gdzie znajdę VIN w GMT400?',
    answer: 'VIN jest na tabliczce w lewym dolnym rogu przedniej szyby (widoczny z zewnątrz), na słupku drzwi kierowcy, na ramie (pod siedzeniem pasażera) oraz w dokumentach (dowód rejestracyjny, karta pojazdu).',
  },
  {
    question: 'Co oznacza VIN?',
    answer: 'VIN (Vehicle Identification Number) to 17-znakowy kod identyfikujący pojazd. Zawiera informacje o producencie, modelu, roczniku, silniku, fabryce i numerze seryjnym.',
  },
  {
    question: 'Czym są kody RPO?',
    answer: 'RPO (Regular Production Option) to kody wyposażenia fabrycznego. Znajdują się na naklejce w schowku lub na słupku drzwi. Określają silnik, skrzynię, przełożenie mostu, kolor i inne opcje.',
  },
  {
    question: 'Czy dekoder VIN pokazuje historię pojazdu?',
    answer: 'Dekoder pokazuje dane fabryczne (rocznik, silnik, nadwozie). Historia pojazdu (wypadki, przebieg, właściciele) wymaga płatnych raportów z baz typu Carfax lub VinAudit.',
  },
  {
    question: 'Jakie części pasują do mojego VIN?',
    answer: 'Po zdekodowaniu VIN poznasz rocznik i silnik. Większość części eksploatacyjnych (filtry, świece, płyny) pasuje do całej rodziny GMT400. Sprawdź katalog części dla uniwersalnych części.',
  },
];

export default function VinPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6 pb-28 text-white sm:py-10">
      <Breadcrumbs className="mb-2" items={[{ label: 'Sprawdź VIN' }]} />
      <h1 className="text-3xl font-bold text-silver-400">Sprawdź swój VIN</h1>
      <p className="mb-5 mt-2 text-neutral-300">Wpisz albo wklej VIN — zobaczysz rocznik, silnik, nadwozie i fabrykę. Szczegóły każdej pozycji i źródła są niżej w rozwijanych sekcjach. Wynik możesz zapisać w <Link href="/moj-samochod" className="text-silver-400 underline">Mój samochód</Link>.</p>
      <VinDecoder withRpo prefillFromUrl />

      <section aria-labelledby="vin-tech-title" className="mt-8 rounded-[var(--radius-lg)] border border-white/10 bg-[#0c1b30] px-4 py-4" data-testid="vin-tech">
        <h2 id="vin-tech-title" className="text-lg font-bold text-white" style={{ margin: 0 }}>Dekoder VIN Chevrolet i GMC GMT400 — co rozkodowuje</h2>
        <div className="mt-2 space-y-3 text-sm leading-relaxed text-neutral-300">
          <p style={{ margin: 0 }}>
            Narzędzie rozkodowuje 17-znakowy VIN aut GMT400 z lat 1988–2000. Dziesiąty znak oznacza rok modelowy,
            ósmy — silnik (m.in. 4.3 V6, 5.0 i 5.7 V8, 7.4 V8 oraz diesle 6.2 i 6.5), a początkowe znaki i linia C/K
            określają producenta, typ nadwozia oraz układ napędowy: C to napęd 2WD, K to 4WD. Dekoder pokazuje też
            fabrykę montażu i numer seryjny, więc przed zakupem części potwierdzisz, czy auto to faktycznie rocznik
            i wersja, za które jest sprzedawane.
          </p>
          <p style={{ margin: 0 }}>
            Tabliczkę VIN znajdziesz na podszybiu po stronie kierowcy, widoczną przez przednią szybę, a drugi egzemplarz
            na naklejce w drzwiach kierowcy. Naklejka SPID z kodami RPO jest zwykle w schowku pasażera — porównaj
            z niej wyposażenie z tym, co deklaruje sprzedający.
          </p>
          <p style={{ margin: 0 }}>
            VIN nie zawiera przełożenia mostu, blokady G80, skrzyni ani pakietów wyposażenia. Te dane odczytasz wyłącznie
            z kodów RPO, dlatego po dekodowaniu VIN przejdź do{' '}
            <Link href="/narzedzia/rpo" className="font-semibold text-silver-300 underline-offset-2 hover:underline">dekodera kodów RPO</Link>
            {' '}i dopiero wtedy dobieraj części eksploatacyjne.
          </p>
        </div>
      </section>

      <div className="mt-8">
        <AccordionSection title="Wskazówki dekodowania" defaultOpen>
          <div className="space-y-3">
            {TIPS.map(item => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-neutral-950 p-3">
                <h3 className="font-semibold text-silver-200">{item.title}</h3>
                <p className="mt-1 text-sm text-neutral-300">{item.tip}</p>
              </div>
            ))}
          </div>
        </AccordionSection>

        <AccordionSection title="Uniwersalne części do GMT400">
          <p className="mb-3 text-sm text-neutral-400">Po zdekodowaniu VIN sprawdź, które części pasują do Twojego auta:</p>
          <ul className="list-inside list-disc space-y-2 text-neutral-300">
            <li>Filtr oleju: <PartLink partNumber="PF52" /></li>
            <li>Świece Vortec (1996+): <PartLink partNumber="41-932" /></li>
            <li>Przewody zapłonowe V8 Vortec 1996–1999: <PartLink partNumber="9718Q" /></li>
            <li>Klocki hamulcowe: <PartLink partNumber="17D369MH" /></li>
          </ul>
          <Link href="/katalog-czesci" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-silver-300 underline-offset-2 hover:underline">
            Wszystkie części eksploatacyjne →
          </Link>
        </AccordionSection>

        <AccordionSection title="Przydatne przy identyfikacji">
          <AffiliateBox
            title=""
            items={[
              { name: 'Skaner OBD2', search: 'OBD2 scanner' },
              { name: 'Latarka inspekcyjna', search: 'inspection flashlight LED' },
            ]}
          />
        </AccordionSection>

        <AccordionSection title="Częste pytania">
          <FAQ items={faqItems} />
        </AccordionSection>
      </div>
    </div>
  );
}
