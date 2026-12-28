import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik zakupowy GMT400 w Polsce — drzewko decyzyjne: ścieżka zakupu
 * (Polska / UE / USA / projekt), budżet całkowity, dokumenty i Historia
 * Pojazdu, oględziny korozji i mechaniki, umowa oraz formalności ogólnie
 * (PCC, rejestracja, OC, akcyza, badanie) ze źródłami otwartymi w sesji
 * budowy 25.12.2026. Informacja ogólna, nie porada prawna ani podatkowa.
 * Bez wymyślonych ASIN i cen produktów: linki afiliacyjne do wyszukiwania
 * Amazon po nazwie produktu (centralny helper affiliate). Kwoty w tabeli wartości to
 * stawki, kary i opłaty urzędowe ze źródeł, nie ceny produktów.
 */

export const ZAKUP_GRAPHICS: Record<string, GuideGraphic> = {
  "ogledziny": {
    "id": "ogledziny",
    "src": "/zakup-illustrations/ogledziny.svg",
    "alt": "Ilustracja techniczna GMT400 z zaznaczonymi strefami oględzin: progi, narożniki kabiny, rama, mocowania resorów i podszybie",
    "plate": "OGLĘDZINY",
    "view": "Nadwozie i rama",
    "caption": "Zaczynaj od tego, czego nie naprawisz tanio: rama, progi, narożniki kabiny i mocowania. Silnik wymienia się łatwiej niż zgniłą ramę.",
    "legend": [
      "Progi i narożniki kabiny",
      "Rama i poprzeczki",
      "Mocowania resorów / wahaczy",
      "Podszybie i podłoga"
    ]
  },
  "dokumenty": {
    "id": "dokumenty",
    "src": "/zakup-illustrations/dokumenty-vin.svg",
    "alt": "Ilustracja techniczna tabliczki VIN pod szybą, naklejki SPID z kodami RPO w schowku i dowodu rejestracyjnego",
    "plate": "DOKUMENTY · VIN",
    "view": "VIN · SPID · dowód",
    "caption": "VIN na aucie, VIN w dokumentach i kody RPO na naklejce SPID muszą opowiadać tę samą historię o aucie. Rozjazd to powód, by zwolnić albo odejść.",
    "legend": [
      "Tabliczka VIN pod szybą",
      "Naklejka SPID / RPO w schowku",
      "Dowód rejestracyjny",
      "Umowa / faktura / title"
    ]
  },
  "budzet": {
    "id": "budzet",
    "src": "/zakup-illustrations/budzet-calkowity.svg",
    "alt": "Ilustracja techniczna wykresu słupkowego budżetu zakupu: cena auta, podatki i opłaty, transport, pakiet startowy serwisu i rezerwa",
    "plate": "BUDŻET CAŁKOWITY",
    "view": "Cena to nie koszt",
    "caption": "Cena ogłoszenia to zwykle 60–80% kosztu wejścia. Podatki, transport, opony, hamulce i pakiet płynów potrafią dołożyć resztę — policz przed oględzinami, nie po.",
    "legend": [
      "Cena auta",
      "Podatki i opłaty urzędowe",
      "Transport / dojazd",
      "Pakiet startowy + rezerwa"
    ]
  },
  "formalnosci": {
    "id": "formalnosci",
    "src": "/zakup-illustrations/formalnosci.svg",
    "alt": "Ilustracja techniczna osi czasu formalności po zakupie: umowa, PCC-3 w 14 dni, rejestracja w 30 dni i ciągłość OC",
    "plate": "FORMALNOŚCI PL",
    "view": "14 dni · 30 dni · OC",
    "caption": "Trzy zegary po zakupie w Polsce: PCC-3 i podatek w 14 dni (gdy należny), wniosek o rejestrację w 30 dni i ciągłość OC bez ani jednego dnia przerwy.",
    "legend": [
      "Dzień zakupu: umowa i OC",
      "Do 14 dni: PCC-3 (gdy należny)",
      "Do 30 dni: wniosek o rejestrację",
      "Sprzedający: zgłoszenie zbycia"
    ]
  }
};

export const ZAKUP_PARTS: GuidePart[] = [
  {
    "id": "miernik-lakieru",
    "name": "Miernik grubości lakieru",
    "number": "miernik grubości lakieru",
    "fitment": "stal i aluminium; na GMT400 mierz progi, błotniki, drzwi i dach — porównuj strony auta, nie samą liczbę",
    "note": "Gruba szpachla na progu mówi więcej niż błyszczący lakier na zdjęciach.",
    "search": "paint thickness gauge meter steel aluminium"
  },
  {
    "id": "endoskop",
    "name": "Endoskop / kamera inspekcyjna USB",
    "number": "endoskop inspekcyjny",
    "fitment": "profile zamknięte, wnętrze ramy, okolice mocowań — tam, gdzie latarka nie sięga",
    "note": "Zapisuj zdjęcia z oględzin; przy negocjacjach działają lepiej niż opinie.",
    "search": "inspection camera endoscope USB"
  },
  {
    "id": "kompresjometr",
    "name": "Kompresjometr do silników benzynowych",
    "number": "kompresjometr silnikowy",
    "fitment": "TBI i Vortec; pomiar na ciepłym silniku, wszystkie cylindry, porównanie między cylindrami",
    "note": "Jeden wyraźnie słabszy cylinder to argument cenowy albo powód do odejścia.",
    "search": "engine compression tester gauge kit"
  },
  {
    "id": "manometr-paliwa",
    "name": "Manometr ciśnienia paliwa",
    "number": "manometr ciśnienia paliwa",
    "fitment": "układy TBI i CSFI mają inne ciśnienia robocze — wartość dla swojego silnika sprawdź w przewodniku paliwowym",
    "note": "Słaba pompa paliwa to klasyczna usterka GMT400; pomiar rozstrzyga przed zakupem.",
    "search": "fuel pressure gauge tester kit"
  },
  {
    "id": "tester-plynu",
    "name": "Tester płynu hamulcowego",
    "number": "tester płynu hamulcowego",
    "fitment": "zawartość wody w płynie; wynik mówi o kulturze serwisu poprzedniego właściciela",
    "note": "Drobiazg, który dobrze pokazuje, czy auto było serwisowane, czy tylko myte.",
    "search": "brake fluid tester water content"
  },
  {
    "id": "skaner-ogledziny",
    "name": "Skaner diagnostyczny na oględziny",
    "number": "skaner OBD2 GM live data",
    "fitment": "1996+ OBD-II; do 1988–1995 potrzebny jest sprzęt ALDL — szczegóły w przewodniku o skanerze",
    "note": "Kody, dane na żywo i gotowość monitorów (readiness) przed zapłatą, nie po.",
    "search": "OBD2 scanner GM live data ABS"
  }
];

export const ZAKUP_TOOLS: GuideTool[] = [
  {
    "name": "Latarka czołowa i lusterko inspekcyjne",
    "search": "LED headlamp inspection mirror",
    "note": "Rama, mocowania, wycieki spod silnika i skrzyni."
  },
  {
    "name": "Magnes na teleskopie",
    "search": "telescopic magnetic pickup tool",
    "note": "Test szpachli na progach i błotnikach, wyciąganie zgubionych śrub."
  },
  {
    "name": "Multimetr cyfrowy",
    "search": "digital multimeter automotive",
    "note": "Napięcie ładowania, masy, pobór prądu na postoju."
  },
  {
    "name": "Manometr do opon",
    "search": "tire pressure gauge",
    "note": "Ciśnienie i wiek opon (DOT) liczysz do budżetu startowego."
  },
  {
    "name": "Rękawice i mata warsztatowa",
    "search": "mechanic gloves work mat",
    "note": "Oględziny pod autem bez brudzenia się — sprzedający widzi, że wiesz, co robisz."
  }
];

