import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '../ui/Breadcrumbs';
import FAQ from '../ui/FAQ';
import AccordionSection from '../ui/AccordionSection';
import EntryBadges from '../ui/EntryBadges';

export const metadata: Metadata = {
  title: 'Części eksploatacyjne GMT400 — filtry, płyny, hamulce, zawieszenie',
  description: 'Uniwersalne części eksploatacyjne do wszystkich modeli GMT400: filtry, oleje, płyny, żarówki, wycieraczki, hamulce, zawieszenie, przewody, pompa paliwa, alternator. Bezpośrednie linki do sprawdzonych produktów.',
  alternates: { canonical: 'https://www.gmt400.pl/eksploatacja' },
};

const AFFILIATE_TAG = 'gmt400pl-20';

type Product = {
  name: string;
  asin?: string;
  search?: string;
  note: string;
  fitment?: string;
};

const TIPS = [
  { title: 'Przed zakupem', tip: 'Sprawdź numer części w instrukcji lub na starej części. Użyj dekoder VIN, aby poznać rocznik i silnik. Sprawdź pasowanie na Amazonie.' },
  { title: 'Przy zakupie', tip: 'Porównaj ceny na Amazon.de i Allegro. Sprawdź opinie. Zamów z wyprzedzeniem — dostawa może trwać kilka dni.' },
  { title: 'Po zakupie', tip: 'Sprawdź, czy część pasuje przed montażem. Zachowaj paragon. Zapisz numer części na przyszłość.' },
];

