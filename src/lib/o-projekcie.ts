/**
 * Dane strony /o-projekcie: wsparcie projektu, jawna afiliacja i skrót
 * do checklisty kupującego.
 *
 * Kawa to świadomie PLACEHOLDER: nie ma tu adresu płatności. Link podepniemy
 * dopiero po potwierdzeniu konta przez właściciela — nie wymyślamy adresu
 * zbiórki i nie przyjmujemy wpłat „na próbę".
 */

export const AFFILIATE_TAG = 'gmt400pl-20';

export const COFFEE_PLACEHOLDER = {
  title: 'Postaw kawę',
  badge: 'Wkrótce',
  text: 'Miejsce na dobrowolne wsparcie projektu jest przygotowane, ale link do płatności podepniemy dopiero po potwierdzeniu konta. Na razie tą drogą nie przyjmujemy wpłat — przycisk jest nieaktywny celowo.',
  // Brak href jest zamierzony (placeholder, nie link).
} as const;

export const AFFILIATE_DISCLOSURE = {
  title: 'Linki afiliacyjne — jawnie',
  paragraphs: [
    `Przy numerach części, płynów i narzędzi w przewodnikach znajdziesz klikalne linki do Amazon z tagiem ${AFFILIATE_TAG}. To linki afiliacyjne: jeśli kupisz po kliknięciu, GMT400.pl może dostać prowizję od sklepu.`,
    'Nie płacisz więcej — cena dla Ciebie jest taka sama jak bez kliknięcia. Prowizja pomaga utrzymać stronę i rozwijać bazę wiedzy.',
    'Afiliacja nie zmienia treści: część dobieraj zawsze po VIN, kodach RPO i numerze OE ze swojego auta, a nie po tym, co akurat jest w sklepie. Tam, gdzie nie udało się zweryfikować konkretnego produktu, link prowadzi tylko do wyszukiwania po numerze — bez wymyślonych cen i produktów.',
  ],
  links: [
    { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części — przewodnik' },
    { href: '/katalog-czesci', label: 'Katalog części' },
  ],
} as const;

/** Skrót do istniejącej, interaktywnej checklisty na oględziny auta. */
export const CHECKLIST_SHORTCUT = {
  title: 'Checklista kupującego — skrót',
  text: 'Kupujesz Tahoe, Suburban albo Silverado? Pobierz darmową checklistę PDF na oględziny i pierwsze 30 dni: VIN i dokumenty, rdza ramy i progów, skrzynia 4L60-E, silnik i napęd 4WD. Pełna interaktywna lista jest w Poradniku kupującego.',
  href: '/checklista',
  label: 'Otwórz checklistę PDF',
} as const;

export const PROJECT_TILES = [
  {
    href: '/poradniki',
    title: 'Przewodniki decyzyjne',
    text: 'Od objawu do rozwiązania, krok po kroku — hamulce, chłodzenie, zapłon, skrzynia i inne układy.',
  },
  {
    href: '/diagnoza',
    title: 'Diagnoza usterek',
    text: 'Wybierasz objaw i idziesz ścieżką sprawdzeń, zamiast zgadywać i wymieniać części w ciemno.',
  },
  {
    href: '/kody-obd',
    title: 'Kody OBD',
    text: 'Co znaczy kod, co sprawdzić najpierw i kiedy kasowanie błędu nic nie da.',
  },
  {
    href: '/vin',
    title: 'Dekoder VIN i RPO',
    text: 'Sprawdź wyposażenie i wariant auta, zanim zamówisz część „na oko”.',
  },
] as const;

export const PROJECT_RULES = [
  'Treści są darmowe — bez paywalla. Wsparcie jest dobrowolne i nie odblokowuje dodatkowych materiałów.',
  'Fakty opieramy na dokumentacji GM i sprawdzonych źródłach; hipotezę oznaczamy jako hipotezę, a nie pewnik.',
  'Materiały mają charakter pomocniczy i nie zastępują dokumentacji serwisowej ani diagnozy wykwalifikowanego mechanika.',
  'Znalazłeś błąd albo masz sprawdzoną informację z własnego auta? Zgłoś to przez stronę Kontakt — poprawki z praktyki są najcenniejsze.',
] as const;