export const ZAKUP_VALUES: GuideValue[] = [
  {
    "label": "PCC przy zakupie od osoby prywatnej",
    "value": "2% wartości rynkowej auta; deklaracja PCC-3 i zapłata w 14 dni od zawarcia umowy. Zwolnienie sprzedaży rzeczy ruchomej do 3 000 zł podstawy opodatkowania od 3.11.2026 (wcześniej 1 000 zł) — dla GMT400 zwykle bez znaczenia, ale potwierdź stan na dzień umowy",
    "source": "Ustawa o podatku od czynności cywilnoprawnych (art. 4, 6, 7, 10) i omówienia PCC-3 otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna; potwierdź aktualny stan przed transakcją"
  },
  {
    "label": "Wniosek o rejestrację",
    "value": "30 dni od nabycia w Polsce / sprowadzenia z UE / dopuszczenia do obrotu spoza UE; kara za spóźnienie 500 zł, po 180 dniach 1 000 zł (osoba prywatna)",
    "source": "gov.pl / Ministerstwo Infrastruktury „Rejestracja pojazdów” i art. 73aa oraz 140mb Prawa o ruchu drogowym, otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna"
  },
  {
    "label": "Zgłoszenie zbycia przez sprzedającego",
    "value": "30 dni od sprzedaży; kara za brak zgłoszenia 250 zł",
    "source": "gov.pl / Ministerstwo Infrastruktury „Rejestracja pojazdów” i art. 73aa oraz 140mb Prawa o ruchu drogowym, otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna"
  },
  {
    "label": "Akcyza — samochód osobowy",
    "value": "3,1% do 2000 cm³, 18,6% powyżej 2000 cm³ — każdy sprawny GMT400 z silnikiem spalinowym wpada w stawkę 18,6%, gdy akcyza jest należna (pierwsza rejestracja w Polsce)",
    "source": "Ustawa o podatku akcyzowym art. 105 i formularz AKC-US (deklaracja do 14 dni od powstania obowiązku, nie później niż w dniu rejestracji), otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna"
  },
  {
    "label": "Akcyza z UE (AKC-US)",
    "value": "deklaracja do 14 dni od powstania obowiązku podatkowego, nie później niż w dniu rejestracji; zapłata zasadniczo w 30 dni i nie później niż w dniu rejestracji",
    "source": "Ustawa o podatku akcyzowym art. 105 i formularz AKC-US (deklaracja do 14 dni od powstania obowiązku, nie później niż w dniu rejestracji), otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna oraz omówienia AKC-US otwarte w sesji"
  },
  {
    "label": "Import spoza UE (np. USA)",
    "value": "VAT 23% przy odprawie w Polsce od wartości celnej powiększonej o cło i akcyzę; akcyza 18,6% od wartości celnej powiększonej o cło; cło zależy od kraju produkcji i daty odprawy — omówienia z sesji wskazują 0% dla aut wyprodukowanych w USA od 1.07.2026 i 10% w pozostałych przypadkach (NIEPEWNOŚĆ: potwierdź w TARIC)",
    "source": "Omówienia importu samochodów z USA otwarte w sesji 25.12.2026 (VAT, akcyza, cło zależne od pochodzenia i daty odprawy) — informacja ogólna; stawkę celną potwierdź w TARIC lub agencji celnej przed zakupem"
  },
  {
    "label": "OC po zakupie",
    "value": "ważna polisa sprzedającego przechodzi na nabywcę i nie odnawia się automatycznie; brak OC = nowa polisa najpóźniej w dniu nabycia, bez ani jednego dnia przerwy",
    "source": "Art. 31 ustawy o ubezpieczeniach obowiązkowych i omówienia zasad OC po zakupie otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna"
  },
  {
    "label": "Historia Pojazdu (CEPiK)",
    "value": "bezpłatnie: numer rejestracyjny + VIN + data pierwszej rejestracji; raport informacyjny, nie dokument urzędowy; przebiegi z badań gromadzone od 2014 r.",
    "source": "Usługa Historia Pojazdu gov.pl/CEPiK, opis otwarty w sesji 25.12.2026: numer rejestracyjny, VIN i data pierwszej rejestracji; raport ma charakter informacyjny"
  },
  {
    "label": "Opłaty rejestracyjne (orientacyjnie)",
    "value": "dowód rejestracyjny ze znakami legalizacyjnymi 66,50 zł, pozwolenie czasowe 13,50 zł, tablice 80 zł — razem ok. 160 zł z nowymi tablicami; potwierdź w swoim urzędzie",
    "source": "gov.pl / Ministerstwo Infrastruktury „Rejestracja pojazdów” i art. 73aa oraz 140mb Prawa o ruchu drogowym, otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna oraz omówienia opłat otwarte w sesji"
  }
];

export const ZAKUP_START = 'E0';

