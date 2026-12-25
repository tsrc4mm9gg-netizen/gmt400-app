/**
 * Monetyzacja nieagresywna GMT400.pl: checklista zakupowa i newsletter.
 *
 * Zasady: rdzeń wiedzy darmowy, płatna tylko głębia.
 * Newsletter: Buttondown (plan darmowy do 100 subskrybentów, sprawdzone
 * 25.12.2026). Formularz wysyła zapis do Buttondown dopiero, gdy właściciel
 * założy konto i ustawi NEXT_PUBLIC_BUTTONDOWN_USERNAME na nazwę swojego
 * newslettera — bez tej zmiennej niczego nie wysyła ani nie zapisuje.
 * Instrukcja aktywacji: docs/newsletter-aktywacja.md.
 */

export const CHECKLIST_PDF = {
  href: '/checklista-gmt400.pdf',
  label: 'Pobierz checklistę PDF (darmowa)',
} as const;

export const CHECKLIST_SECTIONS = [
  {
    id: 'ogledziny',
    title: 'Oględziny przed zakupem — skrót',
    intro:
      'Wersja darmowa na telefon i do wydruku. Pełna, interaktywna lista z polami do odhaczenia jest w Poradniku kupującego.',
    items: [
      'VIN na podszybiu i tabliczce zgodny z dokumentami; dekoder VIN/RPO przed oględzinami.',
      'Rama: korozja przy mocowaniach resorów, poprzeczkach i zbiorniku; progi i podłoga kabiny.',
      'Zimny rozruch: dym, stuki, ciśnienie oleju, kontrolka CHECK ENGINE i SECURITY.',
      'Skrzynia 4L60-E/4L80-E: płyn jasnoczerwony bez zapachu spalenizny, płynne zmiany, brak poślizgu.',
      'Napęd 4WD: załącz 4HI i 4LO, słuchaj reduktora i przedniego mostu.',
      'Hamulce: pedał twardy i nie opada, ABS bez błędów, przewody bez korozji.',
      'Chłodzenie: poziom i kolor płynu, wycieki z pompy wody i uszczelek kolektora Vortec.',
      'Układ kierowniczy: luzy, wycieki przekładni i pompy wspomagania.',
      'Elektryka: masy, ładowanie, szyby, zamki, tempomat, klimatyzacja.',
      'Opony i felgi: rozmiar, ET, wiek opon, zapas i lewarek.',
      'Dokumenty: dowód, umowa, hak z wpisem, ubezpieczenie, przegląd.',
      'Jazda próbna min. 20 minut: temperatura, skrzynia na ciepło, hamowanie z prędkości.',
    ],
  },
  {
    id: 'pierwsze-30-dni',
    title: 'Pierwsze 30 dni z GMT400',
    intro: 'Kolejność prac po zakupie, od bezpieczeństwa do wygody. Szczegóły w przewodnikach.',
    items: [
      'Tydzień 1: hamulce, opony, światła, płyny na minimum — bezpieczeństwo najpierw.',
      'Wymień olej silnikowy i filtr; zapisz przebieg i datę jako punkt zerowy.',
      'Sprawdź płyn chłodniczy i termostat; nie mieszaj Dex-Cool z zielonym bez płukania.',
      'Płyn hamulcowy DOT-3 i wspomagania zgodny ze specyfikacją GM — nie „uniwersalny”.',
      'Świece, przewody i kopułka rozdzielacza (Vortec) albo zapłon TBI — według objawów.',
      'Filtr paliwa i ciśnienie paliwa, zwłaszcza CSFI; pompa paliwa to typowa awaria.',
      'Skrzynia: poziom ATF na ciepło; wymiana filtra i płynu, nie płukanie pod ciśnieniem.',
      'Masy elektryczne: oczyść główne punkty masowe, zanim wymienisz moduły.',
      'Zabezpiecz progi i ramę przed zimą; umyj podwozie z soli.',
      'Zrób listę części eksploatacyjnych pod swój VIN/RPO w katalogu części.',
    ],
  },
] as const;

export const PAID_PACK = {
  title: 'Pełny pakiet PDF — w przygotowaniu',
  badge: 'Wkrótce',
  priceNote: 'Planowana cena 19–39 zł za pakiet. Sprzedaż ruszy dopiero po uruchomieniu płatności — dziś nic nie kupisz i nic nie płacisz.',
  items: [
    'Kompletna checklista oględzin do wydruku z tabelami i polami na notatki.',
    '„Pierwsze 30 dni” z listą części, płynów i momentów dokręcania.',
    'Jednostronicowe drzewko „auto nie odpala” do garażu.',
    'Aktualizacje pakietu w cenie zakupu.',
  ],
} as const;

export const NEWSLETTER = {
  title: 'Newsletter „GMT400 po polsku”',
  frequency: 'Jeden e-mail w miesiącu. Bez spamu, bez sprzedaży adresów.',
  contents: [
    'Nowy przewodnik i co zmieniło się na stronie.',
    'Jedna pułapka techniczna, która kosztuje właścicieli najwięcej.',
    'Część, która drożeje albo znika z rynku — z numerem OE.',
    'Zdjęcie auta czytelnika i zapowiedź kolejnego tematu.',
  ],
  provider: 'Buttondown',
  // Nazwa newslettera właściciela w Buttondown; pusta = zapisy nieaktywne.
  usernameEnv: 'NEXT_PUBLIC_BUTTONDOWN_USERNAME',
  rodo:
    'Administratorem danych jest właściciel GMT400.pl. Adres e-mail posłuży wyłącznie do wysyłki newslettera na podstawie Twojej zgody, a zapis obsługuje Buttondown jako podmiot przetwarzający. Po zapisie dostaniesz e-mail z potwierdzeniem (double opt-in) — bez kliknięcia w link nie trafisz na listę. Zgodę wycofasz w każdej chwili linkiem w stopce każdej wiadomości. Dopóki zapisy nie zostaną włączone, formularz nie zbiera ani nie wysyła adresów.',
} as const;

/**
 * Adres zapisu Buttondown dla nazwy newslettera właściciela.
 * Zwraca null, gdy nazwa jest pusta lub nieprawidłowa — wtedy formularz
 * ma pozostać nieaktywny i niczego nie wysyłać.
 */
export function getNewsletterSignupAction(username: string | undefined): string | null {
  const value = (username ?? '').trim();
  if (!/^[a-z0-9][a-z0-9_-]*$/i.test(value)) return null;
  return `https://buttondown.com/api/emails/embed-subscribe/${value}`;
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}
