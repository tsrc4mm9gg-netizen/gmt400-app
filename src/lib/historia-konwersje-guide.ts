import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik historia / wersje / konwersje GMT400 — drzewko 29 węzłów.
 * Fakty wyłącznie ze źródeł otwartych w sesji 25.12.2026 (zestawienia
 * roczników, Escalade/Denali, grille swap, deska 1995, opis obwodu
 * tempomatu GM, instrukcja Suburban 1999, MotorTrend 14-bolt).
 * Numery modułu tempomatu i wiązki deski 1995 oznaczone NIEPEWNOŚĆ.
 * Części: tylko wyszukiwanie Amazon z tagiem, bez ASIN i cen.
 */
export const HISTORIA_KONWERSJE_START = 'S';
export const HISTORIA_KONWERSJE_PARTS: GuidePart[] = [
  {
    "id": "grille-94",
    "name": "Grille Chevrolet/GMC 1994–1998 (shell)",
    "number": "Grille shell 1994-98 GMT400",
    "fitment": "Chevy albo GMC — nie zamienne logo/sidemarkery",
    "note": "Dobierz pod typ reflektorów: composite albo sealed beam.",
    "search": "1994 1995 1996 1997 1998 Chevy GMT400 grille shell"
  },
  {
    "id": "filler-center",
    "name": "Panel wypełniający pod grille (center filler)",
    "number": "Front bumper filler panel center",
    "fitment": "1994–1998; przy swapie ze starszego rocznika obowiązkowy",
    "note": "Bez niego zostaje szczelina nad zderzakiem.",
    "search": "GMT400 front bumper filler panel center 1994-1998"
  },
  {
    "id": "filler-corner",
    "name": "Narożne panele wypełniające (para)",
    "number": "Bumper filler corner pair",
    "fitment": "1994–1998, lewy i prawy",
    "search": "GMT400 bumper filler corner panel pair"
  },
  {
    "id": "sidemarker",
    "name": "Lampy boczne sidemarker 1994–1998",
    "number": "Sidemarker lamp GMT400 late",
    "fitment": "Chevy ≠ GMC i wczesne ≠ późne",
    "note": "Źródła wprost: sidemarkery nie wymieniają się między Chevy/GMC ani early/late.",
    "search": "1994-1998 GMT400 sidemarker corner lamp"
  },
  {
    "id": "parking-lamp",
    "name": "Lampy postojowe/kierunkowskazy w zderzaku 1994–1998",
    "number": "Parking turn signal lamp bumper",
    "fitment": "1994–1998 (wcześniej w grille)",
    "search": "1994-1998 Chevy truck parking turn signal lamp bumper"
  },
  {
    "id": "composite-headlight",
    "name": "Reflektor composite 1990–1998 (9005/9006)",
    "number": "Composite headlamp 9005 9006",
    "fitment": "1990–1998; ten sam reflektor, inne otoczenie grille",
    "note": "Wersja EU/asymetryczna — sprawdź przed przeglądem w Polsce.",
    "search": "1990-1998 GMT400 composite headlight assembly 9005 9006"
  },
  {
    "id": "escalade-grille",
    "name": "Grille Cadillac Escalade 1999–2000",
    "number": "Escalade grille 1999 2000 GMT400",
    "fitment": "Tylko z front clipem Denali/Escalade, nie do zwykłego Tahoe",
    "note": "Różnica Denali vs Escalade to głównie grille i emblematy.",
    "search": "1999 2000 Cadillac Escalade grille GMT400"
  },
  {
    "id": "cruise-stalk",
    "name": "Manetka multifunction z tempomatem",
    "number": "Turn signal cruise wiper stalk",
    "fitment": "Wg rocznika i funkcji: cruise, wycieraczki przerywane, światła",
    "note": "Kilka wersji manetki — porównaj złącze i funkcje przed zakupem.",
    "search": "GMT400 multifunction turn signal stalk cruise control"
  },
  {
    "id": "cruise-module",
    "name": "Moduł tempomatu ze stepperem i linką",
    "number": "Cruise control module stepper cable",
    "fitment": "Późne GMT400; potwierdź numer po VIN/roczniku",
    "note": "NIEPEWNOŚĆ numeru — nie kupuj po samym zdjęciu.",
    "search": "1996 1997 1998 1999 GM truck cruise control module cable"
  },
  {
    "id": "brake-switch",
    "name": "Włącznik świateł stopu z obwodem tempomatu",
    "number": "Stoplamp switch cruise GMT400",
    "fitment": "Wg rocznika; dwa obwody: NO i NC",
    "search": "GMT400 stoplamp brake light switch cruise control"
  },
  {
    "id": "trailer-brake-controller",
    "name": "Sterownik hamulców elektrycznych przyczepy",
    "number": "Proportional trailer brake controller",
    "fitment": "Przyczepy z hamulcami elektrycznymi (USA); w PL częściej najazdowe",
    "search": "proportional trailer brake controller truck"
  },
  {
    "id": "socket-7pin",
    "name": "Gniazdo przyczepy 7-pin RV + wiązka",
    "number": "7 pin trailer socket harness",
    "fitment": "Heavy-duty trailer wiring; kolory wg instrukcji GM",
    "search": "7 pin RV trailer socket wiring harness truck"
  },
  {
    "id": "hitch-receiver",
    "name": "Hak receiver 2 cale, klasa III/IV",
    "number": "Class III IV receiver hitch GMT400",
    "fitment": "Pod model/nadwozie; limit haka ≠ limit auta",
    "note": "W Polsce: homologacja i wpis DMC przyczepy w dowodzie decydują.",
    "search": "GMT400 Suburban Tahoe class 3 receiver hitch 2 inch"
  },
  {
    "id": "ubolts-14",
    "name": "U-bolty i płyty pod most 14-bolt",
    "number": "U-bolt kit 14 bolt axle",
    "fitment": "Średnica rury 14-bolt większa niż 10-bolt",
    "note": "U-boltów nie używaj ponownie.",
    "search": "GM 14 bolt axle U-bolt kit spring plate"
  },
  {
    "id": "ujoint-447",
    "name": "Krzyżak konwersyjny Precision 447",
    "number": "Precision 447 conversion U-joint",
    "fitment": "Swap 10-bolt → 6-lug 14-bolt SF (R3 → 1350 wg źródła)",
    "note": "Potwierdź rozmiar jarzma przed zakupem.",
    "search": "Precision 447 conversion universal joint"
  },
  {
    "id": "diff-gasket-14",
    "name": "Uszczelka pokrywy mostu 14-bolt + olej przekładniowy",
    "number": "14 bolt differential cover gasket",
    "fitment": "9,5 SF albo 10,5 FF — inne pokrywy",
    "search": "GM 14 bolt differential cover gasket 9.5 10.5"
  }
];
export const HISTORIA_KONWERSJE_TOOLS: GuideTool[] = [
  {
    "name": "Zestaw narzędzi do tapicerki i klipsów",
    "search": "auto trim removal tool kit clips"
  },
  {
    "name": "Torx i nasadki 7 mm / 10 mm / 15 mm",
    "search": "torx socket set metric 7mm 10mm"
  },
  {
    "name": "Multimetr samochodowy",
    "search": "digital multimeter automotive"
  },
  {
    "name": "Próbnik napięcia 12 V",
    "search": "12v automotive test light"
  },
  {
    "name": "Klucz dynamometryczny",
    "search": "torque wrench 1/2 drive"
  },
  {
    "name": "Podnośnik i kobyłki o udźwigu pod SUV",
    "search": "heavy duty jack stands 6 ton"
  },
  {
    "name": "Tester gniazda przyczepy 7-pin",
    "search": "7 pin trailer socket tester"
  },
  {
    "name": "Zaciskarka i koszulki termokurczliwe z klejem",
    "search": "crimping tool heat shrink connectors kit"
  },
  {
    "name": "Skaner OBD-II z danymi na żywo",
    "search": "OBD2 scanner live data"
  },
  {
    "name": "Miarka, suwmiarka i marker do oznaczeń wiązek",
    "search": "digital caliper measuring tape"
  }
];
export const HISTORIA_KONWERSJE_GRAPHICS: Record<string, GuideGraphic> = {
  "grille-generacje": {
    "id": "grille-generacje",
    "src": "/historia-konwersje-illustrations/grille-generacje.svg",
    "alt": "Schemat blueprint trzech przodów GMT400: quad sealed beam, composite wczesny i grille 1994-1998",
    "plate": "Plansza 1",
    "view": "Grille i reflektory",
    "caption": "Trzy układy świateł: mini-quad 1988–1989, composite od 1990 i grille 1994+ z lampami w zderzaku.",
    "legend": [
      "1 — quad sealed beam 1988–1989 (wyższe wersje)",
      "2 — composite 1990–1993, kierunki w grille",
      "3 — grille 1994–1998, kierunki w zderzaku",
      "4 — filler panel nad zderzakiem"
    ]
  },
  "deska-tempomat": {
    "id": "deska-tempomat",
    "src": "/historia-konwersje-illustrations/deska-tempomat.svg",
    "alt": "Schemat blueprint deski 1988-1994 i 1995+, manetki tempomatu, modułu ze stepperem i linki przepustnicy",
    "plate": "Plansza 2",
    "view": "Deska i tempomat",
    "caption": "Deska zmienia się w 1995 r. wraz z airbagiem; tempomat późnych roczników to moduł ze stepperem i linką.",
    "legend": [
      "1 — deska 1988–1994, radio z boku",
      "2 — deska 1995+, radio centralnie, airbag kierowcy",
      "3 — manetka multifunction z tempomatem",
      "4 — moduł tempomatu i linka do przepustnicy"
    ]
  },
  "escalade-denali": {
    "id": "escalade-denali",
    "src": "/historia-konwersje-illustrations/escalade-denali.svg",
    "alt": "Schemat blueprint front clipu Escalade i Denali: maska, błotniki, fascia, cladding i progi",
    "plate": "Plansza 3",
    "view": "Escalade / Denali",
    "caption": "Zaokrąglony front clip to komplet: fascia, lampy, maska, błotniki, zderzak i cladding — nie sam grille.",
    "legend": [
      "1 — fascia i grille (Escalade ≠ Denali)",
      "2 — reflektory i halogeny front clipu",
      "3 — maska i błotniki Denali/Escalade",
      "4 — cladding i zintegrowane progi"
    ]
  },
  "holowanie-14bolt": {
    "id": "holowanie-14bolt",
    "src": "/historia-konwersje-illustrations/holowanie-14bolt.svg",
    "alt": "Schemat blueprint haka z przyczepą, nacisku na hak oraz mostów 14-bolt semi-float i full-float",
    "plate": "Plansza 4",
    "view": "Holowanie i 14-bolt",
    "caption": "Limit holowania zależy od silnika i przełożenia; 14-bolt SF 9,5 cala 6-lug to swap zachowujący felgi 6×5,5.",
    "legend": [
      "1 — hak receiver i łańcuchy bezpieczeństwa",
      "2 — nacisk na hak ok. 10% masy przyczepy",
      "3 — 14-bolt SF 9,5 cala, 6 śrub koła",
      "4 — 14-bolt FF 10,5 cala, 8 śrub, piasta full-float"
    ]
  }
};
export const HISTORIA_KONWERSJE_VALUES: GuideValue[] = [
  {
    "label": "Grille facelift",
    "value": "1994 — szerszy, ścięty pas środkowy; CHMSL",
    "source": "zestawienia roczników otwarte w sesji"
  },
  {
    "label": "Deska i airbag kierowcy",
    "value": "1995 — nowa deska, boczki, lusterka; pasażer 1997",
    "source": "zestawienia roczników otwarte w sesji"
  },
  {
    "label": "Vortec CSFI zamiast TBI",
    "value": "1996 — 4.3/5.0/5.7 Vortec, OBD-II",
    "source": "zestawienia roczników otwarte w sesji"
  },
  {
    "label": "Escalade / Yukon Denali GMT400",
    "value": "1999–2000, 5.7 L31 255 KM, 4L60-E, 4WD",
    "source": "materiały Escalade/Denali otwarte w sesji"
  },
  {
    "label": "Tempomat późny — sygnał prędkości",
    "value": "4000 impulsów/milę z VCM, CKT 817",
    "source": "opis obwodu GM 1998 (kopia wtórna)"
  },
  {
    "label": "Suburban 2500 7.4 + 4.10",
    "value": "do 10 000 lb (4 540 kg) przyczepy wg instrukcji 1999",
    "source": "instrukcja właściciela Suburban 1999"
  },
  {
    "label": "Nacisk na hak (weight-carrying)",
    "value": "ok. 10% całkowitej masy przyczepy",
    "source": "instrukcja właściciela Suburban 1999"
  },
  {
    "label": "14-bolt SF 6-lug",
    "value": "koło zębate 9,5 cala, rozstaw 6×5,5, większe bębny",
    "source": "MotorTrend, materiały otwarte w sesji"
  },
  {
    "label": "Przełożenia RPO",
    "value": "GT4 = 3.73, GT5 = 4.10, G80 = blokada Eaton",
    "source": "materiały Suburban 2500 otwarte w sesji"
  },
  {
    "label": "Numery modułu tempomatu / deski",
    "value": "NIEPEWNOŚĆ — potwierdź po VIN i manualu GM",
    "source": "brak weryfikacji numeru w tej sesji"
  }
];
export const HISTORIA_KONWERSJE_NODES: Record<string, GuideNode> = {
  "S": {
    "id": "S",
    "kind": "start",
    "title": "Historia, wersje i konwersje GMT400 — od celu",
    "short": "Wybierz: rozpoznanie rocznika, grille, deska, Escalade/Denali, tempomat, holowanie albo 14-bolt.",
    "sections": [
      {
        "heading": "Jak działa to drzewko",
        "bullets": [
          "Najpierw ustal, co masz: rocznik, nadwozie, grille, deskę i wyposażenie z RPO. Konwersja bez tego to loteria.",
          "GMT400 to nie jeden model: pickupy 1988–1998, SUV-y do 1999/2000, ciężkie 2500/3500 dłużej. Części „z GMT400” nie zawsze pasują.",
          "Każdy plan kończy się listą części i weryfikacją. Ceny i ASIN celowo pomijamy — linki to wyszukiwanie na Amazon.de (tag tylko po ustawieniu go dla rynku DE)."
        ]
      },
      {
        "heading": "Zasada bezpieczeństwa",
        "bullets": [
          "Airbag, hamulce przyczepy i most to nie kosmetyka. Przy desce 1995+ i holowaniu trzymaj się manualu GM i przepisów PL.",
          "Konwersja nie zmienia dowodu rejestracyjnego: DMC przyczepy, homologacja haka i światła EU rozstrzygają w Polsce, nie katalog USA."
        ]
      }
    ],
    "answers": [
      {
        "label": "Historia i oś czasu 1988–2000",
        "next": "A1"
      },
      {
        "label": "Grille i reflektory — rozpoznaj i zamień",
        "next": "A3"
      },
      {
        "label": "Deska rozdzielcza — generacje i swap",
        "next": "A4"
      },
      {
        "label": "Escalade / Denali — czym są i konwersja",
        "next": "A5"
      },
      {
        "label": "Tempomat — brak albo nie działa",
        "next": "B4"
      },
      {
        "label": "Holowanie — ile naprawdę może",
        "next": "B5"
      },
      {
        "label": "Most 14-bolt — identyfikacja i swap",
        "next": "B6"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: Street Trucks Evolution of the Chevy i zestawienia roczników GMT400 1988–1998; opis własnymi słowami"
    ],
    "graphic": "grille-generacje",
    "links": [
      {
        "href": "/modele",
        "label": "Modele GMT400"
      },
      {
        "href": "/narzedzia/rpo",
        "label": "Dekoder RPO / SPID"
      },
      {
        "href": "/poradniki/zamiennosc",
        "label": "Przewodnik: zamienność części"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      }
    ]
  },
  "A1": {
    "id": "A1",
    "kind": "question",
    "title": "Historia GMT400: oś czasu 1988–2000",
    "short": "1988 debiut i IFS, 1994 grille, 1995 deska, 1996 Vortec, 1998 PassLock, 1999–2000 Escalade/Denali.",
    "sections": [
      {
        "heading": "Kamienie milowe",
        "bullets": [
          "1988: nowa generacja C/K i Sierra, niezależne zawieszenie przednie także w 4WD (torsion bars w K), silniki TBI i diesel 6.2.",
          "1990: wyższe wersje dostają reflektory composite zamiast quad sealed beam; 1992 przeprojektowane zegary.",
          "1994: nowy grille z szerszym pasem środkowym, trzecie światło stopu (CHMSL), diesel 6.5 zamiast 6.2.",
          "1995: nowa deska, boczki drzwi, lusterka, airbag kierowcy i 4-kanałowy ABS w lżejszych wersjach.",
          "1996: Vortec CSFI zamiast TBI, OBD-II, opcjonalne trzecie drzwi extended cab i push-button 4WD.",
          "1997: airbag pasażera; 1998: PassLock i ostatni pełny rok pickupów 1500 w tej budzie.",
          "1999–2000: Tahoe/Yukon/Suburban oraz Denali/Escalade kończą GMT400, gdy pickupy są już GMT800."
        ]
      },
      {
        "heading": "Dlaczego to ważne przy częściach",
        "bullets": [
          "Granice 1994 (grille) i 1995 (deska) są ważniejsze niż sama nazwa modelu. Zamawiaj po roczniku i typie świateł/deski.",
          "Zmiany w trakcie roku produkcji się zdarzały — przy wątpliwościach liczy się data produkcji i RPO, nie tylko rok w dowodzie."
        ]
      }
    ],
    "answers": [
      {
        "label": "Wersje, nadwozia i wyposażenie",
        "next": "A2"
      },
      {
        "label": "Silniki i skrzynie na osi czasu",
        "next": "A6"
      },
      {
        "label": "Identyfikacja po VIN i RPO",
        "next": "E1"
      },
      {
        "label": "Wróć do startu",
        "next": "S"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: Street Trucks Evolution of the Chevy i zestawienia roczników GMT400 1988–1998; opis własnymi słowami"
    ],
    "graphic": "grille-generacje",
    "links": [
      {
        "href": "/modele",
        "label": "Modele GMT400"
      },
      {
        "href": "/vin",
        "label": "Dekoder VIN"
      },
      {
        "href": "/narzedzia/rpo",
        "label": "Dekoder RPO / SPID"
      }
    ]
  },
  "A2": {
    "id": "A2",
    "kind": "question",
    "title": "Wersje i nadwozia: C/K, Tahoe, Yukon, Suburban",
    "short": "C = 2WD, K = 4WD; 1500/2500/3500 to klasa nośności, nie tylko znaczek.",
    "sections": [
      {
        "heading": "Mapa modeli",
        "bullets": [
          "Pickupy Chevrolet C/K i GMC Sierra: regular/extended/crew cab, fleetside i stepside (Sportside), 1500/2500/3500.",
          "SUV: Blazer/Yukon, od 1995 Tahoe/Yukon (2- i 4-drzwiowe), Suburban 1500 i 2500 — dłuższy rozstaw i większy bak.",
          "Wersje wyposażenia Chevy: W/T i Cheyenne (baza, często sealed beam), Scottsdale, Silverado; GMC: SL, SLE, SLT.",
          "Modele specjalne: 454 SS (1990–1993), Sport package, Tahoe Limited/Z71 pod koniec produkcji oraz Denali/Escalade 1999–2000."
        ]
      },
      {
        "heading": "Co z tego wynika",
        "bullets": [
          "2500/3500 mają 8 śrub koła, mocniejsze mosty i hamulce; 1500 zwykle 6 śrub (2WD pickup 5 śrub — sprawdź przed felgami).",
          "Znaczek Silverado w GMT400 to wersja wyposażenia pickupa, nie osobny model jak po 1999 r."
        ]
      }
    ],
    "answers": [
      {
        "label": "Grille i reflektory",
        "next": "A3"
      },
      {
        "label": "Deska i wnętrze",
        "next": "A4"
      },
      {
        "label": "Escalade / Denali",
        "next": "A5"
      },
      {
        "label": "Identyfikacja po VIN i RPO",
        "next": "E1"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: Street Trucks Evolution of the Chevy i zestawienia roczników GMT400 1988–1998; opis własnymi słowami",
      "Materiały otwarte w sesji 25.12.2026: Edmunds 1999 Escalade, Hagerty o Denali/Escalade i wątek Denali/Escalade GMT400; opis własnymi słowami"
    ],
    "links": [
      {
        "href": "/modele",
        "label": "Modele GMT400"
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
  "A3": {
    "id": "A3",
    "kind": "question",
    "title": "Grille i reflektory: trzy układy świateł",
    "short": "Quad sealed beam, single sealed beam (W/T) albo composite 9005/9006 — grille musi pasować do świateł.",
    "sections": [
      {
        "heading": "Rozpoznanie w 30 sekund",
        "bullets": [
          "1988–1989 wyższe wersje: cztery małe sealed beam (mini-quad), kierunki w grille, sidemarkery cofnięte.",
          "Wersje bazowe W/T/Cheyenne: pojedyncze duże sealed beam 7×6 cali — ten układ występował przez całą produkcję.",
          "Od 1990 wyższe wersje: composite z żarówkami 9005 (drogowe) i 9006 (mijania); sam reflektor ten sam 1990–1998.",
          "1994–1998: nowy grille, kierunki/postojowe schodzą do zderzaka, przy reflektorze osobna lampa narożna."
        ]
      },
      {
        "heading": "Pułapka zakupowa",
        "bullets": [
          "Grille kupuj pod typ reflektorów i markę: sidemarkery Chevy ≠ GMC i wczesne ≠ późne.",
          "Reflektor composite USA nie ma asymetrii EU — w Polsce sprawdź, czy diagnosta i przepisy wymagają wersji europejskiej."
        ]
      }
    ],
    "answers": [
      {
        "label": "Swap grille 1988–1993 → 1994–1998: ocena",
        "next": "B1"
      },
      {
        "label": "Lista części do swapu grille",
        "next": "C1"
      },
      {
        "label": "Plan: grille i światła",
        "next": "R1"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026 o zamianie grille 1988–1993 na 1994–1998 (filler, wsporniki, sidemarkery) i typach reflektorów GMT400; opis własnymi słowami"
    ],
    "graphic": "grille-generacje",
    "partIds": [
      "composite-headlight",
      "sidemarker"
    ],
    "links": [
      {
        "href": "/poradniki/swiatla-4hi",
        "label": "Przewodnik: światła 4-HI"
      },
      {
        "href": "/poradniki/zamiennosc",
        "label": "Przewodnik: zamienność części"
      }
    ]
  },
  "A4": {
    "id": "A4",
    "kind": "question",
    "title": "Deska rozdzielcza: 1988–1994 kontra 1995+",
    "short": "1995 to nowa deska, radio centralnie, pokrętła HVAC, airbag kierowcy; elementy nie wymieniają się między generacjami.",
    "sections": [
      {
        "heading": "Dwie generacje wnętrza",
        "bullets": [
          "1988–1994: kanciasta deska, radio i HVAC po stronie kierowcy, głośniki 4×6 cali w desce, brak airbagu.",
          "1995–1996: miękka deska, radio centralnie, pokrętła HVAC, airbag kierowcy, głośniki 6,5 cala w drzwiach, nowe boczki i lusterka.",
          "1997+: airbag pasażera z wyłącznikiem i drobna korekta deski; 1998 dokłada PassLock i lampkę SECURITY."
        ]
      },
      {
        "heading": "Co nie pasuje",
        "bullets": [
          "Ramki radia, panele HVAC, zegary i boczki drzwi nie wymieniają się między 1988–1994 a 1995+ bez kompletu i wiązek.",
          "Rocznik 1995 bywa opisywany jako przejściowy elektrycznie — porównaj złącza i numery, zanim kupisz dawce. NIEPEWNOŚĆ szczegółów wiązki."
        ]
      }
    ],
    "answers": [
      {
        "label": "Swap deski: ocena zakresu",
        "next": "B2"
      },
      {
        "label": "Elektryka, HVAC i airbag — pułapki",
        "next": "C2"
      },
      {
        "label": "Plan: deska i wnętrze",
        "next": "R2"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: deska 1995, airbag kierowcy, radio/HVAC i brak zamienności elementów deski 1988–1994 z 1995+; opis własnymi słowami"
    ],
    "graphic": "deska-tempomat",
    "links": [
      {
        "href": "/poradniki/wnetrze",
        "label": "Przewodnik: wnętrze"
      },
      {
        "href": "/poradniki/zamiennosc",
        "label": "Przewodnik: zamienność części"
      }
    ]
  },
  "A5": {
    "id": "A5",
    "kind": "question",
    "title": "Escalade i Yukon Denali 1999–2000: czym naprawdę są",
    "short": "Luksusowe GMT400 na bazie Yukona: zaokrąglony front clip, cladding, Bose, skóra i 5.7 L31.",
    "sections": [
      {
        "heading": "Geneza",
        "bullets": [
          "Denali pojawił się jako odpowiedź GMC na rosnące oczekiwania wobec SUV; Cadillac szybko zrobił z niego Escalade po sukcesie Lincolna Navigatora.",
          "Mechanicznie to GMT400: 5.7 Vortec L31 255 KM, 4L60-E, napęd 4WD, krótkie nadwozie 4-drzwiowe jak Tahoe/Yukon.",
          "Różnica Escalade vs Denali to głównie grille z emblematem Cadillaca, kolory, drewno Zebrano i detale wnętrza; cladding różni się napisem DENALI."
        ]
      },
      {
        "heading": "Wyposażenie charakterystyczne",
        "bullets": [
          "Unikalny front clip: fascia, reflektory, halogeny, maska, błotniki, osłony zderzaków, cladding z progami, chromowane felgi 16 cali.",
          "Wnętrze: podgrzewane fotele z pamięcią ustawień, konsola z zmieniarką CD i subwooferem Bose, zegary 120 mph z białymi wskazówkami."
        ]
      }
    ],
    "answers": [
      {
        "label": "Konwersja front clipu: ocena",
        "next": "B3"
      },
      {
        "label": "Wnętrze Escalade/Denali: co brać z dawcy",
        "next": "C3"
      },
      {
        "label": "Plan: Escalade/Denali",
        "next": "R3"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: Edmunds 1999 Escalade, Hagerty o Denali/Escalade i wątek Denali/Escalade GMT400; opis własnymi słowami"
    ],
    "graphic": "escalade-denali",
    "links": [
      {
        "href": "/modele",
        "label": "Modele GMT400"
      },
      {
        "href": "/poradniki/wnetrze",
        "label": "Przewodnik: wnętrze"
      }
    ]
  },
  "A6": {
    "id": "A6",
    "kind": "question",
    "title": "Silniki i skrzynie na osi czasu",
    "short": "TBI do 1995, Vortec od 1996; 4L60-E od 1993, push-button 4WD od 1996, PassLock od 1998.",
    "sections": [
      {
        "heading": "Napęd w skrócie",
        "bullets": [
          "Benzyna: 4.3 V6 oraz 5.0/5.7/7.4 V8; do 1995 TBI, od 1996 Vortec CSFI (7.4 też Vortec) i OBD-II.",
          "Diesel: 6.2 do 1993, 6.5 atmosferyczny i turbo od 1994; chłodzenie diesla poprawiono w 1997 r.",
          "Skrzynie: 700R4/4L60 do 1992, elektroniczna 4L60-E od 1993, mocniejsza 4L80-E w ciężkich wersjach, manualne NV3500/NV4500."
        ]
      },
      {
        "heading": "Znaczenie dla konwersji",
        "bullets": [
          "Tempomat, zegary i wiązki zależą od generacji sterowania — dawca z innego okresu to inne złącza i sygnały.",
          "Przy swapach mechanicznych sprawdzaj RPO silnika/skrzyni/mostu, a nie tylko pojemność z ogłoszenia."
        ]
      }
    ],
    "answers": [
      {
        "label": "Identyfikacja po VIN i RPO",
        "next": "E1"
      },
      {
        "label": "Kolejność prac i priorytety",
        "next": "E3"
      },
      {
        "label": "Wróć do startu",
        "next": "S"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: Street Trucks Evolution of the Chevy i zestawienia roczników GMT400 1988–1998; opis własnymi słowami"
    ],
    "links": [
      {
        "href": "/poradniki/skrzynia-4l60e",
        "label": "Przewodnik: skrzynia 4L60-E"
      },
      {
        "href": "/narzedzia/rpo",
        "label": "Dekoder RPO / SPID"
      },
      {
        "href": "/modele",
        "label": "Modele GMT400"
      }
    ]
  },
  "B1": {
    "id": "B1",
    "kind": "question",
    "title": "Swap grille 1988–1993 → 1994–1998: ocena",
    "short": "Wykonalny i popularny, ale to komplet: grille, fillery, wsporniki zderzaka, lampy narożne i postojowe.",
    "sections": [
      {
        "heading": "Co trzeba zmienić",
        "bullets": [
          "Sam shell grille pasuje w otwór, ale dolny filler panel 1994+ jest inny i wymaga innych wewnętrznych wsporników zderzaka.",
          "Lampy postojowe/kierunki przechodzą z grille do zderzaka; sidemarkery muszą być późne i pod markę (Chevy/GMC).",
          "Quad sealed beam można zachować w późnym grille wg źródeł, ale wygląd i dopasowanie lamp postojowych wymagają kompletu późnych lamp."
        ]
      },
      {
        "heading": "Decyzja",
        "bullets": [
          "Jeśli zależy Ci na świetle, najpierw reflektory composite i sprawna instalacja; sam grille nie poprawi wiązki.",
          "Zachowaj oryginalne części — wczesny przód wraca do łask i podnosi wartość auta z początku produkcji."
        ]
      }
    ],
    "answers": [
      {
        "label": "Lista części i kolejność demontażu",
        "next": "C1"
      },
      {
        "label": "Plan: grille i światła",
        "next": "R1"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026 o zamianie grille 1988–1993 na 1994–1998 (filler, wsporniki, sidemarkery) i typach reflektorów GMT400; opis własnymi słowami"
    ],
    "graphic": "grille-generacje",
    "partIds": [
      "grille-94",
      "filler-center"
    ],
    "toolNames": [
      "Zestaw narzędzi do tapicerki i klipsów"
    ],
    "links": [
      {
        "href": "/poradniki/swiatla-4hi",
        "label": "Przewodnik: światła 4-HI"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      }
    ]
  },
  "B2": {
    "id": "B2",
    "kind": "question",
    "title": "Swap deski 1988–1994 → 1995+: ocena zakresu",
    "short": "To nie wymiana plastiku: deska, wiązka, HVAC, kolumna, zegary, boczki i airbag muszą grać razem.",
    "sections": [
      {
        "heading": "Zakres realny",
        "bullets": [
          "Komplet z dawcy: deska z ramą, wiązka deski, panel HVAC z obudową, zegary, kolumna z airbagiem, boczki drzwi i konsola.",
          "Radio, głośniki i antena zmieniają miejsce; HVAC 1995+ ma inne sterowanie i złącza niż wczesne suwaki.",
          "Airbag to układ bezpieczeństwa: czujniki, moduł SIR i wiązka muszą być kompletne i sprawne, inaczej lepiej nie udawać fabryki."
        ]
      },
      {
        "heading": "Kiedy odpuścić",
        "bullets": [
          "Jeśli auto ma zostać oryginalne albo budżet jest na jedną rzecz, odśwież własną deskę i boczki zamiast robić hybrydę.",
          "Dawca bez wiązki i HVAC to zwykle początek wielomiesięcznego szukania drobiazgów."
        ]
      }
    ],
    "answers": [
      {
        "label": "Elektryka, HVAC i airbag — pułapki",
        "next": "C2"
      },
      {
        "label": "Plan: deska i wnętrze",
        "next": "R2"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: deska 1995, airbag kierowcy, radio/HVAC i brak zamienności elementów deski 1988–1994 z 1995+; opis własnymi słowami"
    ],
    "graphic": "deska-tempomat",
    "toolNames": [
      "Zestaw narzędzi do tapicerki i klipsów",
      "Multimetr samochodowy"
    ],
    "links": [
      {
        "href": "/poradniki/wnetrze",
        "label": "Przewodnik: wnętrze"
      },
      {
        "href": "/poradniki/zamiennosc",
        "label": "Przewodnik: zamienność części"
      }
    ]
  },
  "B3": {
    "id": "B3",
    "kind": "question",
    "title": "Konwersja na front clip Escalade/Denali: ocena",
    "short": "Sam grille nie wystarczy: fascia, lampy, maska, błotniki, zderzak i cladding tworzą jeden komplet.",
    "sections": [
      {
        "heading": "Komplet blacharski",
        "bullets": [
          "Front clip Denali/Escalade różni się od Tahoe/Yukona kształtem: fascia, reflektory, halogeny, maska, błotniki i osłony zderzaków.",
          "Cladding boczny z progami i listwy muszą pochodzić z tego samego auta, inaczej szczeliny i mocowania nie zagrają.",
          "Lakierowanie w kolor nadwozia (monochrome) jest częścią wyglądu; chromowane dodatki Tahoe będą się gryzły."
        ]
      },
      {
        "heading": "Uczciwość i wartość",
        "bullets": [
          "Konwersja Denali na Escalade nie robi fabrycznego Escalade — przy sprzedaży mów wprost, co jest konwersją.",
          "Części trim Escalade/Denali są rzadkie; brak jednego elementu claddingu potrafi zatrzymać projekt na długo."
        ]
      }
    ],
    "answers": [
      {
        "label": "Wnętrze i detale z dawcy",
        "next": "C3"
      },
      {
        "label": "Plan: Escalade/Denali",
        "next": "R3"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: Edmunds 1999 Escalade, Hagerty o Denali/Escalade i wątek Denali/Escalade GMT400; opis własnymi słowami"
    ],
    "graphic": "escalade-denali",
    "partIds": [
      "escalade-grille"
    ],
    "links": [
      {
        "href": "/poradniki/wnetrze",
        "label": "Przewodnik: wnętrze"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      }
    ]
  },
  "B4": {
    "id": "B4",
    "kind": "question",
    "title": "Tempomat: brak wyposażenia albo nie działa",
    "short": "Najpierw ustal generację: starszy układ podciśnieniowy czy późny moduł ze stepperem i linką.",
    "sections": [
      {
        "heading": "Diagnostyka przed zakupem",
        "bullets": [
          "Sprawdź bezpiecznik CRUISE, światła stopu i regulację włącznika hamulca — źle ustawiony switch to klasyczna przyczyna braku tempomatu.",
          "Obejrzyj przewody manetki multifunction przy kolumnie: urwane żyły w manetce to częsta usterka opisywana przez właścicieli.",
          "Późny układ: moduł ze stepperem ciągnie linkę przepustnicy; potrzebuje zasilania, masy, sygnałów manetki, hamulca i prędkości z VCM."
        ]
      },
      {
        "heading": "Retrofit",
        "bullets": [
          "Dokładanie tempomatu ma sens z kompletem dawcy z tego samego okresu: manetka, moduł z linką, włącznik hamulca i fragment wiązki.",
          "NIEPEWNOŚĆ: czy Twoje auto ma fabryczne złącza pod tempomat, zależy od rocznika i wyposażenia — sprawdź wiązkę przed zakupem."
        ]
      }
    ],
    "answers": [
      {
        "label": "Sygnały i pomiary tempomatu",
        "next": "C4"
      },
      {
        "label": "Plan: tempomat",
        "next": "R4"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: opis obwodu tempomatu GM 1998/1999 (moduł ze stepperem, linka, CKT 84/87/420/817) — kopia wtórna, potwierdź w manualu GM; opis własnymi słowami"
    ],
    "graphic": "deska-tempomat",
    "partIds": [
      "cruise-stalk",
      "brake-switch"
    ],
    "toolNames": [
      "Multimetr samochodowy",
      "Próbnik napięcia 12 V"
    ],
    "links": [
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      },
      {
        "href": "/poradniki/zamiennosc",
        "label": "Przewodnik: zamienność części"
      }
    ]
  },
  "B5": {
    "id": "B5",
    "kind": "question",
    "title": "Holowanie: ile naprawdę może Twój GMT400",
    "short": "Limit zależy od silnika, przełożenia mostu, napędu i wersji 1500/2500 — nie od samego haka.",
    "sections": [
      {
        "heading": "Przykład z instrukcji Suburban 1999",
        "bullets": [
          "2500 7.4 + przełożenie 4.10: do 10 000 lb (4 540 kg); 7.4 + 3.73: 8 000–8 500 lb zależnie od napędu.",
          "2500 5.7 + 4.10: 7 000–7 500 lb; diesel 6.5 + 4.10: 7 500–8 000 lb. Wersje 1500 są wyraźnie niżej.",
          "Nacisk na hak przy haku weight-carrying: ok. 10% masy przyczepy i wlicza się w ładowność auta."
        ]
      },
      {
        "heading": "Polska rzeczywistość",
        "bullets": [
          "W dowodzie rejestracyjnym liczą się DMC przyczepy z hamulcem i bez oraz homologacja haka; amerykański limit katalogowy tego nie zastępuje.",
          "Przyczepa powyżej 1 000 lb wg instrukcji GM powinna mieć własne hamulce; w PL typowe są hamulce najazdowe, nie elektryczne."
        ]
      }
    ],
    "answers": [
      {
        "label": "Hak, wiązka 7-pin i hamulce przyczepy",
        "next": "C5"
      },
      {
        "label": "Most 14-bolt pod holowanie",
        "next": "B6"
      },
      {
        "label": "Plan: holowanie",
        "next": "R5"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: instrukcja właściciela Suburban 1999 (limity wg silnika i przełożenia, nacisk na hak 10%, hamulce przyczepy, wiązka 7-przewodowa); opis własnymi słowami"
    ],
    "graphic": "holowanie-14bolt",
    "partIds": [
      "hitch-receiver"
    ],
    "links": [
      {
        "href": "/poradniki/hamulce-abs",
        "label": "Przewodnik: hamulce i ABS"
      },
      {
        "href": "/poradniki/chlodzenie",
        "label": "Przewodnik: chłodzenie"
      },
      {
        "href": "/narzedzia/rpo",
        "label": "Dekoder RPO / SPID"
      }
    ]
  },
  "B6": {
    "id": "B6",
    "kind": "question",
    "title": "Most 14-bolt: identyfikacja SF 9,5 kontra FF 10,5",
    "short": "Semi-float 9,5 cala występuje też jako 6-lug; full-float 10,5 cala to 8 śrub i piasta na łożyskach.",
    "sections": [
      {
        "heading": "Rozpoznanie",
        "bullets": [
          "14 śrub pokrywy to początek, nie koniec: liczy się średnica koła zębatego i typ piasty.",
          "SF 9,5 cala: półosie jak w 10-bolt, ale grubsze (33 wielowypusty wg źródeł), większe bębny, wersje 6- i 8-lug.",
          "FF 10,5 cala: pełna piasta full-float, 8 śrub, stosowany w cięższych 2500/3500, zwłaszcza 7.4 i diesel.",
          "RPO: GT4 = 3.73, GT5 = 4.10, G80 = mechaniczna blokada Eaton; potwierdź na SPID i obrotem koła."
        ]
      },
      {
        "heading": "Po co swap",
        "bullets": [
          "6-lug SF zachowuje felgi 6×5,5 i daje mocniejszy most oraz większe hamulce bębnowe do holowania i większych kół.",
          "Sam most nie podnosi DMC ani limitu z dowodu; chłodzenie, skrzynia, hamulce i opony nadal są ograniczeniem."
        ]
      }
    ],
    "answers": [
      {
        "label": "Swap 10-bolt → 14-bolt SF: szczegóły",
        "next": "C6"
      },
      {
        "label": "Plan: 14-bolt",
        "next": "R6"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: MotorTrend o 14-bolt semi-float 9,5 cala 6-lug i swapie do Tahoe (krzyżak konwersyjny Precision 447, U-bolty, stabilizator); opis własnymi słowami"
    ],
    "graphic": "holowanie-14bolt",
    "links": [
      {
        "href": "/poradniki/tylny-most",
        "label": "Przewodnik: tylny most"
      },
      {
        "href": "/narzedzia/rpo",
        "label": "Dekoder RPO / SPID"
      },
      {
        "href": "/poradniki/hamulce-abs",
        "label": "Przewodnik: hamulce i ABS"
      }
    ]
  },
  "C1": {
    "id": "C1",
    "kind": "check",
    "title": "Grille swap: lista części i kolejność",
    "short": "Shell, fillery, wsporniki, sidemarkery, lampy w zderzaku i klipsy — kup komplet, nie pojedynczy grille.",
    "sections": [
      {
        "heading": "Lista zakupów",
        "bullets": [
          "Grille shell pod markę i typ reflektorów, center filler, dwa corner fillery i wewnętrzne wsporniki zderzaka 1994+.",
          "Sidemarkery późne pod Chevy albo GMC, lampy postojowe/kierunki do zderzaka, żarówki i oprawki.",
          "Nowe klipsy i śruby: 30-letni plastik łamie się przy demontażu, a brak jednego mocowania widać na szczelinach."
        ]
      },
      {
        "heading": "Kolejność prac",
        "steps": [
          "Zrób zdjęcia złączy i mocowań, odłącz akumulator przy pracy przy lampach.",
          "Zdejmij grille, lampy narożne i filler; przymierz wsporniki zderzaka przed lakierowaniem czegokolwiek.",
          "Złóż na sucho, ustaw szczeliny maska–grille–błotniki, dopiero potem dokręcaj i podłączaj lampy.",
          "Sprawdź mijania, drogowe, postojowe, kierunki i awaryjne; ustaw reflektory na ścianie lub stacji."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan: grille i światła",
        "next": "R1"
      },
      {
        "label": "Wróć do startu",
        "next": "S"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026 o zamianie grille 1988–1993 na 1994–1998 (filler, wsporniki, sidemarkery) i typach reflektorów GMT400; opis własnymi słowami"
    ],
    "graphic": "grille-generacje",
    "partIds": [
      "grille-94",
      "filler-center",
      "filler-corner",
      "sidemarker",
      "parking-lamp"
    ],
    "toolNames": [
      "Zestaw narzędzi do tapicerki i klipsów",
      "Torx i nasadki 7 mm / 10 mm / 15 mm"
    ],
    "links": [
      {
        "href": "/poradniki/swiatla-4hi",
        "label": "Przewodnik: światła 4-HI"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      }
    ]
  },
  "C2": {
    "id": "C2",
    "kind": "check",
    "title": "Deska swap: elektryka, HVAC i airbag",
    "short": "Najtrudniejsze nie jest przełożenie plastiku, tylko zgodność wiązek, HVAC, zegarów i SIR.",
    "sections": [
      {
        "heading": "Pułapki",
        "bullets": [
          "Zegary, przełącznik świateł, HVAC i radio mają inne złącza między generacjami; cięcie wiązki bez schematu kończy się choinką.",
          "Obudowa HVAC i kanały nawiewu muszą pasować do deski; sam panel pokręteł nie wystarczy.",
          "Kolumna z airbagiem wymaga sprawnego modułu SIR i czujników; nie mieszaj elementów SIR z różnych roczników na oko.",
          "Boczki drzwi 1995+ mają inne głośniki i przełączniki; komplet drzwiowy dawcy oszczędza tygodnie."
        ]
      },
      {
        "heading": "Bezpieczna kolejność",
        "steps": [
          "Odłącz akumulator i odczekaj wg manualu przed pracą przy SIR; nie mierz rezystancji poduszki multimetrem.",
          "Oznacz każdą wtyczkę taśmą i zdjęciem przed rozpięciem wiązki dawcy i biorcy.",
          "Przełóż komplet jako system: deska, wiązka, HVAC, kolumna, zegary, boczki; testuj obwody przed założeniem plastików."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan: deska i wnętrze",
        "next": "R2"
      },
      {
        "label": "Wróć do startu",
        "next": "S"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: deska 1995, airbag kierowcy, radio/HVAC i brak zamienności elementów deski 1988–1994 z 1995+; opis własnymi słowami"
    ],
    "graphic": "deska-tempomat",
    "toolNames": [
      "Multimetr samochodowy",
      "Zestaw narzędzi do tapicerki i klipsów"
    ],
    "links": [
      {
        "href": "/poradniki/wnetrze",
        "label": "Przewodnik: wnętrze"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      }
    ]
  },
  "C3": {
    "id": "C3",
    "kind": "check",
    "title": "Escalade/Denali: wnętrze i detale z dawcy",
    "short": "Fotele, konsola Bose, zegary 120 mph, drewno i boczki — bierz komplet, bo detale są rzadkie.",
    "sections": [
      {
        "heading": "Co warto wziąć",
        "bullets": [
          "Fotele przednie podgrzewane z regulacją elektryczną, kanapa z podłokietnikiem, konsola z zmieniarką i subwooferem Bose.",
          "Zegary 120 mph z białymi wskazówkami, ramka z imitacją drewna, kierownica Escalade z drewnem, chromowane klamki wewnętrzne.",
          "Boczki drzwi z wstawkami i drewnem, podsufitka z konsolą, emblematy i listwy — drobiazgi decydują o efekcie."
        ]
      },
      {
        "heading": "Zgodność",
        "bullets": [
          "Wnętrze Denali/Escalade opiera się na desce 1995+, więc do auta 1988–1994 nie wejdzie bez swapu deski.",
          "Audio Bose ma wzmacniacz i okablowanie inne niż bazowe radio; bez wiązki dawcy konsola będzie tylko schowkiem."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan: Escalade/Denali",
        "next": "R3"
      },
      {
        "label": "Wróć do startu",
        "next": "S"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: Edmunds 1999 Escalade, Hagerty o Denali/Escalade i wątek Denali/Escalade GMT400; opis własnymi słowami"
    ],
    "graphic": "escalade-denali",
    "toolNames": [
      "Zestaw narzędzi do tapicerki i klipsów"
    ],
    "links": [
      {
        "href": "/poradniki/wnetrze",
        "label": "Przewodnik: wnętrze"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      }
    ]
  },
  "C4": {
    "id": "C4",
    "kind": "check",
    "title": "Tempomat: sygnały i pomiary (późny układ)",
    "short": "Manetka daje ON, SET i RESUME; moduł widzi hamulec i prędkość 4000 impulsów/milę z VCM.",
    "sections": [
      {
        "heading": "Jak działa późny układ",
        "bullets": [
          "Moduł zawiera silnik krokowy (stepper), który nawija linkę przepustnicy; po wyłączeniu linka chodzi swobodnie z pedałem gazu.",
          "Manetka: suwak OFF–ON–R/A i przycisk SET/CRUISE; krótkie naciśnięcie SET obniża prędkość o ok. 1 mph wg opisu GM.",
          "Włącznik hamulca ma dwa obwody: jeden zezwala na pracę, drugi ją przerywa; światła stopu muszą działać poprawnie."
        ]
      },
      {
        "heading": "Pomiary",
        "steps": [
          "Sprawdź zasilanie po zapłonie na bezpieczniku CRUISE i masę modułu.",
          "Zmierz ciągłość przewodów manetki przy poruszaniu dźwignią — przerwy wychodzą w ruchu, nie na postoju.",
          "Potwierdź sygnał prędkości i działanie włącznika hamulca; linka tempomatu ma chodzić bez zacięć i mieć właściwy luz."
        ]
      },
      {
        "heading": "NIEPEWNOŚĆ",
        "bullets": [
          "Kolory i numery obwodów (CKT) pochodzą z kopii wtórnej opisu GM 1998/1999 — przed cięciem wiązki potwierdź schemat w manualu dla swojego rocznika."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan: tempomat",
        "next": "R4"
      },
      {
        "label": "Wróć do startu",
        "next": "S"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: opis obwodu tempomatu GM 1998/1999 (moduł ze stepperem, linka, CKT 84/87/420/817) — kopia wtórna, potwierdź w manualu GM; opis własnymi słowami"
    ],
    "graphic": "deska-tempomat",
    "partIds": [
      "cruise-module",
      "cruise-stalk",
      "brake-switch"
    ],
    "toolNames": [
      "Multimetr samochodowy",
      "Próbnik napięcia 12 V",
      "Skaner OBD-II z danymi na żywo"
    ],
    "links": [
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      },
      {
        "href": "/poradniki/zamiennosc",
        "label": "Przewodnik: zamienność części"
      }
    ]
  },
  "C5": {
    "id": "C5",
    "kind": "check",
    "title": "Holowanie: hak, wiązka 7-pin i hamulce przyczepy",
    "short": "Heavy-duty pakiet to 7 przewodów: światła, masa, cofanie, zasilanie i hamulec elektryczny.",
    "sections": [
      {
        "heading": "Wiązka 7-przewodowa wg GM",
        "bullets": [
          "Żółty: lewy stop/kierunek; ciemnozielony: prawy stop/kierunek; brązowy: pozycyjne; biały: masa.",
          "Jasnozielony: światła cofania; czerwony: zasilanie akumulatora przyczepy; ciemnoniebieski: hamulec elektryczny.",
          "Pakiet heavy-duty miał gniazdo 7-pin na haku i wiązkę przejściową pod sterownik hamulców w kabinie."
        ]
      },
      {
        "heading": "Przygotowanie zestawu",
        "bullets": [
          "Hak receiver dobierz pod nadwozie i limit; kula 2 cale albo 2-5/16 cala zależnie od zaczepu przyczepy.",
          "Sprawdź chłodzenie silnika i skrzyni, hamulce auta, opony z właściwym indeksem nośności i ciśnienie pod obciążenie.",
          "W PL: gniazdo 7/13-pin EU, adaptery i hamulec najazdowy przyczepy to osobny temat niż amerykański sterownik elektryczny."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan: holowanie",
        "next": "R5"
      },
      {
        "label": "Most 14-bolt pod holowanie",
        "next": "B6"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: instrukcja właściciela Suburban 1999 (limity wg silnika i przełożenia, nacisk na hak 10%, hamulce przyczepy, wiązka 7-przewodowa); opis własnymi słowami"
    ],
    "graphic": "holowanie-14bolt",
    "partIds": [
      "socket-7pin",
      "trailer-brake-controller",
      "hitch-receiver"
    ],
    "toolNames": [
      "Tester gniazda przyczepy 7-pin",
      "Klucz dynamometryczny"
    ],
    "links": [
      {
        "href": "/poradniki/hamulce-abs",
        "label": "Przewodnik: hamulce i ABS"
      },
      {
        "href": "/poradniki/chlodzenie",
        "label": "Przewodnik: chłodzenie"
      }
    ]
  },
  "C6": {
    "id": "C6",
    "kind": "check",
    "title": "Swap 10-bolt → 14-bolt SF 6-lug: szczegóły",
    "short": "Półki resorów pasują, szerokość zbliżona, jarzmo dłuższe o ok. pół cala — potrzebny krzyżak konwersyjny.",
    "sections": [
      {
        "heading": "Co pasuje, a co nie",
        "bullets": [
          "Wg relacji ze swapu do Tahoe: półki resorów się zgadzają, szerokość mostu w granicach cala, wał zostaje dzięki krzyżakowi konwersyjnemu Precision 447.",
          "Rury mostu są grubsze: potrzebne nowe U-bolty i dopasowanie płyt; starych U-boltów nie używaj ponownie.",
          "Tahoe/Suburban mają tylny stabilizator, którego pickupowy dawca może nie mieć — trzeba dorobić mocowania albo świadomie z niego zrezygnować.",
          "Linki hamulca ręcznego z pickupa bywają dłuższe; przewody hamulcowe i odpowietrzenie porównaj przed demontażem."
        ]
      },
      {
        "heading": "Przed zakupem dawcy",
        "bullets": [
          "Potwierdź przełożenie zgodne z przodem w 4WD (GT4/GT5 albo liczenie zębów) — różne przełożenia zniszczą napęd na przyczepności.",
          "Sprawdź luz międzyzębny, wycieki, stan bębnów i czy G80 faktycznie blokuje; olej i uszczelka pokrywy od razu do wymiany."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan: 14-bolt",
        "next": "R6"
      },
      {
        "label": "Wróć do startu",
        "next": "S"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: MotorTrend o 14-bolt semi-float 9,5 cala 6-lug i swapie do Tahoe (krzyżak konwersyjny Precision 447, U-bolty, stabilizator); opis własnymi słowami"
    ],
    "graphic": "holowanie-14bolt",
    "partIds": [
      "ubolts-14",
      "ujoint-447",
      "diff-gasket-14"
    ],
    "toolNames": [
      "Podnośnik i kobyłki o udźwigu pod SUV",
      "Klucz dynamometryczny"
    ],
    "links": [
      {
        "href": "/poradniki/tylny-most",
        "label": "Przewodnik: tylny most"
      },
      {
        "href": "/poradniki/hamulce-abs",
        "label": "Przewodnik: hamulce i ABS"
      },
      {
        "href": "/narzedzia/rpo",
        "label": "Dekoder RPO / SPID"
      }
    ]
  },
  "D1": {
    "id": "D1",
    "kind": "info",
    "title": "Mity i Polska: dowód, światła EU i części",
    "short": "Konwersja nie zmienia DMC, a amerykańskie światła i hak muszą przejść polskie przepisy.",
    "sections": [
      {
        "heading": "Mity",
        "bullets": [
          "„Skoro to GMT400, pasuje” — nie: grille, deska, wiązki i sidemarkery mają granice rocznikowe i markowe.",
          "„14-bolt podnosi limit holowania” — nie w dowodzie; podnosi zapas wytrzymałości mostu i hamulców.",
          "„Escalade to tylko znaczek” — mechanicznie tak, ale front clip, cladding i wnętrze są unikalne i rzadkie."
        ]
      },
      {
        "heading": "Polska",
        "bullets": [
          "Sprawdź w dowodzie DMC przyczepy z hamulcem i bez, homologację haka oraz wymagania co do świateł i gniazda przyczepy.",
          "Części trim i blacharskie sprowadzaj kompletami z dawcą; pojedyncze elementy Escalade/Denali i fillery potrafią kosztować więcej niż grille."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan: holowanie",
        "next": "R5"
      },
      {
        "label": "Wróć do startu",
        "next": "S"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: instrukcja właściciela Suburban 1999 (limity wg silnika i przełożenia, nacisk na hak 10%, hamulce przyczepy, wiązka 7-przewodowa); opis własnymi słowami",
      "Materiały otwarte w sesji 25.12.2026 o zamianie grille 1988–1993 na 1994–1998 (filler, wsporniki, sidemarkery) i typach reflektorów GMT400; opis własnymi słowami"
    ],
    "links": [
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      },
      {
        "href": "/poradniki/zamiennosc",
        "label": "Przewodnik: zamienność części"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      }
    ]
  },
  "E1": {
    "id": "E1",
    "kind": "check",
    "title": "Identyfikacja po VIN i RPO/SPID",
    "short": "VIN mówi model i silnik, SPID w schowku mówi wyposażenie: most, przełożenie, pakiet holowniczy.",
    "sections": [
      {
        "heading": "Jak czytać auto",
        "steps": [
          "Spisz VIN i zdekoduj model, nadwozie, silnik i rok; porównaj z tabliczką i dokumentami.",
          "Przepisz RPO ze SPID: GT4/GT5 (przełożenie), G80 (blokada), kody zawieszenia, chłodzenia i pakietu holowniczego.",
          "Zrób zdjęcia grille, deski, manetki i mostu — przy zamawianiu części zdjęcie rozstrzyga więcej niż opis sprzedawcy."
        ]
      },
      {
        "heading": "Czerwone flagi",
        "bullets": [
          "Brak SPID, niezgodny VIN na ramie/nadwoziu albo „Escalade” z deską i frontem Tahoe to powód do dokładnego sprawdzenia historii."
        ]
      }
    ],
    "answers": [
      {
        "label": "Zakup dawcy: checklista",
        "next": "E2"
      },
      {
        "label": "Kolejność prac i priorytety",
        "next": "E3"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: Street Trucks Evolution of the Chevy i zestawienia roczników GMT400 1988–1998; opis własnymi słowami",
      "Materiały otwarte w sesji 25.12.2026: MotorTrend o 14-bolt semi-float 9,5 cala 6-lug i swapie do Tahoe (krzyżak konwersyjny Precision 447, U-bolty, stabilizator); opis własnymi słowami"
    ],
    "toolNames": [
      "Miarka, suwmiarka i marker do oznaczeń wiązek"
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
        "href": "/modele",
        "label": "Modele GMT400"
      }
    ]
  },
  "E2": {
    "id": "E2",
    "kind": "check",
    "title": "Zakup dawcy do konwersji: checklista",
    "short": "Dawca kompletny wygrywa z tanim: wiązki, klipsy, śruby i drobiazgi są droższe niż główny element.",
    "sections": [
      {
        "heading": "Przed zapłatą",
        "bullets": [
          "Grille: shell bez pęknięć mocowań, fillery, wsporniki, sidemarkery i lampy z oprawkami.",
          "Deska: wiązka, HVAC, zegary, kolumna, boczki i konsola; zdjęcia złączy przed demontażem.",
          "Escalade/Denali: cały front clip i cladding z jednego auta, emblematy, lampy i mocowania.",
          "14-bolt: przełożenie, G80, szerokość, półki resorów, linki ręcznego i stan bębnów."
        ]
      },
      {
        "heading": "Logistyka",
        "bullets": [
          "Oznacz i zapakuj śruby osobno dla każdego elementu; klipsy kup nowe, zanim zaczniesz składać."
        ]
      }
    ],
    "answers": [
      {
        "label": "Kolejność prac i priorytety",
        "next": "E3"
      },
      {
        "label": "Wróć do startu",
        "next": "S"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026 o zamianie grille 1988–1993 na 1994–1998 (filler, wsporniki, sidemarkery) i typach reflektorów GMT400; opis własnymi słowami",
      "Materiały otwarte w sesji 25.12.2026: Edmunds 1999 Escalade, Hagerty o Denali/Escalade i wątek Denali/Escalade GMT400; opis własnymi słowami",
      "Materiały otwarte w sesji 25.12.2026: MotorTrend o 14-bolt semi-float 9,5 cala 6-lug i swapie do Tahoe (krzyżak konwersyjny Precision 447, U-bolty, stabilizator); opis własnymi słowami"
    ],
    "links": [
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      },
      {
        "href": "/poradniki/zamiennosc",
        "label": "Przewodnik: zamienność części"
      }
    ]
  },
  "E3": {
    "id": "E3",
    "kind": "info",
    "title": "Kolejność prac i priorytety konwersji",
    "short": "Najpierw bezpieczeństwo i mechanika, potem wygląd: hamulce, chłodzenie, most, dopiero grille i trim.",
    "sections": [
      {
        "heading": "Rozsądna kolejność",
        "steps": [
          "Ustal bazę: VIN/RPO, stan hamulców, chłodzenia, skrzyni i mostu; napraw to, co zatrzyma auto.",
          "Zrób konwersje funkcjonalne: tempomat, hak i wiązka, ewentualnie 14-bolt z hamulcami.",
          "Na końcu kosmetyka: grille, deska, front clip Escalade/Denali i lakierowanie kompletu naraz."
        ]
      },
      {
        "heading": "Budżet bez zgadywania",
        "bullets": [
          "Cen nie podajemy, bo zależą od dawcy i transportu z USA; licz komplet z klipsami, lakierem i poprawkami, nie samą część z ogłoszenia."
        ]
      }
    ],
    "answers": [
      {
        "label": "Mity i Polska",
        "next": "D1"
      },
      {
        "label": "Wróć do startu",
        "next": "S"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: Street Trucks Evolution of the Chevy i zestawienia roczników GMT400 1988–1998; opis własnymi słowami"
    ],
    "links": [
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      },
      {
        "href": "/poradniki/zamiennosc",
        "label": "Przewodnik: zamienność części"
      }
    ]
  },
  "R1": {
    "id": "R1",
    "kind": "solution",
    "title": "Plan: grille i światła 1994–1998",
    "short": "Komplet grille z fillerami i lampami, złożenie na sucho, ustawienie świateł.",
    "sections": [
      {
        "heading": "Plan krok po kroku",
        "steps": [
          "Potwierdź typ reflektorów i markę; kup shell, fillery, wsporniki, sidemarkery i lampy do zderzaka jako komplet.",
          "Zdemontuj stary przód, zachowaj części oryginalne i zdjęcia złączy.",
          "Złóż na sucho, ustaw szczeliny, dopiero potem dokręć i podłącz lampy.",
          "Sprawdź wszystkie światła i ustaw reflektory; w PL potwierdź wymagania EU dla reflektorów."
        ]
      },
      {
        "heading": "Weryfikacja",
        "bullets": [
          "Mijania, drogowe, postojowe, kierunki i awaryjne działają, szczeliny są równe, filler nie odstaje nad zderzakiem."
        ]
      }
    ],
    "answers": [
      {
        "label": "Wróć do startu",
        "next": "S"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026 o zamianie grille 1988–1993 na 1994–1998 (filler, wsporniki, sidemarkery) i typach reflektorów GMT400; opis własnymi słowami"
    ],
    "graphic": "grille-generacje",
    "partIds": [
      "grille-94",
      "filler-center",
      "sidemarker",
      "parking-lamp"
    ],
    "toolNames": [
      "Zestaw narzędzi do tapicerki i klipsów"
    ],
    "links": [
      {
        "href": "/poradniki/swiatla-4hi",
        "label": "Przewodnik: światła 4-HI"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      },
      {
        "href": "/poradniki/zamiennosc",
        "label": "Przewodnik: zamienność części"
      }
    ],
    "level": "z narzędziami"
  },
  "R2": {
    "id": "R2",
    "kind": "solution",
    "title": "Plan: deska i wnętrze 1995+",
    "short": "Komplet z dawcy jako system: deska, wiązka, HVAC, kolumna, boczki.",
    "sections": [
      {
        "heading": "Plan krok po kroku",
        "steps": [
          "Kup komplet z jednego dawcy z wiązką, HVAC, zegarami, kolumną i boczkami; sfotografuj złącza.",
          "Odłącz akumulator, pracuj przy SIR wg manualu, oznacz każdą wtyczkę.",
          "Przełóż system, przetestuj HVAC, zegary, radio i światła przed założeniem plastików.",
          "Złóż wnętrze, sprawdź lampkę AIR BAG/SECURITY i działanie nawiewów na każdej pozycji."
        ]
      },
      {
        "heading": "Weryfikacja",
        "bullets": [
          "Brak błędów SIR, HVAC zmienia kierunek i temperaturę, zegary i oświetlenie deski działają, nic nie trzeszczy na nierównościach."
        ]
      }
    ],
    "answers": [
      {
        "label": "Wróć do startu",
        "next": "S"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: deska 1995, airbag kierowcy, radio/HVAC i brak zamienności elementów deski 1988–1994 z 1995+; opis własnymi słowami"
    ],
    "graphic": "deska-tempomat",
    "toolNames": [
      "Multimetr samochodowy",
      "Zestaw narzędzi do tapicerki i klipsów"
    ],
    "links": [
      {
        "href": "/poradniki/wnetrze",
        "label": "Przewodnik: wnętrze"
      },
      {
        "href": "/poradniki/zamiennosc",
        "label": "Przewodnik: zamienność części"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      }
    ],
    "level": "z narzędziami"
  },
  "R3": {
    "id": "R3",
    "kind": "solution",
    "title": "Plan: front clip i wnętrze Escalade/Denali",
    "short": "Cały front clip i cladding z dawcy, lakier monochrome, wnętrze Bose jako komplet.",
    "sections": [
      {
        "heading": "Plan krok po kroku",
        "steps": [
          "Znajdź dawcę Denali/Escalade i weź front clip, cladding, lampy, emblematy i mocowania w komplecie.",
          "Przymierz blachę na sucho, ustaw szczeliny maski i błotników, dopiero potem lakieruj komplet.",
          "Wnętrze przekładaj z wiązką Bose, konsolą, fotelami i boczkami; zegary i drewno jako zestaw.",
          "Przy sprzedaży opisz auto uczciwie jako konwersję, jeśli nie jest fabrycznym Escalade/Denali."
        ]
      },
      {
        "heading": "Weryfikacja",
        "bullets": [
          "Szczeliny frontu równe, halogeny i światła działają, cladding trzyma się na wszystkich mocowaniach, audio Bose gra z konsoli."
        ]
      }
    ],
    "answers": [
      {
        "label": "Wróć do startu",
        "next": "S"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: Edmunds 1999 Escalade, Hagerty o Denali/Escalade i wątek Denali/Escalade GMT400; opis własnymi słowami"
    ],
    "graphic": "escalade-denali",
    "partIds": [
      "escalade-grille"
    ],
    "toolNames": [
      "Zestaw narzędzi do tapicerki i klipsów"
    ],
    "links": [
      {
        "href": "/poradniki/wnetrze",
        "label": "Przewodnik: wnętrze"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      },
      {
        "href": "/modele",
        "label": "Modele GMT400"
      }
    ],
    "level": "z narzędziami"
  },
  "R4": {
    "id": "R4",
    "kind": "solution",
    "title": "Plan: tempomat — naprawa albo retrofit",
    "short": "Bezpiecznik, włącznik hamulca, manetka, moduł z linką i sygnał prędkości.",
    "sections": [
      {
        "heading": "Plan krok po kroku",
        "steps": [
          "Sprawdź bezpiecznik CRUISE, światła stopu i regulację włącznika hamulca.",
          "Przemierz przewody manetki w ruchu i zasilanie/masę modułu.",
          "Retrofit tylko z kompletem dawcy z tego okresu: manetka, moduł z linką, włącznik hamulca, fragment wiązki.",
          "Ustaw luz linki tempomatu wg manualu i przetestuj SET, RESUME oraz wyłączenie hamulcem na bezpiecznej drodze."
        ]
      },
      {
        "heading": "Weryfikacja",
        "bullets": [
          "Tempomat trzyma prędkość, hamulec go wyłącza natychmiast, SET obniża, a RESUME wraca do zadanej prędkości."
        ]
      }
    ],
    "answers": [
      {
        "label": "Wróć do startu",
        "next": "S"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: opis obwodu tempomatu GM 1998/1999 (moduł ze stepperem, linka, CKT 84/87/420/817) — kopia wtórna, potwierdź w manualu GM; opis własnymi słowami"
    ],
    "graphic": "deska-tempomat",
    "partIds": [
      "cruise-stalk",
      "cruise-module",
      "brake-switch"
    ],
    "toolNames": [
      "Multimetr samochodowy",
      "Próbnik napięcia 12 V"
    ],
    "links": [
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      },
      {
        "href": "/poradniki/zamiennosc",
        "label": "Przewodnik: zamienność części"
      }
    ],
    "level": "z narzędziami"
  },
  "R5": {
    "id": "R5",
    "kind": "solution",
    "title": "Plan: holowanie bezpieczne i legalne w PL",
    "short": "Limit z instrukcji i dowodu, hak, wiązka, hamulce przyczepy, chłodzenie.",
    "sections": [
      {
        "heading": "Plan krok po kroku",
        "steps": [
          "Ustal limit dla silnika, przełożenia i wersji oraz DMC przyczepy z dowodu rejestracyjnego.",
          "Załóż hak receiver pod nadwozie, gniazdo 7/13-pin wg przyczepy i sprawdź wszystkie obwody testerem.",
          "Przygotuj auto: chłodzenie, skrzynia, hamulce, opony i ciśnienie; przyczepę: hamulce, łożyska, światła i nacisk na hak ok. 10%.",
          "Zrób krótką jazdę próbną z obciążeniem, sprawdź temperaturę, hamowanie i stabilność przed długą trasą."
        ]
      },
      {
        "heading": "Weryfikacja",
        "bullets": [
          "Zestaw hamuje prosto, temperatury stabilne, światła przyczepy działają, nacisk na hak zmierzony, dokumenty zgodne z masą przyczepy."
        ]
      }
    ],
    "answers": [
      {
        "label": "Wróć do startu",
        "next": "S"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: instrukcja właściciela Suburban 1999 (limity wg silnika i przełożenia, nacisk na hak 10%, hamulce przyczepy, wiązka 7-przewodowa); opis własnymi słowami"
    ],
    "graphic": "holowanie-14bolt",
    "partIds": [
      "hitch-receiver",
      "socket-7pin",
      "trailer-brake-controller"
    ],
    "toolNames": [
      "Tester gniazda przyczepy 7-pin",
      "Klucz dynamometryczny"
    ],
    "links": [
      {
        "href": "/poradniki/hamulce-abs",
        "label": "Przewodnik: hamulce i ABS"
      },
      {
        "href": "/poradniki/chlodzenie",
        "label": "Przewodnik: chłodzenie"
      },
      {
        "href": "/narzedzia/rpo",
        "label": "Dekoder RPO / SPID"
      }
    ],
    "level": "z narzędziami"
  },
  "R6": {
    "id": "R6",
    "kind": "solution",
    "title": "Plan: swap na 14-bolt SF 6-lug",
    "short": "Dawca z właściwym przełożeniem, nowe U-bolty, krzyżak konwersyjny, hamulce i olej.",
    "sections": [
      {
        "heading": "Plan krok po kroku",
        "steps": [
          "Potwierdź przełożenie zgodne z przodem, G80, szerokość i półki resorów dawcy.",
          "Przygotuj nowe U-bolty, płyty, krzyżak konwersyjny, linki ręcznego, przewody hamulcowe i mocowania stabilizatora.",
          "Przełóż most, ustaw kąt wału, podłącz hamulce i odpowietrz układ; wymień olej i uszczelkę pokrywy.",
          "Testuj na podnośniku i w jeździe: hałas, wycieki, hamulec ręczny, ABS i zachowanie G80 na luźnej nawierzchni."
        ]
      },
      {
        "heading": "Weryfikacja",
        "bullets": [
          "Brak wycieków i hałasu mostu, hamulce i ręczny działają, przełożenia przód/tył zgodne, U-bolty dokręcone momentem i sprawdzone po pierwszych kilometrach."
        ]
      }
    ],
    "answers": [
      {
        "label": "Wróć do startu",
        "next": "S"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026: MotorTrend o 14-bolt semi-float 9,5 cala 6-lug i swapie do Tahoe (krzyżak konwersyjny Precision 447, U-bolty, stabilizator); opis własnymi słowami"
    ],
    "graphic": "holowanie-14bolt",
    "partIds": [
      "ubolts-14",
      "ujoint-447",
      "diff-gasket-14"
    ],
    "toolNames": [
      "Podnośnik i kobyłki o udźwigu pod SUV",
      "Klucz dynamometryczny"
    ],
    "links": [
      {
        "href": "/poradniki/tylny-most",
        "label": "Przewodnik: tylny most"
      },
      {
        "href": "/poradniki/hamulce-abs",
        "label": "Przewodnik: hamulce i ABS"
      },
      {
        "href": "/narzedzia/rpo",
        "label": "Dekoder RPO / SPID"
      }
    ],
    "level": "z narzędziami"
  }
};