const categories: { name: string; items: Product[] }[] = [
  {
    name: 'Filtry',
    items: [
      { name: 'ACDelco PF52 — filtr oleju', asin: 'B000C9SU1A', note: 'Oryginalny filtr GM', fitment: '4.3/5.0/5.7/7.4 V8 1988–2000' },
      { name: 'ACDelco A1300C — filtr powietrza', search: 'ACDelco A1300C', note: 'Do Vortec 1996+', fitment: '5.7/7.4 Vortec' },
      { name: 'ACDelco GF626 — filtr paliwa', search: 'ACDelco GF626', note: 'Filtr w linii', fitment: '1996–1999' },
      { name: 'ACDelco TF289 — filtr ATF 4L60-E', asin: 'B000C9QX50', note: 'Filtr skrzyni + uszczelka', fitment: '4L60-E 1993–1999' },
    ],
  },
  {
    name: 'Płyny',
    items: [
      { name: 'MANNOL Dexron III ATF 1L', asin: 'B002K4OWDK', note: 'Spełnia GM Dexron III', fitment: '4L60-E, 4L80-E' },
      { name: 'MANNOL DOT3 płyn hamulcowy', asin: 'B0CSLG7FRR', note: 'Siedepunkt >215°C', fitment: 'Wszystkie GMT400' },
      { name: 'DEX-COOL płyn chłodniczy', search: 'DEX-COOL płyn chłodniczy', note: 'Oryginalny GM od 1996', fitment: 'Vortec 1996+' },
    ],
  },
  {
    name: 'Paliwo',
    items: [
      { name: 'Pompa paliwa EP381 (kompatybilna)', asin: 'B0F9D5BL3H', note: 'Zamienna do Tahoe/Yukon 5.7', fitment: 'GMT400 1996–1997' },
      { name: 'Filtr paliwa ACDelco GF626', search: 'Filtr paliwa ACDelco GF626', note: 'Filtr w linii', fitment: '1996–1999' },
    ],
  },
  {
    name: 'Elektryka',
    items: [
      { name: 'Alternator ACDelco 335-1023', search: 'Alternator ACDelco 335-1023', note: '105A, CS130', fitment: 'GMT400 1988–1995' },
      { name: 'Rozrusznik ACDelco 337-1018', search: 'Rozrusznik ACDelco 337-1018', note: 'Rozrusznik 12V', fitment: 'GMT400 1995–2000' },
      { name: 'Akumulator samochodowy', search: 'Akumulator samochodowy', note: 'Akumulator 12V', fitment: 'Sprawdź rozmiar' },
    ],
  },
  {
    name: 'Chłodzenie',
    items: [
      { name: 'Pompa wody ACDelco 252-711', search: 'Pompa wody ACDelco 252-711', note: 'Pompa wody (GM 88926225)', fitment: '4.3/5.0/5.7 Vortec' },
      { name: 'Termostat ACDelco 131-122', asin: 'B000C9BZYO', note: '195°F (91°C), podobny do 131-113', fitment: 'C/K 1500 1996–1999' },
      { name: 'Chłodnica', search: 'Chłodnica', note: 'Chłodnica', fitment: 'Sprawdź pasowanie' },
    ],
  },
  {
    name: 'Zapłon',
    items: [
      { name: 'Świece ACDelco 41-932', asin: 'B0012P3X9C', note: 'Platynowe, do Vortec', fitment: '5.0/5.7/7.4 Vortec 1996–1999' },
      { name: 'Przewody zapłonowe ACDelco 9718D', asin: 'B000S2SUCU', note: 'Zestaw przewodów', fitment: 'GMT400 V8' },
      { name: 'Cewka zapłonowa ACDelco D577', asin: 'B000BYGD4W', note: 'Cewka (GM 10489421)', fitment: 'Vortec 1996+' },
    ],
  },
  {
    name: 'Hamulce',
    items: [
      { name: 'Klocki hamulcowe ACDelco 14D52', asin: 'B004TDN2WC', note: 'Semi-metallic, przód', fitment: 'GMT400 przód' },
      { name: 'Tarcze hamulcowe', search: 'Tarcze hamulcowe', note: 'Tarcze przednie', fitment: 'Sprawdź rozmiar' },
      { name: 'Płyn hamulcowy DOT3', asin: 'B0CSLG7FRR', note: 'MANNOL DOT3', fitment: 'Wszystkie GMT400' },
    ],
  },
  {
    name: 'Zawieszenie',
    items: [
      { name: 'Amortyzatory Monroe', search: 'Amortyzatory Monroe', note: 'Amortyzatory przód/tył', fitment: 'Sprawdź pasowanie' },
      { name: 'Piasta koła z łożyskiem', search: 'Piasta koła z łożyskiem', note: 'Piasta przednia', fitment: 'Sprawdź 2WD/4WD' },
      { name: 'Wahacz', search: 'Wahacz', note: 'Wahacz przedni', fitment: 'Sprawdź stronę' },
    ],
  },
  {
    name: 'Oświetlenie',
    items: [
      { name: 'Bosch H4 Pure Light 12V', asin: 'B003JY828G', note: 'Oryginalna jakość Bosch', fitment: 'Reflektory 12V' },
      { name: 'Osram Cool Blue Intense H4', asin: 'B099X6S3BT', note: '+100% jasności, duo box', fitment: 'Reflektory 12V' },
      { name: 'Żarówka P21W 12V', search: 'Żarówka P21W 12V', note: 'Kierunkowskazy, stop', fitment: 'Uniwersalna' },
    ],
  },
  {
    name: 'Wycieraczki',
    items: [
      { name: 'Bosch 18A Icon 18"', asin: 'B005JU5UEW', note: 'ClearMax 365, all-weather', fitment: 'Przednie 18"' },
      { name: 'Bosch 16A Icon 16"', search: 'Bosch 16A Icon', note: 'ClearMax 365', fitment: 'Przednie 16"' },
    ],
  },
  {
    name: 'Uszczelki i drobne',
    items: [
      { name: 'Fel-Pro TOS18663 — uszczelka miski ATF', search: 'Fel-Pro TOS18663', note: 'Uszczelka miski 4L60-E', fitment: '4L60-E' },
      { name: 'Uszczelka termostatu', search: 'Uszczelka termostatu', note: 'Do obudowy termostatu', fitment: 'Uniwersalna' },
    ],
  },
  {
    name: 'Napęd i osprzęt',
    items: [
      { name: 'Pasek wielorowkowy', search: 'Pasek wielorowkowy', note: 'Pasek napędu osprzętu', fitment: 'Sprawdź długość' },
    ],
  },
];