export const ZAKUP_NODES: Record<string, GuideNode> = {
  "E0": {
    "id": "E0",
    "kind": "start",
    "title": "Zakup GMT400 w Polsce — od czego zacząć?",
    "short": "Auto już w Polsce, sprowadzenie z UE/USA czy projekt: najpierw ścieżka i budżet całkowity, potem oględziny.",
    "graphic": "budzet",
    "sections": [
      {
        "heading": "Zasada: kupujesz stan i dokumenty, nie ogłoszenie",
        "body": [
          "GMT400 w Polsce kupuje się dziś głównie z drugiej ręki: auta zarejestrowane w kraju, świeże sprowadzenia z UE i USA oraz projekty. Każda ścieżka ma inne dokumenty, podatki i ryzyka — dlatego pierwszym kafelkiem jest ścieżka, nie model."
        ],
        "bullets": [
          "Najdroższy GMT400 to ten kupiony tanio: zgniła rama, brak dokumentów albo akcyza i VAT policzone dopiero po zapłacie potrafią podwoić koszt wejścia.",
          "Ten przewodnik układa kolejność: ścieżka zakupu → budżet całkowity → dokumenty i historia → oględziny → umowa → formalności. Szczegółowa checklista oględzin jest w Poradniku kupującego, naprawy układów w przewodnikach tematycznych.",
          "Formalności opisujemy ogólnie i ze źródłami z sesji budowy (25.12.2026). To informacja ogólna, nie porada prawna ani podatkowa — przed transakcją potwierdź aktualne przepisy i stawki."
        ]
      }
    ],
    "answers": [
      {
        "label": "Skąd bierze się auto — cztery ścieżki",
        "next": "A1"
      },
      {
        "label": "Auto jest już zarejestrowane w Polsce",
        "next": "B1"
      },
      {
        "label": "Sprowadzam z UE / auto z UE bez polskiej rejestracji",
        "next": "B2"
      },
      {
        "label": "Import z USA lub spoza UE",
        "next": "B3"
      },
      {
        "label": "Projekt, auto bez dokumentów albo na części",
        "next": "B4"
      },
      {
        "label": "Najpierw budżet całkowity",
        "next": "A2"
      },
      {
        "label": "Czerwone flagi — kiedy odejść",
        "next": "A7"
      }
    ],
    "sources": [
      "Przewodniki tematyczne gmt400.pl i Poradnik kupującego — szczegóły napraw i oględzin tam, tutaj kolejność decyzji zakupowej",
      "gov.pl / Ministerstwo Infrastruktury „Rejestracja pojazdów” i art. 73aa oraz 140mb Prawa o ruchu drogowym, otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna"
    ],
    "links": [
      {
        "href": "/poradnik-kupujacego",
        "label": "Poradnik kupującego — checklista oględzin"
      },
      {
        "href": "/poradniki/skaner-diagnostyczny",
        "label": "Przewodnik: skaner diagnostyczny — co kupić"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Przewodnik: gdzie kupić części"
      }
    ]
  },
  "A1": {
    "id": "A1",
    "kind": "question",
    "title": "Skąd bierze się auto — cztery ścieżki",
    "short": "Polska rejestracja, UE, USA albo projekt: dokumenty i podatki różnią się zasadniczo.",
    "graphic": "dokumenty",
    "sections": [
      {
        "heading": "Wybierz ścieżkę, zanim porównasz ceny",
        "bullets": [
          "Auto zarejestrowane w Polsce: najprostsze formalności (PCC, rejestracja, OC), historia w CEPiK, oględziny na żywo.",
          "Auto z UE bez polskiej rejestracji: akcyza AKC-US, badanie techniczne, tłumaczenia dokumentów; cena ogłoszenia nie zawiera zwykle akcyzy 18,6%.",
          "Import z USA: title, odprawa, VAT, akcyza, transport i dostosowanie świateł; najwięcej zmiennych i najdłuższy czas.",
          "Projekt / bez dokumentów: kupujesz części albo bazę do odbudowy — wartość licz jak za części, nie jak za auto."
        ]
      }
    ],
    "answers": [
      {
        "label": "Zarejestrowane w Polsce",
        "next": "B1"
      },
      {
        "label": "Z UE, bez polskiej rejestracji",
        "next": "B2"
      },
      {
        "label": "Z USA / spoza UE",
        "next": "B3"
      },
      {
        "label": "Projekt / bez dokumentów",
        "next": "B4"
      }
    ],
    "sources": [
      "Przewodniki tematyczne gmt400.pl i Poradnik kupującego — szczegóły napraw i oględzin tam, tutaj kolejność decyzji zakupowej"
    ],
    "links": [
      {
        "href": "/poradnik-kupujacego",
        "label": "Poradnik kupującego — checklista oględzin"
      }
    ]
  },
  "A2": {
    "id": "A2",
    "kind": "question",
    "title": "Budżet całkowity — cena to dopiero początek",
    "short": "Podatki, transport, pakiet startowy i rezerwa: policz koszt wejścia przed oględzinami.",
    "graphic": "budzet",
    "sections": [
      {
        "heading": "Z czego składa się koszt wejścia",
        "bullets": [
          "Cena auta + PCC 2% (zakup prywatny w Polsce) albo akcyza 18,6% (pierwsza rejestracja w Polsce), a przy imporcie także VAT i ewentualne cło.",
          "Transport lub dojazd, opłaty rejestracyjne (orientacyjnie ok. 160 zł z tablicami), badanie techniczne, tłumaczenia przy sprowadzeniu.",
          "Pakiet startowy: wszystkie płyny i filtry, hamulce, opony według wieku DOT, akumulator, pasek i drobiazgi zapłonu — w aucie 25–35-letnim to norma, nie pech.",
          "Rezerwa na pierwszą niespodziankę: skrzynia, pompa paliwa, korozja ukryta pod listwami. Bez rezerwy nie kupuj projektu."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan negocjacji i rezerwy na serwis",
        "next": "F3"
      },
      {
        "label": "Dokumenty i historia przed oględzinami",
        "next": "A3"
      },
      {
        "label": "Formalności w Polsce ogólnie",
        "next": "A6"
      }
    ],
    "sources": [
      "Ustawa o podatku od czynności cywilnoprawnych (art. 4, 6, 7, 10) i omówienia PCC-3 otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna; potwierdź aktualny stan przed transakcją",
      "Ustawa o podatku akcyzowym art. 105 i formularz AKC-US (deklaracja do 14 dni od powstania obowiązku, nie później niż w dniu rejestracji), otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna",
      "Przewodniki tematyczne gmt400.pl i Poradnik kupującego — szczegóły napraw i oględzin tam, tutaj kolejność decyzji zakupowej"
    ],
    "links": [
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Przewodnik: gdzie kupić części"
      },
      {
        "href": "/poradniki/zamiennosc",
        "label": "Przewodnik: zamienność części"
      }
    ],
    "partIds": [
      "miernik-lakieru"
    ]
  },
  "A3": {
    "id": "A3",
    "kind": "question",
    "title": "Dokumenty i historia — zanim pojedziesz oglądać",
    "short": "VIN, Historia Pojazdu, OC i badanie: pięć minut w domu oszczędza wyjazd.",
    "graphic": "dokumenty",
    "sections": [
      {
        "heading": "Poproś sprzedającego o dane przed wyjazdem",
        "bullets": [
          "Numer rejestracyjny, VIN i data pierwszej rejestracji wystarczą do bezpłatnego raportu Historia Pojazdu (CEPiK): właściciele, przebiegi z badań od 2014 r., OC, status.",
          "Odmowa podania VIN to czerwona flaga — bez VIN nie sprawdzisz historii, wersji ani zgodności dokumentów.",
          "Sprawdź ważność badania technicznego i OC; brak OC oznacza polisę kupowaną najpóźniej w dniu nabycia.",
          "Raport CEPiK ma charakter informacyjny i nie pokazuje wszystkiego (np. szkód likwidowanych poza ubezpieczeniem) — to punkt wyjścia, nie gwarancja."
        ]
      }
    ],
    "answers": [
      {
        "label": "VIN, RPO i zgodność wersji",
        "next": "C1"
      },
      {
        "label": "Historia Pojazdu krok po kroku",
        "next": "C2"
      },
      {
        "label": "Oględziny nadwozia i ramy",
        "next": "A4"
      }
    ],
    "sources": [
      "Usługa Historia Pojazdu gov.pl/CEPiK, opis otwarty w sesji 25.12.2026: numer rejestracyjny, VIN i data pierwszej rejestracji; raport ma charakter informacyjny",
      "Art. 31 ustawy o ubezpieczeniach obowiązkowych i omówienia zasad OC po zakupie otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna"
    ],
    "links": [
      {
        "href": "/vin",
        "label": "Dekoder VIN"
      },
      {
        "href": "/narzedzia/rpo",
        "label": "Dekoder RPO / SPID"
      },
      {
        "href": "/poradnik-kupujacego",
        "label": "Poradnik kupującego — checklista oględzin"
      }
    ]
  },
  "A4": {
    "id": "A4",
    "kind": "question",
    "title": "Oględziny: nadwozie, rama, korozja",
    "short": "Progi, narożniki, rama i mocowania decydują, czy auto jest bazą, czy dawcą części.",
    "graphic": "ogledziny",
    "sections": [
      {
        "heading": "Zaczynaj od dołu, nie od lakieru",
        "bullets": [
          "Progi, narożniki kabiny, podłoga i mocowania budy do ramy: miękki metal, bąble i świeża konserwacja „na sprzedaż” to najdroższe znaleziska.",
          "Rama: poprzeczki, okolice mocowań resorów i wahaczy, tylna część przy zbiorniku paliwa; perforacja ramy dyskwalifikuje auto do jazdy bez poważnej naprawy.",
          "Miernik lakieru i magnes porównuj między stronami auta; endoskop zagląda w profile, gdzie latarka nie sięga.",
          "Szczegółowa ocena korozji i naprawa progów: przewodnik korozji. Tu decydujesz tylko: baza, negocjacja czy odejście."
        ]
      }
    ],
    "answers": [
      {
        "label": "Korozja progów i ramy — ocena zakupowa",
        "next": "D1"
      },
      {
        "label": "Mechanika i jazda próbna",
        "next": "A5"
      },
      {
        "label": "Checklista oględzin do zabrania",
        "next": "G1"
      }
    ],
    "sources": [
      "Przewodniki tematyczne gmt400.pl i Poradnik kupującego — szczegóły napraw i oględzin tam, tutaj kolejność decyzji zakupowej"
    ],
    "links": [
      {
        "href": "/poradniki/korozja-progow",
        "label": "Przewodnik: korozja progów"
      },
      {
        "href": "/poradnik-kupujacego",
        "label": "Poradnik kupującego — checklista oględzin"
      }
    ],
    "partIds": [
      "miernik-lakieru",
      "endoskop"
    ],
    "toolNames": [
      "Latarka czołowa i lusterko inspekcyjne",
      "Magnes na teleskopie"
    ]
  },
  "A5": {
    "id": "A5",
    "kind": "question",
    "title": "Mechanika i jazda próbna",
    "short": "Zimny rozruch, skrzynia, napęd 4x4, hamulce i kierownica: testuj na zimno i pod obciążeniem.",
    "graphic": "ogledziny",
    "sections": [
      {
        "heading": "Kolejność testu",
        "bullets": [
          "Zimny silnik: rozruch, dym, stuki, ciśnienie oleju, wycieki po rozgrzaniu. Auto „rozgrzane na przyjazd” oglądaj podejrzliwie.",
          "Skrzynia automatyczna: płynne zmiany na zimno i ciepło, brak ślizgania i opóźnionego włączenia D/R; napęd 4x4 włączaj zgodnie z instrukcją dla swojego rocznika.",
          "Hamulce: prosty tor hamowania, twardy pedał, kontrolka ABS; kierownica: luz, ściąganie, praca wspomagania.",
          "Skaner na oględzinach: kody bieżące i historyczne, dane na żywo, gotowość monitorów. Kasowanie kodów przed sprzedażą ukrywa usterki — niegotowe monitory to sygnał."
        ]
      }
    ],
    "answers": [
      {
        "label": "Silnik: TBI, Vortec czy diesel 6.5",
        "next": "D2"
      },
      {
        "label": "Skrzynia i napęd 4x4",
        "next": "D3"
      },
      {
        "label": "Hamulce, ABS, kierownica",
        "next": "D4"
      },
      {
        "label": "Jaki skaner zabrać na oględziny",
        "next": "G1"
      }
    ],
    "sources": [
      "Przewodniki tematyczne gmt400.pl i Poradnik kupującego — szczegóły napraw i oględzin tam, tutaj kolejność decyzji zakupowej"
    ],
    "links": [
      {
        "href": "/poradniki/skaner-diagnostyczny",
        "label": "Przewodnik: skaner diagnostyczny — co kupić"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      },
      {
        "href": "/kody-obd",
        "label": "Kody błędów OBD"
      }
    ],
    "partIds": [
      "skaner-ogledziny",
      "kompresjometr",
      "manometr-paliwa"
    ],
    "toolNames": [
      "Multimetr cyfrowy"
    ]
  },
  "A6": {
    "id": "A6",
    "kind": "question",
    "title": "Formalności w Polsce — ogólnie, ze źródłami",
    "short": "PCC 14 dni, rejestracja 30 dni, OC bez przerwy, akcyza przy pierwszej rejestracji.",
    "graphic": "formalnosci",
    "sections": [
      {
        "heading": "Trzy zegary po zakupie",
        "bullets": [
          "PCC: przy zakupie od osoby prywatnej zasadniczo 2% wartości rynkowej, PCC-3 i zapłata w 14 dni od umowy.",
          "Rejestracja: wniosek w 30 dni od nabycia/sprowadzenia/dopuszczenia do obrotu; spóźnienie to kara 500 zł, po 180 dniach 1 000 zł.",
          "OC: ważna polisa sprzedającego przechodzi na Ciebie i nie odnawia się sama; brak OC kupujesz najpóźniej w dniu nabycia.",
          "Akcyza: przy pierwszej rejestracji w Polsce 18,6% dla silników powyżej 2000 cm³, czyli praktycznie każdego GMT400; z UE deklaracja AKC-US.",
          "To informacja ogólna, nie porada prawna ani podatkowa. Stawki i terminy potwierdź na gov.pl / podatki.gov.pl przed transakcją."
        ]
      }
    ],
    "answers": [
      {
        "label": "PCC-3: kto, ile, kiedy",
        "next": "E1"
      },
      {
        "label": "Rejestracja w 30 dni i kary",
        "next": "E2"
      },
      {
        "label": "OC po zakupie",
        "next": "E3"
      },
      {
        "label": "Akcyza: UE i import",
        "next": "E4"
      },
      {
        "label": "Badanie techniczne i światła",
        "next": "E5"
      }
    ],
    "sources": [
      "gov.pl / Ministerstwo Infrastruktury „Rejestracja pojazdów” i art. 73aa oraz 140mb Prawa o ruchu drogowym, otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna",
      "Ustawa o podatku od czynności cywilnoprawnych (art. 4, 6, 7, 10) i omówienia PCC-3 otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna; potwierdź aktualny stan przed transakcją",
      "Ustawa o podatku akcyzowym art. 105 i formularz AKC-US (deklaracja do 14 dni od powstania obowiązku, nie później niż w dniu rejestracji), otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna",
      "Art. 31 ustawy o ubezpieczeniach obowiązkowych i omówienia zasad OC po zakupie otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna"
    ],
    "links": [
      {
        "href": "/poradniki/swiatla-4hi",
        "label": "Przewodnik: światła i homologacja"
      }
    ]
  },
  "A7": {
    "id": "A7",
    "kind": "question",
    "title": "Czerwone flagi — kiedy odejść",
    "short": "Niezgodny VIN, brak dokumentów, zgniła rama i presja czasu: odchodź bez żalu.",
    "graphic": "dokumenty",
    "sections": [
      {
        "heading": "Flagi, które kończą rozmowę",
        "bullets": [
          "VIN na aucie nie zgadza się z dokumentami, tabliczka VIN wygląda na przekładaną, sprzedający nie jest właścicielem z dokumentów i nie ma ciągłości umów.",
          "Perforacja ramy, miękkie mocowania budy, ślady poważnego wypadku ukryte pod świeżą konserwacją.",
          "„Kupuj dziś, jutro drożej”, zaliczka na konto osoby trzeciej, odmowa oględzin na podnośniku i zimnego rozruchu.",
          "Cena wyraźnie poniżej rynku bez wyjaśnienia: przy GMT400 okazja zwykle oznacza korozję, dokumenty albo mechanikę do zrobienia."
        ]
      }
    ],
    "answers": [
      {
        "label": "Świadomy zakup na części / projekt",
        "next": "F4"
      },
      {
        "label": "Umowa i bezpieczna płatność",
        "next": "C3"
      },
      {
        "label": "Plan zakupu w Polsce krok po kroku",
        "next": "F1"
      }
    ],
    "sources": [
      "Przewodniki tematyczne gmt400.pl i Poradnik kupującego — szczegóły napraw i oględzin tam, tutaj kolejność decyzji zakupowej",
      "Usługa Historia Pojazdu gov.pl/CEPiK, opis otwarty w sesji 25.12.2026: numer rejestracyjny, VIN i data pierwszej rejestracji; raport ma charakter informacyjny"
    ],
    "links": [
      {
        "href": "/poradnik-kupujacego",
        "label": "Poradnik kupującego — checklista oględzin"
      },
      {
        "href": "/poradniki/korozja-progow",
        "label": "Przewodnik: korozja progów"
      }
    ]
  },
  "B1": {
    "id": "B1",
    "kind": "check",
    "title": "Auto zarejestrowane w Polsce",
    "short": "Najprostsza ścieżka: historia w CEPiK, PCC, rejestracja, OC.",
    "graphic": "formalnosci",
    "sections": [
      {
        "heading": "Co sprawdzić w tej ścieżce",
        "bullets": [
          "Historia Pojazdu, zgodność VIN i dokumentów, ważność badania i OC, ciągłość umów, jeśli sprzedający nie jest w dowodzie.",
          "Koszt wejścia: cena + PCC 2% (zakup prywatny) + rejestracja + pakiet startowy. Akcyzy nie płacisz — auto było już zarejestrowane w Polsce.",
          "Oględziny na żywo i jazda próbna są tu najłatwiejsze — wykorzystaj to i nie kupuj „na zdjęcia”."
        ]
      }
    ],
    "answers": [
      {
        "label": "Dokumenty i historia",
        "next": "A3"
      },
      {
        "label": "Oględziny i jazda próbna",
        "next": "A4"
      },
      {
        "label": "Plan: zakup w Polsce krok po kroku",
        "next": "F1"
      }
    ],
    "sources": [
      "Usługa Historia Pojazdu gov.pl/CEPiK, opis otwarty w sesji 25.12.2026: numer rejestracyjny, VIN i data pierwszej rejestracji; raport ma charakter informacyjny",
      "Ustawa o podatku od czynności cywilnoprawnych (art. 4, 6, 7, 10) i omówienia PCC-3 otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna; potwierdź aktualny stan przed transakcją",
      "gov.pl / Ministerstwo Infrastruktury „Rejestracja pojazdów” i art. 73aa oraz 140mb Prawa o ruchu drogowym, otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna"
    ],
    "links": [
      {
        "href": "/poradnik-kupujacego",
        "label": "Poradnik kupującego — checklista oględzin"
      },
      {
        "href": "/vin",
        "label": "Dekoder VIN"
      }
    ]
  },
  "B2": {
    "id": "B2",
    "kind": "check",
    "title": "Auto z UE bez polskiej rejestracji",
    "short": "Akcyza 18,6%, badanie, tłumaczenia: cena ogłoszenia to nie koszt całkowity.",
    "graphic": "budzet",
    "sections": [
      {
        "heading": "Co doliczyć i sprawdzić",
        "bullets": [
          "Akcyza 18,6% podstawy opodatkowania (silnik powyżej 2000 cm³), deklaracja AKC-US do 14 dni od powstania obowiązku, zapłata nie później niż w dniu rejestracji.",
          "Dokumenty z kraju pochodzenia, dowód własności/ciągłość umów, badanie techniczne w Polsce, ewentualne tłumaczenia przysięgłe.",
          "Wniosek o rejestrację w 30 dni od sprowadzenia; kara za spóźnienie jak przy zakupie w Polsce.",
          "Auta z UE bywają po imporcie z USA — sprawdź historię VIN także poza CEPiK i stan świateł pod polskie wymagania ogólnie."
        ]
      }
    ],
    "answers": [
      {
        "label": "Akcyza z UE krok po kroku",
        "next": "E4"
      },
      {
        "label": "Badanie i światła",
        "next": "E5"
      },
      {
        "label": "Plan: sprowadzenie UE/USA",
        "next": "F2"
      }
    ],
    "sources": [
      "Ustawa o podatku akcyzowym art. 105 i formularz AKC-US (deklaracja do 14 dni od powstania obowiązku, nie później niż w dniu rejestracji), otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna",
      "gov.pl / Ministerstwo Infrastruktury „Rejestracja pojazdów” i art. 73aa oraz 140mb Prawa o ruchu drogowym, otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna",
      "Omówienia importu samochodów z USA otwarte w sesji 25.12.2026 (VAT, akcyza, cło zależne od pochodzenia i daty odprawy) — informacja ogólna; stawkę celną potwierdź w TARIC lub agencji celnej przed zakupem"
    ],
    "links": [
      {
        "href": "/poradniki/swiatla-4hi",
        "label": "Przewodnik: światła i homologacja"
      },
      {
        "href": "/vin",
        "label": "Dekoder VIN"
      }
    ]
  },
  "B3": {
    "id": "B3",
    "kind": "check",
    "title": "Import z USA / spoza UE",
    "short": "Title, odprawa, VAT, akcyza, transport: licz całość przed licytacją.",
    "graphic": "budzet",
    "sections": [
      {
        "heading": "Zmienne, które decydują o opłacalności",
        "bullets": [
          "Title: clean, salvage czy rebuilt — status wpływa na rejestrację, ubezpieczenie i wartość odsprzedaży; zdjęcia z aukcji zachowaj.",
          "Podatki przy odprawie w Polsce: VAT 23% od wartości celnej z cłem i akcyzą, akcyza 18,6%; cło zależy od kraju produkcji i daty odprawy (NIEPEWNOŚĆ — potwierdź w TARIC/agencji celnej).",
          "Transport, ubezpieczenie frachtu, opłaty portowe i agencji, dostosowanie świateł i badanie techniczne.",
          "Wniosek o rejestrację zasadniczo w 30 dni od dopuszczenia do obrotu; naprawa auta nie zawiesza tego terminu według omówień z sesji."
        ]
      }
    ],
    "answers": [
      {
        "label": "Akcyza i VAT przy imporcie",
        "next": "E4"
      },
      {
        "label": "Plan: sprowadzenie UE/USA",
        "next": "F2"
      },
      {
        "label": "Czerwone flagi importu",
        "next": "A7"
      }
    ],
    "sources": [
      "Omówienia importu samochodów z USA otwarte w sesji 25.12.2026 (VAT, akcyza, cło zależne od pochodzenia i daty odprawy) — informacja ogólna; stawkę celną potwierdź w TARIC lub agencji celnej przed zakupem",
      "Ustawa o podatku akcyzowym art. 105 i formularz AKC-US (deklaracja do 14 dni od powstania obowiązku, nie później niż w dniu rejestracji), otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna",
      "gov.pl / Ministerstwo Infrastruktury „Rejestracja pojazdów” i art. 73aa oraz 140mb Prawa o ruchu drogowym, otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna"
    ],
    "links": [
      {
        "href": "/poradniki/swiatla-4hi",
        "label": "Przewodnik: światła i homologacja"
      },
      {
        "href": "/vin",
        "label": "Dekoder VIN"
      }
    ]
  },
  "B4": {
    "id": "B4",
    "kind": "check",
    "title": "Projekt / auto bez dokumentów / na części",
    "short": "Kupujesz części i bazę, nie auto do jazdy: wycena jak za części.",
    "graphic": "ogledziny",
    "sections": [
      {
        "heading": "Zasady świadomego projektu",
        "bullets": [
          "Bez dokumentów i ciągłości własności nie zakładaj rejestracji — kupuj tylko, gdy części są warte ceny.",
          "Policz koszt transportu lawetą, miejsca postoju i utylizacji reszty; projekt bez budżetu na blacharkę kończy się ogłoszeniem „sprzedam projekt”.",
          "Sprawdź, czy VIN nie figuruje jako kradziony/wyrejestrowany, o ile dane są dostępne; nie kupuj auta o niejasnym pochodzeniu."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan: projekt albo części świadomie",
        "next": "F4"
      },
      {
        "label": "Korozja — czy baza ma sens",
        "next": "D1"
      }
    ],
    "sources": [
      "Przewodniki tematyczne gmt400.pl i Poradnik kupującego — szczegóły napraw i oględzin tam, tutaj kolejność decyzji zakupowej",
      "Usługa Historia Pojazdu gov.pl/CEPiK, opis otwarty w sesji 25.12.2026: numer rejestracyjny, VIN i data pierwszej rejestracji; raport ma charakter informacyjny"
    ],
    "links": [
      {
        "href": "/poradniki/korozja-progow",
        "label": "Przewodnik: korozja progów"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Przewodnik: gdzie kupić części"
      }
    ]
  },
  "C1": {
    "id": "C1",
    "kind": "check",
    "title": "VIN, RPO/SPID i zgodność wersji",
    "short": "Rocznik, silnik, napęd i wyposażenie z VIN i naklejki SPID, nie z ogłoszenia.",
    "graphic": "dokumenty",
    "sections": [
      {
        "heading": "Porównaj trzy źródła",
        "bullets": [
          "VIN pod szybą i na tabliczkach z VIN w dokumentach; dekoder VIN na tej stronie pokaże rocznik, model i silnik.",
          "Naklejka SPID w schowku: kody RPO mówią o silniku, skrzyni, przełożeniu mostu, G80, pakietach i kolorze — porównaj z autem.",
          "Rozjazd: inny silnik niż w VIN, brak SPID, świeżo malowana komora silnika — pytaj i dokumentuj, nie zgaduj."
        ]
      }
    ],
    "answers": [
      {
        "label": "Historia Pojazdu",
        "next": "C2"
      },
      {
        "label": "Silnik i wersja — co wybierasz",
        "next": "D2"
      }
    ],
    "sources": [
      "Przewodniki tematyczne gmt400.pl i Poradnik kupującego — szczegóły napraw i oględzin tam, tutaj kolejność decyzji zakupowej",
      "Usługa Historia Pojazdu gov.pl/CEPiK, opis otwarty w sesji 25.12.2026: numer rejestracyjny, VIN i data pierwszej rejestracji; raport ma charakter informacyjny"
    ],
    "links": [
      {
        "href": "/vin",
        "label": "Dekoder VIN"
      },
      {
        "href": "/narzedzia/rpo",
        "label": "Dekoder RPO / SPID"
      },
      {
        "href": "/poradniki/zamiennosc",
        "label": "Przewodnik: zamienność części"
      }
    ]
  },
  "C2": {
    "id": "C2",
    "kind": "check",
    "title": "Historia Pojazdu (CEPiK) krok po kroku",
    "short": "Numer rejestracyjny + VIN + data pierwszej rejestracji; raport informacyjny.",
    "graphic": "dokumenty",
    "sections": [
      {
        "heading": "Jak czytać raport",
        "bullets": [
          "Oś czasu: właściciele, badania techniczne z przebiegami (od 2014 r.), OC, status pojazdu, dane zagraniczne, jeśli są.",
          "Przebieg cofający się między badaniami, częste zmiany właścicieli i długie przerwy w OC wymagają wyjaśnienia.",
          "Brak wpisu nie znaczy brak szkody: naprawy poza ubezpieczeniem i historia zagraniczna mogą nie być widoczne."
        ]
      }
    ],
    "answers": [
      {
        "label": "Umowa i płatność",
        "next": "C3"
      },
      {
        "label": "Oględziny na żywo",
        "next": "A4"
      }
    ],
    "sources": [
      "Usługa Historia Pojazdu gov.pl/CEPiK, opis otwarty w sesji 25.12.2026: numer rejestracyjny, VIN i data pierwszej rejestracji; raport ma charakter informacyjny"
    ],
    "links": [
      {
        "href": "/vin",
        "label": "Dekoder VIN"
      }
    ]
  },
  "C3": {
    "id": "C3",
    "kind": "check",
    "title": "Umowa i bezpieczna płatność",
    "short": "Dane stron, VIN, cena, przebieg, stan i wyposażenie: umowa chroni obie strony.",
    "graphic": "formalnosci",
    "sections": [
      {
        "heading": "Co wpisać i jak płacić",
        "bullets": [
          "Data i miejsce, dane sprzedającego i kupującego, marka/model/rok, VIN, numer rejestracyjny, przebieg, cena i sposób zapłaty.",
          "Wady znane sprzedającemu i ustalenia (np. drugi komplet kół, części) wpisz do umowy — ustne obietnice znikają po zapłacie.",
          "Płać w sposób możliwy do udokumentowania; zaliczkę tylko z pisemnym potwierdzeniem i danymi właściciela z dokumentów.",
          "Odbierz: dowód rejestracyjny, kluczyki, dokumenty OC, ewentualną kartę pojazdu w starszych autach i ciągłość umów."
        ]
      }
    ],
    "answers": [
      {
        "label": "PCC-3 po umowie",
        "next": "E1"
      },
      {
        "label": "Rejestracja w 30 dni",
        "next": "E2"
      },
      {
        "label": "Plan zakupu w Polsce",
        "next": "F1"
      }
    ],
    "sources": [
      "Ustawa o podatku od czynności cywilnoprawnych (art. 4, 6, 7, 10) i omówienia PCC-3 otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna; potwierdź aktualny stan przed transakcją",
      "gov.pl / Ministerstwo Infrastruktury „Rejestracja pojazdów” i art. 73aa oraz 140mb Prawa o ruchu drogowym, otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna",
      "Przewodniki tematyczne gmt400.pl i Poradnik kupującego — szczegóły napraw i oględzin tam, tutaj kolejność decyzji zakupowej"
    ],
    "links": [
      {
        "href": "/poradnik-kupujacego",
        "label": "Poradnik kupującego — checklista oględzin"
      }
    ]
  },
  "D1": {
    "id": "D1",
    "kind": "check",
    "title": "Korozja: progi, rama, mocowania — ocena zakupowa",
    "short": "Miękki metal w punktach nośnych dyskwalifikuje; powierzchowna rdza jest do negocjacji.",
    "graphic": "ogledziny",
    "sections": [
      {
        "heading": "Gdzie pukać i co dyskwalifikuje",
        "bullets": [
          "Progi pod drzwiami, narożniki kabiny za drzwiami, podłoga przy mocowaniach foteli i pasów.",
          "Rama przy mocowaniach resorów/wahaczy, poprzeczki, okolice zbiornika paliwa i tylnego zderzaka.",
          "Perforacja ramy lub mocowań budy = poważna blacharka; cena musi to odzwierciedlać albo odchodzisz.",
          "Naprawa progów, panele i zabezpieczenie: przewodnik korozji progów."
        ]
      }
    ],
    "answers": [
      {
        "label": "Negocjacje i rezerwa",
        "next": "F3"
      },
      {
        "label": "Projekt świadomie",
        "next": "F4"
      }
    ],
    "sources": [
      "Przewodniki tematyczne gmt400.pl i Poradnik kupującego — szczegóły napraw i oględzin tam, tutaj kolejność decyzji zakupowej"
    ],
    "links": [
      {
        "href": "/poradniki/korozja-progow",
        "label": "Przewodnik: korozja progów"
      }
    ],
    "partIds": [
      "miernik-lakieru",
      "endoskop"
    ],
    "toolNames": [
      "Magnes na teleskopie"
    ]
  },
  "D2": {
    "id": "D2",
    "kind": "check",
    "title": "Silnik: TBI, Vortec, diesel 6.5, big-block",
    "short": "1988–1995 TBI, 1996–2000 Vortec CSFI/MPFI, diesel 6.5 osobna bajka serwisowa.",
    "graphic": "ogledziny",
    "sections": [
      {
        "heading": "Wybór silnika to wybór serwisu",
        "bullets": [
          "TBI (1988–1995): prosty, słabszy, diagnostyka ALDL; Vortec (1996–2000): mocniejszy, OBD-II, wrażliwy na paliwo i zapłon.",
          "Diesel 6.5: moment i klimat, ale osobne części, PMD/FSD i chłodzenie; kupuj tylko świadomie.",
          "Zimny rozruch, dym, stuki, wycieki z uszczelek kolektora, ciśnienie oleju i temperatura w jeździe próbnej.",
          "Kompresja i ciśnienie paliwa rozstrzygają więcej niż deklaracje sprzedającego."
        ]
      }
    ],
    "answers": [
      {
        "label": "Skrzynia i napęd",
        "next": "D3"
      },
      {
        "label": "Skaner na oględziny",
        "next": "G1"
      }
    ],
    "sources": [
      "Przewodniki tematyczne gmt400.pl i Poradnik kupującego — szczegóły napraw i oględzin tam, tutaj kolejność decyzji zakupowej"
    ],
    "links": [
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      },
      {
        "href": "/kody-obd",
        "label": "Kody błędów OBD"
      },
      {
        "href": "/poradniki/skaner-diagnostyczny",
        "label": "Przewodnik: skaner diagnostyczny — co kupić"
      }
    ],
    "partIds": [
      "kompresjometr",
      "manometr-paliwa"
    ],
    "toolNames": [
      "Multimetr cyfrowy"
    ]
  },
  "D3": {
    "id": "D3",
    "kind": "check",
    "title": "Skrzynia automatyczna i napęd 4x4",
    "short": "4L60-E/4L80-E, reduktor i przedni most: testuj na zimno, ciepło i pod obciążeniem.",
    "graphic": "ogledziny",
    "sections": [
      {
        "heading": "Test, który wykrywa drogie usterki",
        "bullets": [
          "Włączanie D/R bez opóźnienia i szarpnięcia, zmiany biegów bez ślizgania, lock-up konwertera w trasie.",
          "Olej skrzyni: poziom, kolor i zapach spalenizny; świeży olej przed sprzedażą może maskować problem.",
          "4x4: włączanie trybów zgodnie z instrukcją rocznika, hałasy przedniego mostu i reduktora, wycieki.",
          "Przełożenie mostu i G80 sprawdzisz po kodach RPO; szczegóły w przewodnikach skrzyni i napędu."
        ]
      }
    ],
    "answers": [
      {
        "label": "Hamulce i kierownica",
        "next": "D4"
      },
      {
        "label": "Negocjacje i rezerwa",
        "next": "F3"
      }
    ],
    "sources": [
      "Przewodniki tematyczne gmt400.pl i Poradnik kupującego — szczegóły napraw i oględzin tam, tutaj kolejność decyzji zakupowej"
    ],
    "links": [
      {
        "href": "/poradniki/skrzynia-4l60e",
        "label": "Przewodnik: skrzynia 4L60-E"
      },
      {
        "href": "/poradniki/naped-4x4",
        "label": "Przewodnik: napęd 4x4"
      },
      {
        "href": "/narzedzia/rpo",
        "label": "Dekoder RPO / SPID"
      }
    ]
  },
  "D4": {
    "id": "D4",
    "kind": "check",
    "title": "Hamulce, ABS, kierownica, zawieszenie",
    "short": "Miękki pedał, kontrolka ABS i luz kierownicy to koszty, nie „drobiazgi”.",
    "graphic": "ogledziny",
    "sections": [
      {
        "heading": "Bezpieczeństwo przed kosmetyką",
        "bullets": [
          "Pedał hamulca twardy i nie opada pod stałym naciskiem; auto hamuje prosto, bez bicia i ściągania.",
          "Kontrolka ABS gaśnie po uruchomieniu; świecąca oznacza diagnostykę, nie wymianę bezpiecznika.",
          "Luz kierownicy, stuki zawieszenia, wycieki przekładni i pompy wspomagania, wiek opon DOT.",
          "Szczegóły: przewodniki hamulców/ABS oraz kierownicy i zawieszenia."
        ]
      }
    ],
    "answers": [
      {
        "label": "Checklista oględzin",
        "next": "G1"
      },
      {
        "label": "Plan zakupu w Polsce",
        "next": "F1"
      }
    ],
    "sources": [
      "Przewodniki tematyczne gmt400.pl i Poradnik kupującego — szczegóły napraw i oględzin tam, tutaj kolejność decyzji zakupowej"
    ],
    "links": [
      {
        "href": "/poradniki/hamulce-abs",
        "label": "Przewodnik: hamulce i ABS"
      },
      {
        "href": "/poradniki/kierownica-zawieszenie",
        "label": "Przewodnik: kierownica i zawieszenie"
      },
      {
        "href": "/poradniki/felgi-opony",
        "label": "Przewodnik: felgi i opony"
      }
    ],
    "partIds": [
      "tester-plynu"
    ],
    "toolNames": [
      "Manometr do opon"
    ]
  },
  "E1": {
    "id": "E1",
    "kind": "info",
    "title": "PCC-3: kto płaci, ile i kiedy",
    "short": "2% wartości rynkowej, 14 dni od umowy, przy zakupie od osoby prywatnej.",
    "graphic": "formalnosci",
    "sections": [
      {
        "heading": "Zasady ogólnie",
        "bullets": [
          "Kupujący składa PCC-3 i płaci podatek w 14 dni od zawarcia umowy; podstawą jest wartość rynkowa, niekoniecznie cena z umowy.",
          "Zakup na fakturę VAT zasadniczo nie podlega PCC — decyduje charakter transakcji, potwierdź przed zakupem.",
          "Zwolnienie sprzedaży rzeczy ruchomej do 3 000 zł podstawy od 3.11.2026 według omówień z sesji; przy GMT400 zwykle nie ma zastosowania.",
          "Umowy nie dołącza się standardowo do PCC-3, ale zachowaj ją na wypadek pytań urzędu."
        ]
      }
    ],
    "answers": [
      {
        "label": "Rejestracja w 30 dni",
        "next": "E2"
      },
      {
        "label": "Plan zakupu w Polsce",
        "next": "F1"
      }
    ],
    "sources": [
      "Ustawa o podatku od czynności cywilnoprawnych (art. 4, 6, 7, 10) i omówienia PCC-3 otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna; potwierdź aktualny stan przed transakcją"
    ]
  },
  "E2": {
    "id": "E2",
    "kind": "info",
    "title": "Rejestracja: wniosek w 30 dni, kary",
    "short": "500 zł za spóźnienie, 1 000 zł po 180 dniach; sprzedający zgłasza zbycie w 30 dni.",
    "graphic": "formalnosci",
    "sections": [
      {
        "heading": "Terminy ogólnie",
        "bullets": [
          "Właściciel składa wniosek o rejestrację w 30 dni od nabycia w Polsce, sprowadzenia z UE albo dopuszczenia do obrotu spoza UE.",
          "Kara: 500 zł za wniosek po terminie, 1 000 zł po 180 dniach (osoba prywatna); sprzedający bez zgłoszenia zbycia w 30 dni: 250 zł.",
          "Opłaty orientacyjnie: dowód ze znakami 66,50 zł, pozwolenie czasowe 13,50 zł, tablice 80 zł.",
          "Uszkodzony projekt bez badania też podlega obowiązkowi wniosku według stanowisk przywołanych w sesji — nie zakładaj wyjątku."
        ]
      }
    ],
    "answers": [
      {
        "label": "OC po zakupie",
        "next": "E3"
      },
      {
        "label": "Plan zakupu w Polsce",
        "next": "F1"
      }
    ],
    "sources": [
      "gov.pl / Ministerstwo Infrastruktury „Rejestracja pojazdów” i art. 73aa oraz 140mb Prawa o ruchu drogowym, otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna"
    ]
  },
  "E3": {
    "id": "E3",
    "kind": "info",
    "title": "OC po zakupie: polisa przechodzi, nie odnawia się",
    "short": "Brak OC kupujesz najpóźniej w dniu nabycia; ani jednego dnia przerwy.",
    "graphic": "formalnosci",
    "sections": [
      {
        "heading": "Zasady ogólnie",
        "bullets": [
          "Ważna umowa OC sprzedającego przechodzi na nabywcę z mocy prawa; możesz jeździć do końca okresu albo wypowiedzieć ją pisemnie.",
          "Przejęta polisa nie odnawia się automatycznie — przed jej końcem zawrzyj własną.",
          "Auto bez ważnego OC: nowa polisa najpóźniej w dniu nabycia, przed pierwszą jazdą.",
          "Ubezpieczyciel może przeliczyć składkę przejętej polisy według Twojej historii — zapytaj o dopłatę przed decyzją."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan zakupu w Polsce",
        "next": "F1"
      },
      {
        "label": "Formalności — przegląd",
        "next": "A6"
      }
    ],
    "sources": [
      "Art. 31 ustawy o ubezpieczeniach obowiązkowych i omówienia zasad OC po zakupie otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna"
    ]
  },
  "E4": {
    "id": "E4",
    "kind": "info",
    "title": "Akcyza: UE (AKC-US) i import spoza UE",
    "short": "18,6% powyżej 2000 cm³; z UE deklaracja AKC-US, z USA akcyza w odprawie.",
    "graphic": "formalnosci",
    "sections": [
      {
        "heading": "Zasady ogólnie",
        "bullets": [
          "Stawka dla samochodu osobowego powyżej 2000 cm³: 18,6% podstawy opodatkowania; do 2000 cm³: 3,1%. GMT400 spalinowy to praktycznie zawsze 18,6%, gdy akcyza jest należna.",
          "Nabycie z UE: deklaracja AKC-US do 14 dni od powstania obowiązku, nie później niż w dniu rejestracji; zapłata zasadniczo w 30 dni i nie później niż w dniu rejestracji.",
          "Import spoza UE: akcyza rozliczana w procedurze importowej od wartości celnej powiększonej o cło; VAT 23% przy odprawie w Polsce od podstawy z cłem i akcyzą.",
          "Cło zależy od kraju produkcji i daty odprawy — omówienia z sesji wskazują 0% dla aut wyprodukowanych w USA od 1.07.2026 i 10% w innych przypadkach. NIEPEWNOŚĆ: potwierdź w TARIC/agencji celnej."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan sprowadzenia UE/USA",
        "next": "F2"
      },
      {
        "label": "Budżet całkowity",
        "next": "A2"
      }
    ],
    "sources": [
      "Ustawa o podatku akcyzowym art. 105 i formularz AKC-US (deklaracja do 14 dni od powstania obowiązku, nie później niż w dniu rejestracji), otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna",
      "Omówienia importu samochodów z USA otwarte w sesji 25.12.2026 (VAT, akcyza, cło zależne od pochodzenia i daty odprawy) — informacja ogólna; stawkę celną potwierdź w TARIC lub agencji celnej przed zakupem"
    ]
  },
  "E5": {
    "id": "E5",
    "kind": "info",
    "title": "Badanie techniczne i światła — ogólnie",
    "short": "Auto z zagranicy przechodzi badanie w Polsce; światła USA wymagają oceny zgodności.",
    "graphic": "formalnosci",
    "sections": [
      {
        "heading": "Co ustalić przed zakupem",
        "bullets": [
          "Pojazd sprowadzony zasadniczo wymaga badania technicznego przed rejestracją; zakres zależy od dokumentów i kraju pochodzenia.",
          "Reflektory i oświetlenie w wersji USA różnią się od europejskich wymagań — koszt i sposób dostosowania ustal z diagnostą przed zakupem, nie po.",
          "Hak, LPG, lift i inne zmiany konstrukcyjne: wpisy w dokumentach i legalność sprawdź przed zapłatą.",
          "Szczegóły świateł i homologacji ogólnie: przewodnik świateł 4-Hi. To informacja ogólna, nie porada prawna."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan sprowadzenia UE/USA",
        "next": "F2"
      },
      {
        "label": "Oględziny mechaniki",
        "next": "A5"
      }
    ],
    "sources": [
      "gov.pl / Ministerstwo Infrastruktury „Rejestracja pojazdów” i art. 73aa oraz 140mb Prawa o ruchu drogowym, otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna",
      "Przewodniki tematyczne gmt400.pl i Poradnik kupującego — szczegóły napraw i oględzin tam, tutaj kolejność decyzji zakupowej"
    ],
    "links": [
      {
        "href": "/poradniki/swiatla-4hi",
        "label": "Przewodnik: światła i homologacja"
      }
    ]
  },
  "F1": {
    "id": "F1",
    "kind": "solution",
    "title": "Plan: zakup zarejestrowanego GMT400 w Polsce",
    "short": "Historia → oględziny → umowa → OC → PCC-3 → rejestracja w 30 dni.",
    "graphic": "formalnosci",
    "sections": [
      {
        "heading": "Kolejność krok po kroku",
        "bullets": [
          "1. VIN i Historia Pojazdu, zgodność dokumentów, badanie i OC.",
          "2. Oględziny na zimno i na podnośniku, jazda próbna, skaner; budżet całkowity z rezerwą.",
          "3. Umowa z VIN, przebiegiem, ceną i wadami; płatność udokumentowana; odbiór dokumentów i kluczyków.",
          "4. OC: przejęta polisa albo nowa najpóźniej w dniu nabycia, bez przerwy.",
          "5. PCC-3 i podatek w 14 dni, gdy należny; wniosek o rejestrację w 30 dni.",
          "6. Pakiet startowy: płyny, filtry, hamulce, opony według DOT, drobiazgi zapłonu."
        ]
      }
    ],
    "answers": [
      {
        "label": "Checklista oględzin do zabrania",
        "next": "G1"
      },
      {
        "label": "Negocjacje i rezerwa na serwis",
        "next": "F3"
      }
    ],
    "sources": [
      "gov.pl / Ministerstwo Infrastruktury „Rejestracja pojazdów” i art. 73aa oraz 140mb Prawa o ruchu drogowym, otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna",
      "Ustawa o podatku od czynności cywilnoprawnych (art. 4, 6, 7, 10) i omówienia PCC-3 otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna; potwierdź aktualny stan przed transakcją",
      "Art. 31 ustawy o ubezpieczeniach obowiązkowych i omówienia zasad OC po zakupie otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna",
      "Usługa Historia Pojazdu gov.pl/CEPiK, opis otwarty w sesji 25.12.2026: numer rejestracyjny, VIN i data pierwszej rejestracji; raport ma charakter informacyjny"
    ],
    "links": [
      {
        "href": "/poradnik-kupujacego",
        "label": "Poradnik kupującego — checklista oględzin"
      },
      {
        "href": "/poradniki/skaner-diagnostyczny",
        "label": "Przewodnik: skaner diagnostyczny — co kupić"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Przewodnik: gdzie kupić części"
      }
    ],
    "partIds": [
      "skaner-ogledziny"
    ]
  },
  "F2": {
    "id": "F2",
    "kind": "solution",
    "title": "Plan: sprowadzenie GMT400 z UE lub USA",
    "short": "Koszt całkowity przed zakupem: akcyza, VAT/cło, transport, badanie, światła.",
    "graphic": "budzet",
    "sections": [
      {
        "heading": "Kolejność krok po kroku",
        "bullets": [
          "1. Historia VIN także poza Polską, status title przy USA, zdjęcia i dokumenty przed zapłatą.",
          "2. Budżet: cena + transport + akcyza 18,6% + VAT/cło przy imporcie + badanie + dostosowanie świateł + rejestracja.",
          "3. Z UE: AKC-US do 14 dni od obowiązku, zapłata nie później niż w dniu rejestracji; wniosek o rejestrację w 30 dni od sprowadzenia.",
          "4. Z USA: odprawa i dopuszczenie do obrotu, potem wniosek o rejestrację zasadniczo w 30 dni; naprawa nie zawiesza terminu.",
          "5. OC i badanie techniczne przed jazdą po drogach publicznych."
        ]
      }
    ],
    "answers": [
      {
        "label": "Akcyza i VAT — zasady",
        "next": "E4"
      },
      {
        "label": "Budżet całkowity",
        "next": "A2"
      }
    ],
    "sources": [
      "Ustawa o podatku akcyzowym art. 105 i formularz AKC-US (deklaracja do 14 dni od powstania obowiązku, nie później niż w dniu rejestracji), otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna",
      "Omówienia importu samochodów z USA otwarte w sesji 25.12.2026 (VAT, akcyza, cło zależne od pochodzenia i daty odprawy) — informacja ogólna; stawkę celną potwierdź w TARIC lub agencji celnej przed zakupem",
      "gov.pl / Ministerstwo Infrastruktury „Rejestracja pojazdów” i art. 73aa oraz 140mb Prawa o ruchu drogowym, otwarte w sesji 25.12.2026 — informacja ogólna, nie porada prawna"
    ],
    "links": [
      {
        "href": "/poradniki/swiatla-4hi",
        "label": "Przewodnik: światła i homologacja"
      },
      {
        "href": "/vin",
        "label": "Dekoder VIN"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Przewodnik: gdzie kupić części"
      }
    ]
  },
  "F3": {
    "id": "F3",
    "kind": "solution",
    "title": "Plan: negocjacje i rezerwa na serwis",
    "short": "Negocjuj udokumentowane wady, zostaw rezerwę na pierwszą niespodziankę.",
    "graphic": "budzet",
    "sections": [
      {
        "heading": "Jak nie przepłacić",
        "bullets": [
          "Argumenty cenowe: korozja udokumentowana zdjęciami, opony po DOT, hamulce, kody ze skanera, brak pakietu startowego.",
          "Nie negocjuj „bo tak” — pokaż koszt naprawy z przewodników i cen części; sprzedający szanuje konkret.",
          "Rezerwa po zakupie jest częścią budżetu, nie porażką negocjacji; auto 25–35-letnie zawsze coś pokaże.",
          "Jeśli cena po doliczeniu wad przekracza budżet całkowity, odejdź — GMT400 jeszcze będzie."
        ]
      }
    ],
    "answers": [
      {
        "label": "Czerwone flagi",
        "next": "A7"
      },
      {
        "label": "Plan zakupu w Polsce",
        "next": "F1"
      }
    ],
    "sources": [
      "Przewodniki tematyczne gmt400.pl i Poradnik kupującego — szczegóły napraw i oględzin tam, tutaj kolejność decyzji zakupowej"
    ],
    "links": [
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Przewodnik: gdzie kupić części"
      },
      {
        "href": "/poradniki/zamiennosc",
        "label": "Przewodnik: zamienność części"
      }
    ],
    "partIds": [
      "miernik-lakieru"
    ]
  },
  "F4": {
    "id": "F4",
    "kind": "solution",
    "title": "Plan: projekt albo dawca części — świadomie",
    "short": "Wycena jak za części, transport i miejsce policzone, bez złudzeń rejestracji.",
    "graphic": "ogledziny",
    "sections": [
      {
        "heading": "Kiedy projekt ma sens",
        "bullets": [
          "Części warte ceny: silnik, skrzynia, mosty, wnętrze, blachy; rama i dokumenty decydują, czy to baza, czy dawca.",
          "Budżet blacharki i mechaniki przed zakupem, nie po; projekt bez budżetu to magazyn części.",
          "Pochodzenie i VIN jasne, umowa kupna części/auta na części, transport lawetą w cenie całkowitej."
        ]
      }
    ],
    "answers": [
      {
        "label": "Korozja — ocena bazy",
        "next": "D1"
      },
      {
        "label": "Gdzie kupić części",
        "next": "A2"
      }
    ],
    "sources": [
      "Przewodniki tematyczne gmt400.pl i Poradnik kupującego — szczegóły napraw i oględzin tam, tutaj kolejność decyzji zakupowej"
    ],
    "links": [
      {
        "href": "/poradniki/korozja-progow",
        "label": "Przewodnik: korozja progów"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Przewodnik: gdzie kupić części"
      },
      {
        "href": "/poradniki/zamiennosc",
        "label": "Przewodnik: zamienność części"
      }
    ]
  },
  "G1": {
    "id": "G1",
    "kind": "solution",
    "title": "Checklista oględzin GMT400 do zabrania",
    "short": "Dokumenty, zimny rozruch, rama, skrzynia, 4x4, hamulce, skaner, jazda próbna.",
    "graphic": "ogledziny",
    "sections": [
      {
        "heading": "Zabierz na oględziny",
        "bullets": [
          "Dokumenty: VIN zgodny, Historia Pojazdu, badanie, OC, ciągłość umów, SPID/RPO.",
          "Na zimno: rozruch, dym, stuki, wycieki; pod autem: rama, progi, mocowania, zbiornik, przewody hamulcowe.",
          "Jazda: skrzynia na zimno i ciepło, 4x4, hamowanie prosto, luz kierownicy, temperatura i ciśnienie oleju.",
          "Skaner: kody, dane na żywo, readiness; narzędzia: latarka, miernik lakieru, magnes, multimetr, manometr opon.",
          "Pełna checklista z polami do odhaczenia: Poradnik kupującego."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan zakupu w Polsce",
        "next": "F1"
      },
      {
        "label": "Jaki skaner kupić",
        "next": "A5"
      }
    ],
    "sources": [
      "Przewodniki tematyczne gmt400.pl i Poradnik kupującego — szczegóły napraw i oględzin tam, tutaj kolejność decyzji zakupowej",
      "Usługa Historia Pojazdu gov.pl/CEPiK, opis otwarty w sesji 25.12.2026: numer rejestracyjny, VIN i data pierwszej rejestracji; raport ma charakter informacyjny"
    ],
    "links": [
      {
        "href": "/poradnik-kupujacego",
        "label": "Poradnik kupującego — checklista oględzin"
      },
      {
        "href": "/poradniki/skaner-diagnostyczny",
        "label": "Przewodnik: skaner diagnostyczny — co kupić"
      },
      {
        "href": "/vin",
        "label": "Dekoder VIN"
      },
      {
        "href": "/narzedzia/rpo",
        "label": "Dekoder RPO / SPID"
      }
    ],
    "partIds": [
      "miernik-lakieru",
      "skaner-ogledziny",
      "endoskop"
    ],
    "toolNames": [
      "Latarka czołowa i lusterko inspekcyjne",
      "Multimetr cyfrowy",
      "Manometr do opon"
    ]
  }
};
