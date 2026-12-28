/**
 * Dane strony /o-projekcie: wsparcie projektu, jawna afiliacja i skrót
 * do checklisty kupującego.
 *
 * Kawa: właściciel potwierdził 25.12.2026, że konto
 * buymeacoffee.com/gmt400 należy do niego, więc przycisk jest aktywny.
 */

export const COFFEE = {
  title: 'Postaw kawę',
  badge: 'Dobrowolnie',
  text: 'Jeśli przewodnik oszczędził Ci czasu albo błędnej części, możesz dobrowolnie wesprzeć projekt symboliczną kawą. Treści zostają darmowe dla wszystkich — wsparcie nie odblokowuje dodatkowych materiałów.',
  href: 'https://www.buymeacoffee.com/gmt400',
  label: 'Postaw kawę',
} as const;

export const AFFILIATE_DISCLOSURE = {
  title: 'Linki afiliacyjne — jawnie',
  paragraphs: [
    'Przy numerach części, płynów i narzędzi w przewodnikach znajdziesz klikalne linki do Amazon.de. Tag afiliacyjny jest dokładany tylko dla rynku, dla którego został ustawiony (domyślnie wyłącznie Amazon.com, tag gmt400pl-20; dla Amazon.de i Amazon.pl tagu domyślnie nie ma), więc link bez tagu nie jest linkiem afiliacyjnym. Gdy tag jest aktywny i kupisz po kliknięciu, GMT400.pl może dostać prowizję od sklepu.',
    'Gdy link ma aktywny tag, nie płacisz więcej — cena dla Ciebie jest taka sama jak bez kliknięcia. Prowizja pomaga utrzymać stronę i rozwijać bazę wiedzy.',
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
