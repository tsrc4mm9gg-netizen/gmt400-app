import { DIY_SHORTCUTS } from './diy-shortcuts';
import { stories } from './gmt400-stories';

export type ExtraSearchPage = { u: string; t: string; s: string; w: string; g: 'strony' | 'diy' };

/** Publiczne strony z sitemapy, których brakowało w indeksie wyszukiwarki.
 *  Tytuły/opisy pochodzą z istniejących stron; słowa kluczowe tylko porządkują trafność. */
export const EXTRA_SEARCH_PAGES: ExtraSearchPage[] = [
  { u: '/poradniki', t: 'Przewodniki GMT400', s: '51 przewodników decyzyjnych: od objawu i pomiaru do rozwiązania.', w: 'przewodniki poradniki drzewka decyzyjne objawy diagnostyka', g: 'strony' },
  { u: '/historia', t: 'Historia GMT400 rok po roku', s: 'Zmiany rocznikowe, silniki, wersje i kolory GMT400 1988–2000.', w: 'historia roczniki zmiany wersje z71 silniki kolory timeline', g: 'strony' },
  { u: '/holowanie', t: 'Holowanie i ładowność GMT400', s: 'Holowanie i ładowność według rocznika i wersji.', w: 'holowanie przyczepa ladownosc masa hak gcwr', g: 'strony' },
  { u: '/porownanie', t: 'Porównanie modeli GMT400', s: 'Tahoe vs Suburban vs Silverado: wymiary, silniki i zastosowanie.', w: 'porownanie modele tahoe suburban silverado roznice', g: 'strony' },
  { u: '/katalog-czesci', t: 'Katalog części GMT400', s: 'Filtry, płyny, hamulce, narzędzia i diagnostyka z numerami części.', w: 'katalog czesci filtry plyny hamulce narzedzia diagnostyka numery', g: 'strony' },
  { u: '/swiece', t: 'Przerwa świec GMT400', s: 'Przerwa świec zapłonowych dla silników 4.3, 5.7 i 7.4.', w: 'swiece zaplonowe przerwa gap 41-932 41-962 elektroda', g: 'strony' },
  { u: '/skrzynie', t: 'Skrzynie GMT400 — punkty zmiany biegów', s: 'Punkty zmiany biegów 4L60-E i 4L80-E oraz karty skrzyń.', w: 'skrzynie punkty zmiany biegow 4l60e 4l80e automat manual', g: 'strony' },
  { u: '/kody-obd/obd1', t: 'Kody OBD-I / ALDL GMT400', s: 'Odczyt kodów błyskowych ALDL w GMT400 1988–1995.', w: 'obd1 obd-i aldl kody blyskowe 12 pin check engine', g: 'strony' },
  { u: '/kody-obd/mode-06', t: 'Mode $06 GMT400', s: 'Wyniki monitorów Mode $06 i ich interpretacja.', w: 'mode 06 mode06 monitory tid cid misfire katalizator', g: 'strony' },
  { u: '/narzedzia/czy-ta-czesc-pasuje', t: 'Czy ta część pasuje?', s: 'Sprawdź dopasowanie części do modelu, rocznika i silnika.', w: 'czy czesc pasuje dopasowanie zamiennosc numer oe vin rpo', g: 'strony' },
  { u: '/kontakt', t: 'Kontakt — GMT400.pl', s: 'Kontakt z redakcją GMT400.pl.', w: 'kontakt email wiadomosc', g: 'strony' },
  { u: '/o-projekcie', t: 'O projekcie GMT400.pl', s: 'Czym jest polska encyklopedia GMT400 i jak powstaje.', w: 'o projekcie encyklopedia autor zrodla', g: 'strony' },
  { u: '/polityka-prywatnosci', t: 'Polityka prywatności', s: 'Zasady prywatności i plików cookies GMT400.pl.', w: 'polityka prywatnosci cookies dane', g: 'strony' },
  { u: '/dla-wlasciciela/swiatla-eu', t: 'Światła EU GMT400', s: 'Przeróbka świateł GMT400 na europejskie.', w: 'swiatla eu europejskie kierunkowskazy reflektory lampy', g: 'strony' },
  { u: '/dla-wlasciciela/lpg', t: 'LPG w GMT400', s: 'Instalacja LPG, zbiornik, zawory, koszty i przepisy.', w: 'lpg gaz instalacja gazowa zbiornik koszty przepisy', g: 'strony' },
  // Sekcje /schematy jako osobne dokumenty z kotwicami (deep-linki).
  { u: '/schematy#pinouty-vcm', t: 'Pinouty VCM GMT400', s: 'Pinouty złączy VCM C1–C4 dla roczników 1996 i 1999.', w: 'pinout pinouty vcm pcm c1 c2 c3 c4 zlacza sterownik', g: 'strony' },
  { u: '/schematy#masy-1996-1999', t: 'Mapa mas GMT400 1996/1999', s: 'Punkty masy G100–G113 i mapa mas 1996 oraz 1999.', w: 'masa masy g100 g101 g102 g103 g104 g105 g106 g107 g108 g109 g110 g111 g112 g113 ground', g: 'strony' },
  { u: '/schematy#ground-points', t: 'Punkty masy GMT400', s: 'Lokalizacje punktów masy w GMT400.', w: 'punkty masy g101 ground locations masa', g: 'strony' },
  { u: '/schematy#fuse-locations', t: 'Bezpieczniki i przekaźniki GMT400', s: 'Lokalizacje skrzynek, bezpieczniki i przekaźniki 1996/1999.', w: 'bezpieczniki przekazniki przekaznik amperaz skrzynka underhood kabina', g: 'strony' },
  { u: '/schematy#aldl-12-pin', t: 'Złącze ALDL 12-pin GMT400', s: 'Pinout złącza ALDL i odczyt kodów błyskowych.', w: 'aldl 12 pin zlacze diagnostyczne kody blyskowe', g: 'strony' },
  { u: '/schematy#obd-ii-16-pin', t: 'Złącze OBD-II 16-pin GMT400', s: 'Pinout złącza OBD-II SAE J1962.', w: 'obd2 obdii obd-ii 16 pin j1962 zlacze diagnostyczne', g: 'strony' },
  { u: '/schematy#kolejnosc-zaplonu', t: 'Kolejność zapłonu GMT400', s: 'Kolejność zapłonu i numeracja cylindrów V6/V8 oraz 6.5 TD.', w: 'kolejnosc zaplonu firing order cylindry zaplon', g: 'strony' },
  { u: '/schematy#pasek-wielorowkowy', t: 'Pasek wielorowkowy GMT400 — schemat', s: 'Prowadzenie paska wielorowkowego według silnika i wyposażenia.', w: 'pasek wielorowkowy serpentine prowadzenie napinacz rolka schemat', g: 'strony' },
  { u: '/schematy#podcisnienia-vortec', t: 'Podciśnienia Vortec GMT400', s: 'Połączenia podciśnienia Vortec 4.3, 5.0/5.7 i 7.4.', w: 'podcisnienia vacuum vortec przewody evap', g: 'strony' },
  { u: '/schematy#obwod-pompy-paliwa', t: 'Obwód pompy paliwa GMT400', s: 'Obwód pompy paliwa 1996 i 1999.', w: 'obwod pompy paliwa przekaznik pompa paliwa schemat', g: 'strony' },
  ...DIY_SHORTCUTS.map(item => ({
    u: `/diy/${item.slug}`,
    t: item.title === 'Wymiana paska klinowego' ? 'Wymiana paska wielorowkowego' : item.title,
    s: item.why,
    w: `diy ${item.slug.replaceAll('-', ' ')} ${item.guides.join(' ')}`,
    g: 'diy' as const,
  })),
  ...stories.map(story => ({
    u: `/swiat-gmt400/${story.slug}`,
    t: story.title,
    s: story.description,
    w: `swiat gmt400 historia ${story.category}`,
    g: 'strony' as const,
  })),
];