const faqItems = [
  {
    question: 'Jakie części eksploatacyjne wymieniać regularnie?',
    answer: 'Co 5000–10000 km: olej i filtr oleju. Co 15000–30000 km: filtr powietrza, filtr paliwa, świece. Co 30000–60000 km: filtr ATF, płyn hamulcowy, płyn chłodniczy. Wycieraczki i żarówki wymieniaj w razie potrzeby.',
  },
  {
    question: 'Czy części ACDelco są oryginalne?',
    answer: 'ACDelco to marka części GM. Linia Gold/Professional to wysokiej jakości zamienniki spełniające specyfikacje GM. Są tańsze od oryginalnych GM, ale zachowują wysoką jakość.',
  },
  {
    question: 'Gdzie kupić części do GMT400 w Polsce?',
    answer: 'Amazon.de (szybka dostawa), Allegro, sklepy z częściami amerykańskimi. Numery GM są uniwersalne — można zamawiać z USA lub Europy.',
  },
  {
    question: 'Jak sprawdzić, czy część pasuje do mojego auta?',
    answer: 'Sprawdź numer części w instrukcji lub na starej części. Użyj dekoder VIN na stronie, aby poznać rocznik i silnik. Przy zakupie na Amazonie sprawdź listę kompatybilnych pojazdów.',
  },
];

function productLink(item: Product) {
  // Bez zweryfikowanego ASIN linkujemy do wyszukiwania po numerze części, nie do przypadkowego produktu.
  if (item.asin) return `https://www.amazon.de/dp/${item.asin}?tag=${AFFILIATE_TAG}`;
  return `https://www.amazon.de/s?k=${encodeURIComponent(item.search || item.name)}&tag=${AFFILIATE_TAG}`;
}

export default function EksploatacjaPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 pb-28">
      <Breadcrumbs items={[{ label: 'Części eksploatacyjne' }]} />
      <header className="premium-card mt-4 p-5 sm:p-6">
        <h1 className="text-2xl font-bold text-white">Części eksploatacyjne</h1>
        <p className="mt-2 text-sm leading-6 text-neutral-300">
          Uniwersalne części do wszystkich modeli GMT400. Linki prowadzą do produktów lub wyszukiwania po numerze części na Amazon.de.
          Linki mogą być afiliacyjne — nie płacisz więcej.
        </p>
      </header>

      {/* Jasna sekcja paper: akordeony i karty produktów zachowują własne ciemne tło, kontrast w środku bez zmian. */}
      <section aria-label="Kategorie części eksploatacyjnych" className="premium-paper mt-6 rounded-3xl px-4 py-5 sm:px-5">
        <AccordionSection title="Wskazówki zakupu" defaultOpen>
          <div className="space-y-3">
            {TIPS.map(item => (
              <div key={item.title} className="premium-card p-4">
                <h3 className="font-semibold text-silver-200">{item.title}</h3>
                <p className="mt-1 text-sm text-neutral-300">{item.tip}</p>
              </div>
            ))}
          </div>
        </AccordionSection>

        {categories.map((cat) => (
          <AccordionSection key={cat.name} title={cat.name}>
            <ul className="space-y-2">
              {cat.items.map((item) => (
                <li key={item.name} className="premium-card min-w-0 p-4">
                  <a
                    href={productLink(item)}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex min-h-11 items-center gap-1 break-words font-medium text-amber-400 hover:text-amber-300 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-500"
                  >
                    {item.name} <span aria-hidden="true" className="text-xs opacity-50">↗</span>
                  </a>
                  <p className="mt-1 text-sm leading-6 text-neutral-300">{item.note}</p>
                  <div className="mt-2">
                    <EntryBadges label={`Kategoria i pasowanie: ${item.name}`} badges={[{ label: cat.name, tone: 'accent' }, ...(item.fitment ? [{ label: item.fitment }] : [])]} />
                  </div>
                </li>
              ))}
            </ul>
          </AccordionSection>
        ))}

        <AccordionSection title="Częste pytania">
          <FAQ items={faqItems} />
        </AccordionSection>
        <p className="mt-4">
          <Link href="/polecane" className="paper-link inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium">Zobacz wszystkie polecane produkty →</Link>
        </p>
      </section>
    </div>
  );
}
