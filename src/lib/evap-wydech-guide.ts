import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik EVAP / wydech / katalizator / sondy — drzewko 29 węzłów.
 * Fakty wyłącznie ze źródeł otwartych w sesji 25.12.2026 (GM TSB EVAP,
 * karty kodów GM 1999 w bazie, materiały o sondach i kolektorze 5.7).
 * Moment kolektora i pozycje numerów AFS oznaczone NIEPEWNOŚĆ.
 * Części: tylko wyszukiwanie Amazon z tagiem, bez ASIN i cen.
 */
export const EVAP_WYDECH_START = 'S';
export const EVAP_WYDECH_PARTS: GuidePart[] = [
  {
    "id": "korek-wlewu",
    "name": "Korek wlewu paliwa enhanced EVAP",
    "number": "Fuel cap GMT400 EVAP",
    "fitment": "1996–2000 OBD-II; potwierdź rocznik",
    "note": "Nie uniwersalny — zawór i uszczelka pod enhanced EVAP.",
    "search": "Chevrolet GMT400 fuel cap EVAP 1996 1997 1998 1999"
  },
  {
    "id": "purge",
    "name": "Zawór EVAP purge solenoid",
    "number": "EVAP purge solenoid",
    "fitment": "Vortec 1996–2000, przy kolektorze dolotowym",
    "note": "Potwierdź złącze i rocznik po VIN.",
    "search": "GM EVAP purge solenoid Vortec 5.7 1998"
  },
  {
    "id": "vent",
    "name": "Zawór EVAP vent solenoid",
    "number": "EVAP vent solenoid",
    "fitment": "przy baku/kanistrze, zależnie od nadwozia",
    "note": "Lokalizacja zależy od modelu — sprawdź pod autem.",
    "search": "GM EVAP vent solenoid GMT400 Suburban Tahoe"
  },
  {
    "id": "kanister",
    "name": "Kanister węglowy EVAP (charcoal canister)",
    "number": "EVAP charcoal canister",
    "fitment": "wg rocznika i nadwozia",
    "note": "Zalany paliwem kanister wymień, nie susz.",
    "search": "Chevrolet GMT400 EVAP charcoal canister"
  },
  {
    "id": "ftp",
    "name": "Czujnik ciśnienia zbiornika FTP",
    "number": "Fuel tank pressure sensor",
    "fitment": "moduł pompy paliwa / bak",
    "note": "Zakres ok. +7,5 do −17,5 in H2O wg materiałów GM.",
    "search": "GM fuel tank pressure sensor GMT400"
  },
  {
    "id": "przewod-evap",
    "name": "Przewód/wąż EVAP i złącza",
    "number": "EVAP hose quick connect",
    "fitment": "średnica wg miejsca",
    "note": "Wąż odporny na opary paliwa, nie zwykły gumowy.",
    "search": "EVAP vapor hose quick connect GM truck"
  },
  {
    "id": "sonda-upstream",
    "name": "Sonda O2 upstream Sensor 1 direct-fit",
    "number": "ACDelco AFS106",
    "fitment": "1996–1999 V8 przed katalizatorem — NIEPEWNOŚĆ, potwierdź po VIN/złączu",
    "note": "Numer z materiałów sesji; pozycja wymaga weryfikacji.",
    "search": "ACDelco AFS106 oxygen sensor"
  },
  {
    "id": "sonda-downstream",
    "name": "Sonda O2 downstream Sensor 2 direct-fit",
    "number": "ACDelco AFS105",
    "fitment": "1996–1999 V8 za katalizatorem — potwierdź po VIN/złączu",
    "note": "Numer wskazany w materiałach sesji jako downstream.",
    "search": "ACDelco AFS105 oxygen sensor"
  },
  {
    "id": "katalizator",
    "name": "Katalizator direct-fit GMT400",
    "number": "Catalytic converter direct fit",
    "fitment": "silnik, GVW i układ wydechu wg VIN/RPO",
    "note": "Po usunięciu przyczyny misfire/mieszanki.",
    "search": "Chevrolet Suburban 5.7 catalytic converter direct fit 1998"
  },
  {
    "id": "uszczelka-kolektora",
    "name": "Uszczelka kolektora wydechowego",
    "number": "Exhaust manifold gasket 5.7",
    "fitment": "5.0/5.7 Vortec, strona wg potrzeby",
    "note": "Nowa przy każdym demontażu kolektora.",
    "search": "Fel-Pro exhaust manifold gasket Chevy 5.7 Vortec"
  },
  {
    "id": "sruby-kolektora",
    "name": "Zestaw śrub kolektora wydechowego",
    "number": "Exhaust manifold bolt kit SBC",
    "fitment": "SBC 5.0/5.7, długość wg kolektora",
    "note": "Dedykowane śruby kolektorowe, nie marketowe.",
    "search": "Chevy 350 exhaust manifold bolt kit Vortec"
  },
  {
    "id": "uszczelka-flanszy",
    "name": "Uszczelka flanszy kolektor–rura (doniczka)",
    "number": "Exhaust flange donut gasket",
    "fitment": "średnica wg rury/GVW",
    "note": "Zmierz średnicę przed zamówieniem.",
    "search": "GM exhaust flange donut gasket GMT400"
  }
];
export const EVAP_WYDECH_TOOLS: GuideTool[] = [
  {
    "name": "Skaner OBD-II z danymi na żywo",
    "search": "OBD2 scanner live data EVAP bidirectional",
    "note": "Komendy purge/vent i przebiegi sond."
  },
  {
    "name": "Maszyna dymowa EVAP",
    "search": "EVAP smoke machine leak tester",
    "note": "Niskie ciśnienie, cale słupa wody."
  },
  {
    "name": "Ręczna pompka podciśnienia",
    "search": "hand vacuum pump brake bleeder kit"
  },
  {
    "name": "Multimetr",
    "search": "digital multimeter automotive"
  },
  {
    "name": "Nasadka do sond lambda",
    "search": "oxygen sensor socket 22mm"
  },
  {
    "name": "Penetrant do zapieczonych śrub",
    "search": "penetrating oil rusted bolts PB Blaster Kroil"
  },
  {
    "name": "Lewe wiertła i ekstraktory",
    "search": "left hand drill bits bolt extractor set"
  },
  {
    "name": "Klucz dynamometryczny",
    "search": "torque wrench 3/8 drive"
  },
  {
    "name": "Manometr ciśnienia zwrotnego wydechu",
    "search": "exhaust back pressure gauge kit"
  },
  {
    "name": "Pirometr IR",
    "search": "infrared thermometer gun automotive"
  }
];
export const EVAP_WYDECH_GRAPHICS: Record<string, GuideGraphic> = {
  "evap-uklad": {
    "id": "evap-uklad",
    "src": "/evap-wydech-illustrations/evap-uklad.svg",
    "alt": "Schemat blueprint układu EVAP: bak, kanister, purge, vent, czujnik FTP i kolektor",
    "plate": "Plansza 1",
    "view": "Układ EVAP",
    "caption": "Droga oparów: bak → kanister → purge → kolektor; vent zamyka układ do testu, FTP mierzy podciśnienie.",
    "legend": [
      "1 — bak i korek wlewu",
      "2 — kanister węglowy",
      "3 — zawór purge przy silniku",
      "4 — zawór vent (normalnie otwarty)",
      "5 — czujnik FTP"
    ]
  },
  "wydech-sondy-kat": {
    "id": "wydech-sondy-kat",
    "src": "/evap-wydech-illustrations/wydech-sondy-kat.svg",
    "alt": "Schemat blueprint wydechu V8: kolektory, sondy upstream, katalizatory, sondy downstream",
    "plate": "Plansza 2",
    "view": "Wydech i sondy",
    "caption": "Bank 1 (kierowca) i Bank 2 (pasażer); Sensor 1 przed katalizatorem, Sensor 2 za nim.",
    "legend": [
      "1 — kolektory wydechowe",
      "2 — sondy upstream (Sensor 1)",
      "3 — katalizatory",
      "4 — sondy downstream (Sensor 2)"
    ]
  },
  "kolektor-sruby": {
    "id": "kolektor-sruby",
    "src": "/evap-wydech-illustrations/kolektor-sruby.svg",
    "alt": "Schemat blueprint kolektora wydechowego z urwaną śrubą skrajną i sadzą przy porcie",
    "plate": "Plansza 3",
    "view": "Kolektor i śruby",
    "caption": "Skrajne śruby biorą największe naprężenia; sadza przy porcie oznacza nieszczelność.",
    "legend": [
      "1 — kolektor wydechowy",
      "2 — śruby skrajne (najczęściej urwane)",
      "3 — uszczelka kolektora",
      "4 — ślad sadzy przy wycieku"
    ]
  },
  "przebiegi-o2": {
    "id": "przebiegi-o2",
    "src": "/evap-wydech-illustrations/przebiegi-o2.svg",
    "alt": "Schemat blueprint przebiegów sond: szybkie przełączanie upstream i spokojny sygnał downstream",
    "plate": "Plansza 4",
    "view": "Przebiegi sond O2",
    "caption": "Sprawny katalizator uspokaja tylną sondę; naśladowanie przedniej to P0420.",
    "legend": [
      "1 — Sensor 1: szybkie przełączanie 0,1–0,9 V",
      "2 — Sensor 2 sprawny: spokojny sygnał",
      "3 — Sensor 2 przy zużytym katalizatorze: naśladuje Sensor 1"
    ]
  }
};
export const EVAP_WYDECH_VALUES: GuideValue[] = [
  {
    "label": "P0440 / P0442 / P0446",
    "value": "duża / mała nieszczelność / ograniczenie vent",
    "source": "GM TSB 00-06-04-011A; karty GM 1999 w bazie"
  },
  {
    "label": "P1441",
    "value": "przepływ purge bez komendy (purge nieszczelny)",
    "source": "materiały GM EVAP otwarte w sesji"
  },
  {
    "label": "FTP — zakres czujnika",
    "value": "ok. +7,5 do −17,5 in H2O; otwarty układ ok. 0",
    "source": "materiały GM EVAP otwarte w sesji"
  },
  {
    "label": "Test EVAP",
    "value": "vent zamknięty + purge otwarty, 2 nieudane testy = MIL",
    "source": "GM TSB 00-06-04-011A"
  },
  {
    "label": "Sondy 1996–1999 V8",
    "value": "4 sztuki; Bank 1 = kierowca, S1 przed / S2 za katem",
    "source": "materiały sesji o sondach GMT400"
  },
  {
    "label": "Sensor 1 przebieg",
    "value": "szybkie przełączanie ok. 0,1–0,9 V na ciepło",
    "source": "zasada monitora katalizatora, materiały sesji"
  },
  {
    "label": "Moment śrub kolektora 5.7",
    "value": "NIEPEWNOŚĆ — źródła wtórne sprzeczne, potwierdź w manualu GM",
    "source": "zestawienia wtórne otwarte w sesji"
  },
  {
    "label": "Numery sond AFS105/AFS106",
    "value": "NIEPEWNOŚĆ pozycji — potwierdź po VIN i złączu",
    "source": "materiały sesji o sondach GMT400"
  }
];
export const EVAP_WYDECH_NODES: Record<string, GuideNode> = {
  "S": {
    "id": "S",
    "kind": "start",
    "title": "EVAP, wydech, katalizator i sondy — od objawu",
    "short": "Wybierz kod albo objaw. Najpierw przyczyna, potem część.",
    "sections": [
      {
        "heading": "Zasada przewodnika",
        "bullets": [
          "P0440–P0446 to test szczelności i drożności EVAP, P0420 to ocena sprawności katalizatora na podstawie sond — żaden z tych kodów sam nie wskazuje jednej części do wymiany.",
          "Kolejność: kody towarzyszące i freeze frame, nieszczelności, dopiero potem zawory, sondy i katalizator."
        ]
      },
      {
        "heading": "Zakres",
        "bullets": [
          "Enhanced EVAP i monitor katalizatora dotyczą głównie OBD-II 1996–2000 (Vortec). Starsze TBI 1988–1995 mają prostszy EVAP bez testu szczelności PCM i zwykle 1–2 sondy przed katalizatorem."
        ]
      }
    ],
    "answers": [
      {
        "label": "Kod EVAP: P0440 / P0442 / P0446",
        "next": "A1"
      },
      {
        "label": "Zapach paliwa albo trudne tankowanie",
        "next": "A2"
      },
      {
        "label": "Kod P0420 — katalizator",
        "next": "A3"
      },
      {
        "label": "Tykanie kolektora na zimno / urwana śruba",
        "next": "A4"
      },
      {
        "label": "Kody sond O2, która sonda jest która",
        "next": "A5"
      },
      {
        "label": "Brak mocy, dławienie — zapchany katalizator?",
        "next": "A6"
      }
    ],
    "sources": [
      "GM TSB 00-06-04-011A (P0440/P0441/P0442/P0446, 1996–2002) + karty kodów GM 1999 w bazie gmt400.pl; otwarte w sesji 25.12.2026"
    ],
    "graphic": "evap-uklad",
    "links": [
      {
        "href": "/kody-obd/p0440",
        "label": "Karta kodu P0440"
      },
      {
        "href": "/kody-obd/p0442",
        "label": "Karta kodu P0442"
      },
      {
        "href": "/kody-obd/p0446",
        "label": "Karta kodu P0446"
      },
      {
        "href": "/poradniki/paliwo-csfi",
        "label": "Przewodnik: paliwo CSFI"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      },
      {
        "href": "/kody-obd/p0420",
        "label": "Karta kodu P0420"
      },
      {
        "href": "/poradniki/zaplon",
        "label": "Przewodnik: zapłon"
      },
      {
        "href": "/poradniki/egr",
        "label": "Przewodnik: EGR"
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
    "title": "Kod EVAP P0440, P0442 albo P0446",
    "short": "Rozróżnij dużą nieszczelność, małą i ograniczenie vent.",
    "sections": [
      {
        "heading": "Co PCM naprawdę testuje",
        "bullets": [
          "Vent zamyka układ, purge wpuszcza podciśnienie kolektora, czujnik ciśnienia zbiornika (FTP) obserwuje osiągnięcie i zanik podciśnienia. Test wymaga m.in. odpowiedniego poziomu paliwa oraz zbliżonych temperatur ECT/IAT po postoju — dlatego kod wraca nieregularnie.",
          "P0440: duża nieszczelność / brak podciśnienia. P0442: mała nieszczelność. P0446: ograniczenie po stronie vent (vent zamknięty, zatkany wąż lub kanister)."
        ]
      },
      {
        "heading": "Nie kasuj od razu",
        "bullets": [
          "Zapisz freeze frame, poziom paliwa i kody towarzyszące (P0443/P0449 = obwody zaworów, P0452/P0453 = FTP, P1441 = przepływ purge bez komendy). Dwa kolejne nieudane testy zapalają MIL."
        ]
      }
    ],
    "answers": [
      {
        "label": "Rozróżnij kody i warunki testu",
        "next": "B1"
      },
      {
        "label": "Korek, przewody i złącza najpierw",
        "next": "B2"
      },
      {
        "label": "Test purge / vent / FTP skanerem",
        "next": "B3"
      },
      {
        "label": "Test dymem — lokalizacja wycieku",
        "next": "B4"
      }
    ],
    "sources": [
      "GM TSB 00-06-04-011A (P0440/P0441/P0442/P0446, 1996–2002) + karty kodów GM 1999 w bazie gmt400.pl; otwarte w sesji 25.12.2026"
    ],
    "graphic": "evap-uklad",
    "toolNames": [
      "Skaner OBD-II z danymi na żywo"
    ],
    "codes": [
      "P0440",
      "P0442",
      "P0446",
      "P1441"
    ],
    "links": [
      {
        "href": "/kody-obd/p0440",
        "label": "Karta kodu P0440"
      },
      {
        "href": "/kody-obd/p0442",
        "label": "Karta kodu P0442"
      },
      {
        "href": "/kody-obd/p0446",
        "label": "Karta kodu P0446"
      },
      {
        "href": "/poradniki/paliwo-csfi",
        "label": "Przewodnik: paliwo CSFI"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      }
    ]
  },
  "A2": {
    "id": "A2",
    "kind": "question",
    "title": "Zapach paliwa albo pistolet odbija przy tankowaniu",
    "short": "Zapach = nieszczelność; odbijanie = odpowietrzenie/vent.",
    "sections": [
      {
        "heading": "Dwie różne usterki",
        "bullets": [
          "Zapach przy baku/kanistrze: korek, szyjka wlewu, przewody, kanister zalany paliwem po przelewaniu „pod korek”.",
          "Odbijanie pistoletu: ograniczony vent, zagięty/zatkany wąż odpowietrzający albo zawór vent zamknięty — opary nie mają dokąd uciec. Uwaga: podczas testu EVAP PCM celowo zamyka vent i tankowanie może się przerywać; to nie usterka."
        ]
      },
      {
        "heading": "Bezpieczeństwo",
        "bullets": [
          "Silny zapach i mokre ślady paliwa to nie EVAP do jazdy — znajdź wyciek paliwa ciekłego przed dalszą jazdą. Nie testuj szczelności sprężonym powietrzem o wysokim ciśnieniu: układ pracuje na ułamkach psi (cale słupa wody)."
        ]
      }
    ],
    "answers": [
      {
        "label": "Ograniczenie vent — P0446",
        "next": "B1"
      },
      {
        "label": "Oględziny korka i przewodów",
        "next": "B2"
      },
      {
        "label": "Plan naprawy EVAP",
        "next": "R1"
      },
      {
        "label": "Eksploatacja: przelewanie baku i misfire",
        "next": "F3"
      }
    ],
    "sources": [
      "GM TSB 00-06-04-011A (P0440/P0441/P0442/P0446, 1996–2002) + karty kodów GM 1999 w bazie gmt400.pl; otwarte w sesji 25.12.2026"
    ],
    "graphic": "evap-uklad",
    "codes": [
      "P0446"
    ],
    "links": [
      {
        "href": "/kody-obd/p0440",
        "label": "Karta kodu P0440"
      },
      {
        "href": "/kody-obd/p0442",
        "label": "Karta kodu P0442"
      },
      {
        "href": "/kody-obd/p0446",
        "label": "Karta kodu P0446"
      },
      {
        "href": "/poradniki/paliwo-csfi",
        "label": "Przewodnik: paliwo CSFI"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      }
    ]
  },
  "A3": {
    "id": "A3",
    "kind": "question",
    "title": "P0420 — sprawność katalizatora Bank 1",
    "short": "Najpierw misfire, mieszanka i nieszczelność wydechu.",
    "sections": [
      {
        "heading": "Co oznacza kod",
        "bullets": [
          "PCM porównuje sondę przed katalizatorem (Sensor 1, szybkie przełączanie) z sondą za katalizatorem (Sensor 2). Sprawny katalizator magazynuje tlen, więc tylna sonda jest wyraźnie spokojniejsza. Gdy tylna zaczyna naśladować przednią, monitor zgłasza niską sprawność Bank 1 (P0430 = Bank 2, jeśli występuje)."
        ]
      },
      {
        "heading": "Katalizator rzadko umiera sam",
        "bullets": [
          "Wypadanie zapłonów, bogata mieszanka, olej/płyn w spalinach i nieszczelność wydechu przed sondą potrafią zabić katalizator albo tylko udawać jego śmierć. Wymiana katalizatora bez usunięcia przyczyny kończy się powrotem kodu."
        ]
      }
    ],
    "answers": [
      {
        "label": "Przyczyny przed wymianą katalizatora",
        "next": "C1"
      },
      {
        "label": "Przebiegi sond przed/za katalizatorem",
        "next": "C2"
      },
      {
        "label": "Nieszczelność wydechu przed sondą",
        "next": "C3"
      },
      {
        "label": "Plan: P0420 krok po kroku",
        "next": "R2"
      },
      {
        "label": "Mity: spacer sondy i usunięcie katalizatora",
        "next": "F1"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026 o sondach GMT400 1996–1999 (4 sondy, Bank 1 = strona kierowcy) i zasadzie monitora katalizatora; opis własnymi słowami"
    ],
    "graphic": "wydech-sondy-kat",
    "codes": [
      "P0420",
      "P0430"
    ],
    "links": [
      {
        "href": "/kody-obd/p0420",
        "label": "Karta kodu P0420"
      },
      {
        "href": "/poradniki/zaplon",
        "label": "Przewodnik: zapłon"
      },
      {
        "href": "/poradniki/egr",
        "label": "Przewodnik: EGR"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      }
    ]
  },
  "A4": {
    "id": "A4",
    "kind": "question",
    "title": "Tykanie kolektora na zimno, cichnie po rozgrzaniu",
    "short": "Klasyk 5.7 Vortec: urwana śruba skrajna kolektora.",
    "sections": [
      {
        "heading": "Rozpoznanie",
        "bullets": [
          "Tykanie jak maszyna do szycia na zimno, znikające po kilku minutach, to zwykle nieszczelność kolektor–głowica: metal rozszerza się i domyka szczelinę. Najczęściej pęka skrajna śruba, zwłaszcza tylna po stronie kierowcy — końce kolektora biorą największe naprężenia od rozszerzalności wzdłużnej.",
          "Tykanie rosnące na ciepło kieruj raczej na popychacze/rozrząd niż wydech. Sadza przy porcie i podmuch wyczuwalny (ostrożnie, gorące!) potwierdzają wyciek."
        ]
      },
      {
        "heading": "Dlaczego to ważne",
        "bullets": [
          "Nieszczelność przed sondą upstream zasysa powietrze, sonda widzi ubogo, PCM wzbogaca — rośnie spalanie i cierpi katalizator."
        ]
      }
    ],
    "answers": [
      {
        "label": "Diagnoza urwanej śruby i plan demontażu",
        "next": "D1"
      },
      {
        "label": "Ekstrakcja urwanej śruby",
        "next": "D2"
      },
      {
        "label": "Montaż, uszczelka i moment — NIEPEWNOŚĆ",
        "next": "D3"
      },
      {
        "label": "Plan: kolektor raz a dobrze",
        "next": "R3"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026 o tykaniu kolektora 5.7 Vortec i urwanych śrubach; momenty z wtórnych zestawień sprzeczne — NIEPEWNOŚĆ, potwierdź w manualu GM dla rocznika"
    ],
    "graphic": "kolektor-sruby",
    "links": [
      {
        "href": "/poradniki/sruby-kolektora-wydechowego",
        "label": "Przewodnik: urwane śruby kolektora (pełna procedura)"
      },
      {
        "href": "/poradniki/uszczelki-kolektora",
        "label": "Przewodnik: uszczelki kolektora"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      },
      {
        "href": "/narzedzia/rpo",
        "label": "Dekoder RPO"
      }
    ]
  },
  "A5": {
    "id": "A5",
    "kind": "question",
    "title": "Sondy O2: która jest która i kody grzałki",
    "short": "1996–1999 V8: 4 sondy. Bank 1 = kierowca.",
    "sections": [
      {
        "heading": "Mapa sond",
        "bullets": [
          "Bank 1 = strona kierowcy (cylinder 1), Bank 2 = pasażer. Sensor 1 = przed katalizatorem (sterowanie mieszanką), Sensor 2 = za katalizatorem (monitor katalizatora). 1996–1999 V8 ma 4 sondy 4-przewodowe z grzałką; 1988–1995 zwykle 1–2 przed katalizatorem."
        ]
      },
      {
        "heading": "Kody",
        "bullets": [
          "P0131–P0161: sygnał sond; P0135/P0141/P0155/P0161: obwody grzałek. Kod grzałki najpierw sprawdź bezpiecznik, zasilanie i masę oraz przetarte przewody przy wydechu — sonda jest ostatnia."
        ]
      }
    ],
    "answers": [
      {
        "label": "Mapa Bank/Sensor i numery",
        "next": "E1"
      },
      {
        "label": "Grzałka i okablowanie",
        "next": "E2"
      },
      {
        "label": "Wymiana sondy bez urwania gwintu",
        "next": "E3"
      },
      {
        "label": "Plan: sondy",
        "next": "R4"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026 o sondach GMT400 1996–1999 (4 sondy, Bank 1 = strona kierowcy) i zasadzie monitora katalizatora; opis własnymi słowami"
    ],
    "graphic": "wydech-sondy-kat",
    "codes": [
      "P0135",
      "P0141",
      "P0155",
      "P0161"
    ],
    "links": [
      {
        "href": "/kody-obd/p0420",
        "label": "Karta kodu P0420"
      },
      {
        "href": "/poradniki/zaplon",
        "label": "Przewodnik: zapłon"
      },
      {
        "href": "/poradniki/egr",
        "label": "Przewodnik: EGR"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      }
    ]
  },
  "A6": {
    "id": "A6",
    "kind": "question",
    "title": "Brak mocy i dławienie na obrotach",
    "short": "Zapchany katalizator czy co innego? Zmierz, nie zgaduj.",
    "sections": [
      {
        "heading": "Objawy zatkania",
        "bullets": [
          "Auto jedzie „jak z przyczepą”, nie wchodzi na obroty, podciśnienie kolektora spada przy utrzymanych 2500 obr./min, czasem syczenie wydechu i przegrzewanie. Przyczyną bywa stopiony wkład po misfire albo rozpadnięta ceramika."
        ]
      },
      {
        "heading": "Potwierdzenie",
        "bullets": [
          "Ciśnienie zwrotne (backpressure) mierzone w porcie sondy upstream albo test podciśnienia; temperatury przed/za katalizatorem pirometrem są tylko wskazówką. Najpierw wyklucz paliwo, zapłon i dolot."
        ]
      }
    ],
    "answers": [
      {
        "label": "Pomiar zatkania katalizatora",
        "next": "C4"
      },
      {
        "label": "Przyczyny śmierci katalizatora",
        "next": "C1"
      },
      {
        "label": "Plan: katalizator",
        "next": "R5"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026 o sondach GMT400 1996–1999 (4 sondy, Bank 1 = strona kierowcy) i zasadzie monitora katalizatora; opis własnymi słowami"
    ],
    "graphic": "wydech-sondy-kat",
    "links": [
      {
        "href": "/kody-obd/p0420",
        "label": "Karta kodu P0420"
      },
      {
        "href": "/poradniki/zaplon",
        "label": "Przewodnik: zapłon"
      },
      {
        "href": "/poradniki/egr",
        "label": "Przewodnik: EGR"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      }
    ]
  },
  "B1": {
    "id": "B1",
    "kind": "check",
    "title": "P0440 vs P0442 vs P0446 vs P1441",
    "short": "Cztery kody, cztery różne testy PCM.",
    "sections": [
      {
        "heading": "Rozróżnienie",
        "bullets": [
          "P0440 — duża nieszczelność: układ nie osiąga podciśnienia (korek, odpięty przewód, vent otwarty, purge zamknięty, FTP).",
          "P0442 — mała nieszczelność: podciśnienie osiągane, ale zanika za szybko (uszczelka korka, mikropęknięcie węża).",
          "P0446 — ograniczenie vent: przy otwartym vent i purge podciśnienie rośnie za mocno (vent zamknięty, zatkany wąż/kanister).",
          "P1441 — przepływ purge bez komendy: purge nieszczelny/otwarty na stałe; objawem bywa trudny rozruch po tankowaniu i falowanie."
        ]
      },
      {
        "heading": "Warunki testu",
        "bullets": [
          "Test EVAP rusza tylko przy spełnionych warunkach (poziom paliwa w zakresie, temperatury, ciśnienie barometryczne, napięcie). Brak kodu po kasowaniu przez tydzień nie dowodzi naprawy — monitor mógł jeszcze nie ruszyć."
        ]
      }
    ],
    "answers": [
      {
        "label": "Korek i przewody",
        "next": "B2"
      },
      {
        "label": "Test zaworów skanerem",
        "next": "B3"
      },
      {
        "label": "Plan EVAP",
        "next": "R1"
      }
    ],
    "sources": [
      "GM TSB 00-06-04-011A (P0440/P0441/P0442/P0446, 1996–2002) + karty kodów GM 1999 w bazie gmt400.pl; otwarte w sesji 25.12.2026"
    ],
    "codes": [
      "P0440",
      "P0442",
      "P0446",
      "P1441"
    ],
    "links": [
      {
        "href": "/kody-obd/p0440",
        "label": "Karta kodu P0440"
      },
      {
        "href": "/kody-obd/p0442",
        "label": "Karta kodu P0442"
      },
      {
        "href": "/kody-obd/p0446",
        "label": "Karta kodu P0446"
      },
      {
        "href": "/poradniki/paliwo-csfi",
        "label": "Przewodnik: paliwo CSFI"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      }
    ]
  },
  "B2": {
    "id": "B2",
    "kind": "check",
    "title": "Korek wlewu, przewody, kanister — oględziny",
    "short": "Najtańsze przyczyny najpierw, ręką i latarką.",
    "sections": [
      {
        "heading": "Krok po kroku",
        "bullets": [
          "Korek: uszczelka spękana/wyrobiona, klikanie zapadki, rdza na szyjce wlewu. Korek zamienny musi być do enhanced EVAP, nie „uniwersalny”.",
          "Przewody od baku do kanistra i do purge: pęknięcia przy złączach, przetarcia o ramę, sparciałe gumowe końcówki. Złącza szybkie (quick-connect) muszą klikać.",
          "Kanister: pęknięta obudowa, zalanie paliwem (ciężki, zapach), granulki węgla w przewodach purge — węgiel w zaworze purge blokuje go w pozycji otwartej."
        ]
      },
      {
        "heading": "Czego nie robić",
        "bullets": [
          "Nie smaruj uszczelki korka „na próbę” i nie kasuj kodu bez zapisu freeze frame — stracisz warunki wystąpienia."
        ]
      }
    ],
    "answers": [
      {
        "label": "Test dymem",
        "next": "B4"
      },
      {
        "label": "Zawory purge/vent/FTP",
        "next": "B3"
      },
      {
        "label": "Plan EVAP",
        "next": "R1"
      }
    ],
    "sources": [
      "GM TSB 00-06-04-011A (P0440/P0441/P0442/P0446, 1996–2002) + karty kodów GM 1999 w bazie gmt400.pl; otwarte w sesji 25.12.2026"
    ],
    "partIds": [
      "korek-wlewu",
      "przewod-evap",
      "kanister"
    ],
    "links": [
      {
        "href": "/kody-obd/p0440",
        "label": "Karta kodu P0440"
      },
      {
        "href": "/kody-obd/p0442",
        "label": "Karta kodu P0442"
      },
      {
        "href": "/kody-obd/p0446",
        "label": "Karta kodu P0446"
      },
      {
        "href": "/poradniki/paliwo-csfi",
        "label": "Przewodnik: paliwo CSFI"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      }
    ]
  },
  "B3": {
    "id": "B3",
    "kind": "check",
    "title": "Purge, vent i czujnik FTP — test skanerem",
    "short": "Komendy aktywne + odczyt FTP w calach H2O.",
    "sections": [
      {
        "heading": "Testy",
        "bullets": [
          "FTP na otwartym układzie ma wskazywać ok. 0 in H2O; zakres czujnika to ok. +7,5 do −17,5 in H2O — to ułamki psi, dlatego nie wolno dmuchać sprężarką.",
          "Purge: komenda otwarcia na ciepłym silniku ma wywołać przepływ/podciśnienie i zmianę korekt; zawór tyka (PWM) — samo tykanie nie dowodzi szczelności w pozycji zamkniętej (P1441).",
          "Vent: normalnie otwarty, zamyka się tylko do testu. Sprawdź zasilanie, masę sterowaną przez PCM i czy nie jest zalany wodą/błotem (okolice baku)."
        ]
      },
      {
        "heading": "Elektryka",
        "bullets": [
          "P0443/P0449 to kody obwodów — mierz napięcie i ciągłość, nie wymieniaj zaworu na ślepo. Przetarta wiązka przy ramie to częsta przyczyna przerywanych kodów."
        ]
      }
    ],
    "answers": [
      {
        "label": "Test dymem",
        "next": "B4"
      },
      {
        "label": "Plan EVAP",
        "next": "R1"
      }
    ],
    "sources": [
      "GM TSB 00-06-04-011A (P0440/P0441/P0442/P0446, 1996–2002) + karty kodów GM 1999 w bazie gmt400.pl; otwarte w sesji 25.12.2026"
    ],
    "graphic": "evap-uklad",
    "partIds": [
      "purge",
      "vent",
      "ftp"
    ],
    "toolNames": [
      "Skaner OBD-II z danymi na żywo",
      "Multimetr"
    ],
    "codes": [
      "P0443",
      "P0449",
      "P0452",
      "P0453"
    ],
    "links": [
      {
        "href": "/kody-obd/p0440",
        "label": "Karta kodu P0440"
      },
      {
        "href": "/kody-obd/p0442",
        "label": "Karta kodu P0442"
      },
      {
        "href": "/kody-obd/p0446",
        "label": "Karta kodu P0446"
      },
      {
        "href": "/poradniki/paliwo-csfi",
        "label": "Przewodnik: paliwo CSFI"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      }
    ]
  },
  "B4": {
    "id": "B4",
    "kind": "check",
    "title": "Test dymem EVAP — znajdź wyciek, nie zgaduj",
    "short": "Dym o niskim ciśnieniu przez port serwisowy.",
    "sections": [
      {
        "heading": "Procedura",
        "bullets": [
          "Podłącz maszynę dymową do portu serwisowego EVAP, zamknij vent komendą skanera (albo zaciśnij wąż vent), wprowadzaj dym przy ciśnieniu rzędu cali słupa wody — zgodnie z instrukcją urządzenia.",
          "Oglądaj: korek i szyjkę, złącza przy baku, kanister, przewody do purge, uszczelnienie pompy paliwa i FTP. Dym przy korku = korek/szyjka; przy baku = uszczelki modułu pompy."
        ]
      },
      {
        "heading": "Alternatywa warsztatowa",
        "bullets": [
          "Bez maszyny dymowej: test podciśnienia ręczną pompką na odłączonych sekcjach (purge zamknięty ma trzymać podciśnienie). Nie używaj sprężonego powietrza z warsztatowej instalacji bez regulatora niskiego ciśnienia."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan EVAP",
        "next": "R1"
      },
      {
        "label": "Korek i przewody jeszcze raz",
        "next": "B2"
      }
    ],
    "sources": [
      "GM TSB 00-06-04-011A (P0440/P0441/P0442/P0446, 1996–2002) + karty kodów GM 1999 w bazie gmt400.pl; otwarte w sesji 25.12.2026"
    ],
    "toolNames": [
      "Maszyna dymowa EVAP",
      "Ręczna pompka podciśnienia"
    ],
    "links": [
      {
        "href": "/kody-obd/p0440",
        "label": "Karta kodu P0440"
      },
      {
        "href": "/kody-obd/p0442",
        "label": "Karta kodu P0442"
      },
      {
        "href": "/kody-obd/p0446",
        "label": "Karta kodu P0446"
      },
      {
        "href": "/poradniki/paliwo-csfi",
        "label": "Przewodnik: paliwo CSFI"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      }
    ]
  },
  "C1": {
    "id": "C1",
    "kind": "check",
    "title": "P0420: usuń przyczynę, zanim wymienisz katalizator",
    "short": "Misfire i bogata mieszanka zabijają nowy wkład tak samo.",
    "sections": [
      {
        "heading": "Lista przed katalizatorem",
        "bullets": [
          "Kody misfire (P0300–P0308), korekty paliwowe daleko od zera, nieszczelność dolotu/wydechu, zużyte świece/przewody, cieknący wtryskiwacz CSFI, olej lub płyn chłodniczy w spalinach.",
          "Sonda upstream leniwa (wolne przełączanie) i sonda downstream uszkodzona też potrafią wywołać P0420 przy sprawnym katalizatorze."
        ]
      },
      {
        "heading": "Zasada",
        "bullets": [
          "Nowy katalizator na silnik z misfire to wyrzucone pieniądze — najpierw zapłon/paliwo, potem ponowny test monitora."
        ]
      }
    ],
    "answers": [
      {
        "label": "Przebiegi sond",
        "next": "C2"
      },
      {
        "label": "Nieszczelność wydechu",
        "next": "C3"
      },
      {
        "label": "Plan P0420",
        "next": "R2"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026 o sondach GMT400 1996–1999 (4 sondy, Bank 1 = strona kierowcy) i zasadzie monitora katalizatora; opis własnymi słowami"
    ],
    "codes": [
      "P0420",
      "P0300"
    ],
    "links": [
      {
        "href": "/kody-obd/p0420",
        "label": "Karta kodu P0420"
      },
      {
        "href": "/poradniki/zaplon",
        "label": "Przewodnik: zapłon"
      },
      {
        "href": "/poradniki/egr",
        "label": "Przewodnik: EGR"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      },
      {
        "href": "/poradniki/paliwo-csfi",
        "label": "Przewodnik: paliwo CSFI"
      }
    ]
  },
  "C2": {
    "id": "C2",
    "kind": "check",
    "title": "Przebiegi sond: przednia szybka, tylna spokojna",
    "short": "Porównaj Sensor 1 i Sensor 2 na ciepłym silniku.",
    "sections": [
      {
        "heading": "Odczyt",
        "bullets": [
          "Ciepły silnik, stałe obroty ok. 2000–2500: Sensor 1 przełącza się szybko między ok. 0,1 a 0,9 V. Sensor 2 przy sprawnym katalizatorze jest wyraźnie wolniejszy i stabilniejszy (często ok. 0,5–0,7 V).",
          "Tylna sonda naśladująca przednią = słaba zdolność magazynowania tlenu, czyli katalizator albo nieszczelność wydechu między sondami. Płaska linia 0,45 V = obwód otwarty/brak sygnału, nie „sprawny katalizator”."
        ]
      },
      {
        "heading": "Pułapki",
        "bullets": [
          "Zimny silnik, niska prędkość odświeżania taniego skanera i sonda downstream z uszkodzoną grzałką fałszują obraz. Porównuj oba banki, jeśli układ jest dwubankowy."
        ]
      }
    ],
    "answers": [
      {
        "label": "Nieszczelność wydechu",
        "next": "C3"
      },
      {
        "label": "Mapa sond",
        "next": "E1"
      },
      {
        "label": "Plan P0420",
        "next": "R2"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026 o sondach GMT400 1996–1999 (4 sondy, Bank 1 = strona kierowcy) i zasadzie monitora katalizatora; opis własnymi słowami"
    ],
    "graphic": "przebiegi-o2",
    "toolNames": [
      "Skaner OBD-II z danymi na żywo"
    ],
    "links": [
      {
        "href": "/kody-obd/p0420",
        "label": "Karta kodu P0420"
      },
      {
        "href": "/poradniki/zaplon",
        "label": "Przewodnik: zapłon"
      },
      {
        "href": "/poradniki/egr",
        "label": "Przewodnik: EGR"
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
    "title": "Nieszczelność wydechu przed sondą udaje P0420",
    "short": "Sadza, tykanie, urwane śruby kolektora i flansze.",
    "sections": [
      {
        "heading": "Gdzie szukać",
        "bullets": [
          "Kolektor–głowica (urwane śruby skrajne), flansza kolektor–rura (doniczka/uszkodzona uszczelka), pęknięcia rur przed katalizatorem, gniazdo sondy.",
          "Powietrze zasysane impulsami spalin rozcieńcza spaliny przy sondzie: PCM widzi ubogo i wzbogaca, a monitor katalizatora dostaje fałszywy obraz."
        ]
      },
      {
        "heading": "Test",
        "bullets": [
          "Na zimno: słuchaj tykania, szukaj sadzy, dym do wydechu przy zgaszonym silniku (warsztat) pokazuje wycieki bez poparzeń. Nie zatykać wydechu ręką na pracującym silniku."
        ]
      }
    ],
    "answers": [
      {
        "label": "Urwane śruby kolektora",
        "next": "D1"
      },
      {
        "label": "Plan P0420",
        "next": "R2"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026 o sondach GMT400 1996–1999 (4 sondy, Bank 1 = strona kierowcy) i zasadzie monitora katalizatora; opis własnymi słowami",
      "Materiały otwarte w sesji 25.12.2026 o tykaniu kolektora 5.7 Vortec i urwanych śrubach; momenty z wtórnych zestawień sprzeczne — NIEPEWNOŚĆ, potwierdź w manualu GM dla rocznika"
    ],
    "partIds": [
      "uszczelka-kolektora",
      "uszczelka-flanszy"
    ],
    "links": [
      {
        "href": "/kody-obd/p0420",
        "label": "Karta kodu P0420"
      },
      {
        "href": "/poradniki/zaplon",
        "label": "Przewodnik: zapłon"
      },
      {
        "href": "/poradniki/egr",
        "label": "Przewodnik: EGR"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      },
      {
        "href": "/poradniki/uszczelki-kolektora",
        "label": "Przewodnik: uszczelki kolektora"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      },
      {
        "href": "/narzedzia/rpo",
        "label": "Dekoder RPO"
      }
    ]
  },
  "C4": {
    "id": "C4",
    "kind": "check",
    "title": "Zapchany katalizator: backpressure i podciśnienie",
    "short": "Pomiar zamiast wymiany „na próbę”.",
    "sections": [
      {
        "heading": "Pomiary",
        "bullets": [
          "Manometr ciśnienia zwrotnego w porcie sondy upstream: rosnące ciśnienie wraz z obrotami potwierdza zatkanie; próg interpretuj wg instrukcji przyrządu/manualu — NIEPEWNOŚĆ co do jednej uniwersalnej wartości dla GMT400.",
          "Podciśnienie kolektora przy utrzymanych ok. 2500 obr./min: wyraźny spadek po kilku sekundach sugeruje dławienie wydechu. Pirometr przed/za katalizatorem to tylko wskazówka, nie dowód."
        ]
      },
      {
        "heading": "Decyzja",
        "bullets": [
          "Potwierdzone zatkanie + usunięta przyczyna (misfire/mieszanka) = wymiana katalizatora na dedykowany direct-fit o właściwej przepustowości; wkład uniwersalny wymaga spawania i doboru pod silnik/GVW."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan: katalizator",
        "next": "R5"
      },
      {
        "label": "Przyczyny śmierci katalizatora",
        "next": "C1"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026 o sondach GMT400 1996–1999 (4 sondy, Bank 1 = strona kierowcy) i zasadzie monitora katalizatora; opis własnymi słowami"
    ],
    "toolNames": [
      "Manometr ciśnienia zwrotnego wydechu",
      "Pirometr IR"
    ],
    "links": [
      {
        "href": "/kody-obd/p0420",
        "label": "Karta kodu P0420"
      },
      {
        "href": "/poradniki/zaplon",
        "label": "Przewodnik: zapłon"
      },
      {
        "href": "/poradniki/egr",
        "label": "Przewodnik: EGR"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      }
    ]
  },
  "D1": {
    "id": "D1",
    "kind": "check",
    "title": "Urwana śruba kolektora: ocena przed demontażem",
    "short": "Która śruba, ile wystaje, czy kolektor jest krzywy.",
    "sections": [
      {
        "heading": "Ocena",
        "bullets": [
          "Zidentyfikuj brakujące/urwane śruby (skrajne, zwłaszcza tylne), sprawdź sadzę przy portach i pęknięcia kolektora. Kolektor z krzywą płaszczyzną będzie ciekł mimo nowej uszczelki — sprawdź liniałem po demontażu, ewentualnie planowanie.",
          "Przygotuj: penetrant na dzień wcześniej, nowe śruby/zestaw, uszczelki, uszczelkę flanszy. Licz się z kolejnymi urwaniami przy odkręcaniu — to norma przy tym wieku, nie pech."
        ]
      },
      {
        "heading": "Dostęp",
        "bullets": [
          "Koło i nadkole wewnętrzne często dają lepszy dostęp niż od góry; tylne śruby przy grodzi są najgorsze. Zabezpiecz auto na kobyłkach, wydech zimny."
        ]
      }
    ],
    "answers": [
      {
        "label": "Ekstrakcja",
        "next": "D2"
      },
      {
        "label": "Montaż i moment",
        "next": "D3"
      },
      {
        "label": "Plan kolektora",
        "next": "R3"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026 o tykaniu kolektora 5.7 Vortec i urwanych śrubach; momenty z wtórnych zestawień sprzeczne — NIEPEWNOŚĆ, potwierdź w manualu GM dla rocznika"
    ],
    "graphic": "kolektor-sruby",
    "partIds": [
      "sruby-kolektora",
      "uszczelka-kolektora"
    ],
    "toolNames": [
      "Penetrant do zapieczonych śrub"
    ],
    "links": [
      {
        "href": "/poradniki/uszczelki-kolektora",
        "label": "Przewodnik: uszczelki kolektora"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      },
      {
        "href": "/narzedzia/rpo",
        "label": "Dekoder RPO"
      }
    ]
  },
  "D2": {
    "id": "D2",
    "kind": "check",
    "title": "Ekstrakcja urwanej śruby bez zdejmowania głowicy",
    "short": "Spawana nakrętka, lewe wiertła, cierpliwość.",
    "sections": [
      {
        "heading": "Metody od najbezpieczniejszej",
        "bullets": [
          "Wystający kikut: penetrant, ciepło, szczypce/nakrętka przyspawana MIG-iem — ciepło spawania pomaga ruszyć gwint; to zwykle najskuteczniejsza metoda.",
          "Na równo z głowicą: punktak w osi, lewe wiertła stopniowo, prowadnica jeśli dostęp pozwala. Ekstraktor (easy-out) w zapieczonej śrubie łatwo pęka i zamienia 2 godziny w zdjęcie głowicy — używaj z wyczuciem albo wcale.",
          "Uszkodzony gwint: naprawa wkładką gwintową (helicoil) o właściwym rozmiarze; wiertło i gwintownik prosto, bez poszerzania otworu „na oko”."
        ]
      },
      {
        "heading": "Czego nie robić",
        "bullets": [
          "Nie wierć bez kontroli głębokości (kanały wodne/olejowe w głowicy), nie grzej głowicy palnikiem bez osłony przewodów i nie pracuj przy przewodach paliwowych. Brak dostępu/prostego prowadzenia = warsztat, zanim zniszczysz głowicę."
        ]
      }
    ],
    "answers": [
      {
        "label": "Montaż i moment",
        "next": "D3"
      },
      {
        "label": "Plan kolektora",
        "next": "R3"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026 o tykaniu kolektora 5.7 Vortec i urwanych śrubach; momenty z wtórnych zestawień sprzeczne — NIEPEWNOŚĆ, potwierdź w manualu GM dla rocznika"
    ],
    "toolNames": [
      "Lewe wiertła i ekstraktory",
      "Penetrant do zapieczonych śrub"
    ],
    "links": [
      {
        "href": "/poradniki/uszczelki-kolektora",
        "label": "Przewodnik: uszczelki kolektora"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      },
      {
        "href": "/narzedzia/rpo",
        "label": "Dekoder RPO"
      }
    ],
    "level": "warsztat"
  },
  "D3": {
    "id": "D3",
    "kind": "check",
    "title": "Montaż kolektora: uszczelka, kolejność, moment",
    "short": "NIEPEWNOŚĆ momentu — źródła wtórne są sprzeczne.",
    "sections": [
      {
        "heading": "Montaż",
        "bullets": [
          "Czyste, płaskie powierzchnie, nowa uszczelka, nowe śruby. Dokręcaj od środka na zewnątrz, etapami, na zimno; po cyklu cieplnym kontrola dokręcenia wg manualu.",
          "Moment: wtórne zestawienia dla 5.7 Vortec podają sprzeczne wartości (m.in. ok. 15–18 lb-ft oraz 35 lb-ft) — NIEPEWNOŚĆ. Nie zgaduj: potwierdź w manualu GM dla swojego rocznika/silnika przed montażem. Przekręcenie krzywi kolektor i urywa śruby, niedokręcenie cieknie."
        ]
      },
      {
        "heading": "Śruby i pasta",
        "bullets": [
          "Śruby dedykowane do kolektora wydechowego (klasa i długość), nie przypadkowe z marketu. Pasta antyzatarciowa na gwint zmienia tarcie i moment skuteczny — jeśli manual jej nie przewiduje, stosuj świadomie i nie dokładaj momentu."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan kolektora",
        "next": "R3"
      },
      {
        "label": "Nieszczelność a P0420",
        "next": "C3"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026 o tykaniu kolektora 5.7 Vortec i urwanych śrubach; momenty z wtórnych zestawień sprzeczne — NIEPEWNOŚĆ, potwierdź w manualu GM dla rocznika"
    ],
    "partIds": [
      "sruby-kolektora",
      "uszczelka-kolektora",
      "uszczelka-flanszy"
    ],
    "toolNames": [
      "Klucz dynamometryczny"
    ],
    "links": [
      {
        "href": "/poradniki/uszczelki-kolektora",
        "label": "Przewodnik: uszczelki kolektora"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      },
      {
        "href": "/narzedzia/rpo",
        "label": "Dekoder RPO"
      }
    ]
  },
  "E1": {
    "id": "E1",
    "kind": "info",
    "title": "Mapa sond GMT400 i numery — zweryfikuj po VIN",
    "short": "Bank 1 kierowca, Sensor 1 przed, Sensor 2 za katem.",
    "sections": [
      {
        "heading": "Mapa",
        "bullets": [
          "1996–1999 V8: B1S1 i B2S1 przed katalizatorami (mieszanka), B1S2 i B2S2 za katalizatorami (monitor). Warianty GVW i pojedynczy/podwójny wydech zmieniają układ — policz sondy pod autem, zanim zamówisz.",
          "Numery z materiałów sesji: ACDelco AFS105 wskazywana jako downstream, AFS106 jako OEM dla Suburbana — NIEPEWNOŚĆ pozycji/rocznika, potwierdź po VIN i złączu (kształt wtyczki, długość przewodu), nie po samym opisie aukcji. Gwint sond typowo M18×1,5."
        ]
      },
      {
        "heading": "Marki",
        "bullets": [
          "ACDelco, Denso, NTK — sondy „uniwersalne” do lutowania przewodów to źródło kodów grzałki i sygnału; wybieraj direct-fit z właściwą wtyczką."
        ]
      }
    ],
    "answers": [
      {
        "label": "Grzałka i okablowanie",
        "next": "E2"
      },
      {
        "label": "Wymiana sondy",
        "next": "E3"
      },
      {
        "label": "Plan sond",
        "next": "R4"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026 o sondach GMT400 1996–1999 (4 sondy, Bank 1 = strona kierowcy) i zasadzie monitora katalizatora; opis własnymi słowami"
    ],
    "graphic": "wydech-sondy-kat",
    "partIds": [
      "sonda-downstream",
      "sonda-upstream"
    ],
    "links": [
      {
        "href": "/kody-obd/p0420",
        "label": "Karta kodu P0420"
      },
      {
        "href": "/poradniki/zaplon",
        "label": "Przewodnik: zapłon"
      },
      {
        "href": "/poradniki/egr",
        "label": "Przewodnik: EGR"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      }
    ]
  },
  "E2": {
    "id": "E2",
    "kind": "check",
    "title": "Grzałka sondy i okablowanie przy wydechu",
    "short": "Bezpiecznik, zasilanie, masa, przetarcia.",
    "sections": [
      {
        "heading": "Diagnostyka",
        "bullets": [
          "Kod grzałki (P0135/P0141/P0155/P0161): sprawdź bezpiecznik obwodu, napięcie zasilania grzałki przy włączonym zapłonie, masę sterowaną i opór grzałki sondy (porównaj z drugą sondą tego samego typu).",
          "Przewody przy wydechu: stopiona/przetarta izolacja, wtyczki zalane olejem, przewód dotykający rury po wymianie wydechu. Sygnał sondy prowadź z dala od przewodów zapłonowych."
        ]
      },
      {
        "heading": "Uwaga",
        "bullets": [
          "Nie mierz oporu na podłączonej do PCM sondzie i nie podawaj napięcia na przewód sygnałowy — uszkodzisz wejście PCM."
        ]
      }
    ],
    "answers": [
      {
        "label": "Wymiana sondy",
        "next": "E3"
      },
      {
        "label": "Plan sond",
        "next": "R4"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026 o sondach GMT400 1996–1999 (4 sondy, Bank 1 = strona kierowcy) i zasadzie monitora katalizatora; opis własnymi słowami"
    ],
    "toolNames": [
      "Multimetr"
    ],
    "codes": [
      "P0135",
      "P0141",
      "P0155",
      "P0161"
    ],
    "links": [
      {
        "href": "/kody-obd/p0420",
        "label": "Karta kodu P0420"
      },
      {
        "href": "/poradniki/zaplon",
        "label": "Przewodnik: zapłon"
      },
      {
        "href": "/poradniki/egr",
        "label": "Przewodnik: EGR"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      }
    ]
  },
  "E3": {
    "id": "E3",
    "kind": "check",
    "title": "Wymiana sondy O2 bez zniszczenia gwintu",
    "short": "Nasadka z wycięciem, penetrant, moment z manualu.",
    "sections": [
      {
        "heading": "Procedura",
        "bullets": [
          "Zimny lub lekko ciepły wydech (nie gorący), penetrant na gwint, nasadka do sond z wycięciem na przewód, odłącz wtyczkę przed kręceniem. Zapieczona sonda: pracuj wahadłowo, nie szarp — urwany gwint w rurze to spawanie nowej mufy.",
          "Nowa sonda direct-fit ma zwykle fabrycznie nałożoną pastę na gwint; nie smaruj końcówki pomiarowej niczym — silikon i pasta na elemencie pomiarowym zabijają sondę. Moment dokręcenia potwierdź w manualu; NIEPEWNOŚĆ co do jednej wartości dla wszystkich pozycji."
        ]
      },
      {
        "heading": "Po wymianie",
        "bullets": [
          "Skasuj kody, przejedź cykl, sprawdź przebiegi i status monitorów. Samo skasowanie bez jazdy nie dowodzi naprawy."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan sond",
        "next": "R4"
      },
      {
        "label": "Przebiegi sond",
        "next": "C2"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026 o sondach GMT400 1996–1999 (4 sondy, Bank 1 = strona kierowcy) i zasadzie monitora katalizatora; opis własnymi słowami"
    ],
    "partIds": [
      "sonda-upstream",
      "sonda-downstream"
    ],
    "toolNames": [
      "Nasadka do sond lambda",
      "Penetrant do zapieczonych śrub"
    ],
    "links": [
      {
        "href": "/kody-obd/p0420",
        "label": "Karta kodu P0420"
      },
      {
        "href": "/poradniki/zaplon",
        "label": "Przewodnik: zapłon"
      },
      {
        "href": "/poradniki/egr",
        "label": "Przewodnik: EGR"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      }
    ]
  },
  "F1": {
    "id": "F1",
    "kind": "info",
    "title": "Mity: spacer sondy, usunięcie katalizatora, korek",
    "short": "Obejścia, które wracają na przeglądzie i w kodach.",
    "sections": [
      {
        "heading": "Spacer / emulator",
        "bullets": [
          "Przedłużka sondy downstream i emulatory to obchodzenie monitora emisji: nie naprawiają katalizatora, mogą nie przejść badania technicznego i nie usuwają przyczyny (misfire/mieszanka dalej niszczy silnik). Ten przewodnik ich nie poleca."
        ]
      },
      {
        "heading": "Usunięcie katalizatora i EVAP",
        "bullets": [
          "Wykasowanie kodów w PCM, usunięcie katalizatora/EVAP i „pusty” kanister to ingerencja w układ emisji — problemy na przeglądzie w Polsce i przy sprzedaży. Napraw układ; części direct-fit są dostępne.",
          "Korek „uniwersalny” bez zaworu do enhanced EVAP potrafi sam wywołać P0440/P0442."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan P0420",
        "next": "R2"
      },
      {
        "label": "Plan EVAP",
        "next": "R1"
      },
      {
        "label": "Polska: przegląd i emisje",
        "next": "F2"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026 o sondach GMT400 1996–1999 (4 sondy, Bank 1 = strona kierowcy) i zasadzie monitora katalizatora; opis własnymi słowami"
    ],
    "links": [
      {
        "href": "/kody-obd/p0420",
        "label": "Karta kodu P0420"
      },
      {
        "href": "/poradniki/zaplon",
        "label": "Przewodnik: zapłon"
      },
      {
        "href": "/poradniki/egr",
        "label": "Przewodnik: EGR"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      }
    ]
  },
  "F2": {
    "id": "F2",
    "kind": "info",
    "title": "Polska: przegląd, analiza spalin i części z USA",
    "short": "Sprawny monitor OBD i szczelny wydech to podstawa.",
    "sections": [
      {
        "heading": "Przegląd",
        "bullets": [
          "Nieszczelny wydech, świecący MIL i niesprawny katalizator to realne ryzyko negatywnego wyniku badania, w tym analizy spalin. Przed przeglądem: brak kodów aktywnych, monitory ukończone (nie tuż po kasowaniu), szczelny kolektor i flansze."
        ]
      },
      {
        "heading": "Części",
        "bullets": [
          "Sondy, zawory EVAP i katalizatory direct-fit zamawiaj po VIN/roczniku/GVW; uwzględnij cło/VAT i czas wysyłki z USA. Katalizator uniwersalny dobieraj pod pojemność i normę, ze spawaniem w warsztacie wydechowym."
        ]
      }
    ],
    "answers": [
      {
        "label": "Gdzie kupić — plan",
        "next": "R5"
      },
      {
        "label": "Mity i obejścia",
        "next": "F1"
      }
    ],
    "sources": [
      "Materiały otwarte w sesji 25.12.2026 o sondach GMT400 1996–1999 (4 sondy, Bank 1 = strona kierowcy) i zasadzie monitora katalizatora; opis własnymi słowami"
    ],
    "links": [
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      },
      {
        "href": "/narzedzia/rpo",
        "label": "Dekoder RPO"
      }
    ]
  },
  "F3": {
    "id": "F3",
    "kind": "info",
    "title": "Eksploatacja: jak nie zabić katalizatora i EVAP",
    "short": "Misfire, przelewanie baku i krótkie trasy.",
    "sections": [
      {
        "heading": "Zasady",
        "bullets": [
          "Nie jeździj długo z misfire i migającym MIL — niespalone paliwo przegrzewa katalizator.",
          "Nie przelewaj baku „pod korek” po odbiciu pistoletu — ciekłe paliwo zalewa kanister EVAP i zawór purge.",
          "Krótkie trasy zimą: wilgoć w wydechu i niedogrzany katalizator; dłuższa trasa okresowo pomaga, ale nie leczy usterek. Olej i płyn chłodniczy w spalinach (uszczelki kolektora dolotowego Vortec) zatruwają sondy i katalizator."
        ]
      }
    ],
    "answers": [
      {
        "label": "Przyczyny P0420",
        "next": "C1"
      },
      {
        "label": "Korek i kanister",
        "next": "B2"
      }
    ],
    "sources": [
      "GM TSB 00-06-04-011A (P0440/P0441/P0442/P0446, 1996–2002) + karty kodów GM 1999 w bazie gmt400.pl; otwarte w sesji 25.12.2026"
    ],
    "links": [
      {
        "href": "/kody-obd/p0440",
        "label": "Karta kodu P0440"
      },
      {
        "href": "/kody-obd/p0442",
        "label": "Karta kodu P0442"
      },
      {
        "href": "/kody-obd/p0446",
        "label": "Karta kodu P0446"
      },
      {
        "href": "/poradniki/paliwo-csfi",
        "label": "Przewodnik: paliwo CSFI"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      },
      {
        "href": "/kody-obd/p0420",
        "label": "Karta kodu P0420"
      },
      {
        "href": "/poradniki/zaplon",
        "label": "Przewodnik: zapłon"
      },
      {
        "href": "/poradniki/egr",
        "label": "Przewodnik: EGR"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      }
    ]
  },
  "R1": {
    "id": "R1",
    "kind": "solution",
    "title": "Plan: EVAP P0440–P0446",
    "short": "Korek → przewody → zawory → dym → weryfikacja monitora.",
    "sections": [
      {
        "heading": "Plan krok po kroku",
        "bullets": [
          "Zapisz kody i freeze frame; rozróżnij P0440/P0442/P0446/P1441.",
          "Korek, szyjka, przewody, kanister — oględziny i wymiana sparciałych elementów.",
          "Skaner: FTP ok. 0 in H2O na otwartym układzie, komendy purge/vent, obwody P0443/P0449.",
          "Test dymem o niskim ciśnieniu i naprawa wskazanego miejsca, nie wymiana wszystkiego.",
          "Weryfikacja: cykl jazdy do ukończenia monitora EVAP."
        ]
      },
      {
        "heading": "Weryfikacja",
        "bullets": [
          "Skasuj kody dopiero po zapisie freeze frame, przejedź pełny cykl jazdy do ukończenia monitorów EVAP/katalizatora i potwierdź brak powrotu kodu. Sam brak MIL po krótkiej jeździe nie jest dowodem."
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
      "GM TSB 00-06-04-011A (P0440/P0441/P0442/P0446, 1996–2002) + karty kodów GM 1999 w bazie gmt400.pl; otwarte w sesji 25.12.2026"
    ],
    "partIds": [
      "korek-wlewu",
      "purge",
      "vent",
      "kanister",
      "ftp",
      "przewod-evap"
    ],
    "toolNames": [
      "Skaner OBD-II z danymi na żywo",
      "Maszyna dymowa EVAP"
    ],
    "codes": [
      "P0440",
      "P0442",
      "P0446"
    ],
    "links": [
      {
        "href": "/kody-obd/p0440",
        "label": "Karta kodu P0440"
      },
      {
        "href": "/kody-obd/p0442",
        "label": "Karta kodu P0442"
      },
      {
        "href": "/kody-obd/p0446",
        "label": "Karta kodu P0446"
      },
      {
        "href": "/poradniki/paliwo-csfi",
        "label": "Przewodnik: paliwo CSFI"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      }
    ]
  },
  "R2": {
    "id": "R2",
    "kind": "solution",
    "title": "Plan: P0420 bez wymiany na ślepo",
    "short": "Przyczyna → sondy → szczelność → dopiero katalizator.",
    "sections": [
      {
        "heading": "Plan krok po kroku",
        "bullets": [
          "Usuń misfire, korekty paliwowe i nieszczelności dolotu/wydechu.",
          "Porównaj przebiegi Sensor 1 vs Sensor 2 na ciepłym silniku, oba banki.",
          "Sprawdź kolektor i flansze przed sondami (urwane śruby!).",
          "Jeśli tylna sonda nadal naśladuje przednią przy sprawnych sondach i szczelnym wydechu — katalizator direct-fit.",
          "Weryfikacja monitora katalizatora po pełnym cyklu."
        ]
      },
      {
        "heading": "Weryfikacja",
        "bullets": [
          "Skasuj kody dopiero po zapisie freeze frame, przejedź pełny cykl jazdy do ukończenia monitorów EVAP/katalizatora i potwierdź brak powrotu kodu. Sam brak MIL po krótkiej jeździe nie jest dowodem."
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
      "Materiały otwarte w sesji 25.12.2026 o sondach GMT400 1996–1999 (4 sondy, Bank 1 = strona kierowcy) i zasadzie monitora katalizatora; opis własnymi słowami"
    ],
    "partIds": [
      "sonda-downstream",
      "katalizator",
      "uszczelka-flanszy"
    ],
    "toolNames": [
      "Skaner OBD-II z danymi na żywo"
    ],
    "codes": [
      "P0420"
    ],
    "links": [
      {
        "href": "/kody-obd/p0420",
        "label": "Karta kodu P0420"
      },
      {
        "href": "/poradniki/zaplon",
        "label": "Przewodnik: zapłon"
      },
      {
        "href": "/poradniki/egr",
        "label": "Przewodnik: EGR"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      }
    ]
  },
  "R3": {
    "id": "R3",
    "kind": "solution",
    "title": "Plan: kolektor i urwane śruby",
    "short": "Penetrant dzień wcześniej, nowe śruby i uszczelki.",
    "sections": [
      {
        "heading": "Plan krok po kroku",
        "bullets": [
          "Oceń urwane śruby, pęknięcia i płaskość kolektora; zamów zestaw śrub i uszczelki.",
          "Penetrant, demontaż z dostępem przez nadkole, ekstrakcja spawaną nakrętką/lewy wiertłem; gwint napraw wkładką.",
          "Montaż od środka na zewnątrz etapami; moment potwierdź w manualu GM — NIEPEWNOŚĆ wartości wtórnych.",
          "Kontrola po cyklu cieplnym, sprawdź brak tykania na zimno i sadzy."
        ]
      },
      {
        "heading": "Weryfikacja",
        "bullets": [
          "Skasuj kody dopiero po zapisie freeze frame, przejedź pełny cykl jazdy do ukończenia monitorów EVAP/katalizatora i potwierdź brak powrotu kodu. Sam brak MIL po krótkiej jeździe nie jest dowodem."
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
      "Materiały otwarte w sesji 25.12.2026 o tykaniu kolektora 5.7 Vortec i urwanych śrubach; momenty z wtórnych zestawień sprzeczne — NIEPEWNOŚĆ, potwierdź w manualu GM dla rocznika"
    ],
    "partIds": [
      "sruby-kolektora",
      "uszczelka-kolektora",
      "uszczelka-flanszy"
    ],
    "toolNames": [
      "Penetrant do zapieczonych śrub",
      "Lewe wiertła i ekstraktory",
      "Klucz dynamometryczny"
    ],
    "links": [
      {
        "href": "/poradniki/uszczelki-kolektora",
        "label": "Przewodnik: uszczelki kolektora"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Gdzie kupić części"
      },
      {
        "href": "/narzedzia/rpo",
        "label": "Dekoder RPO"
      }
    ]
  },
  "R4": {
    "id": "R4",
    "kind": "solution",
    "title": "Plan: sondy O2",
    "short": "Właściwy bank, właściwa pozycja, direct-fit.",
    "sections": [
      {
        "heading": "Plan krok po kroku",
        "bullets": [
          "Ustal bank i sensor z kodu; policz sondy i sprawdź wariant wydechu/GVW.",
          "Grzałka: bezpiecznik, zasilanie, masa, przewody przy wydechu.",
          "Wymiana nasadką do sond, bez smarowania końcówki; numer potwierdź po VIN/złączu (AFS105/AFS106 — NIEPEWNOŚĆ pozycji).",
          "Weryfikacja przebiegów i monitorów po cyklu jazdy."
        ]
      },
      {
        "heading": "Weryfikacja",
        "bullets": [
          "Skasuj kody dopiero po zapisie freeze frame, przejedź pełny cykl jazdy do ukończenia monitorów EVAP/katalizatora i potwierdź brak powrotu kodu. Sam brak MIL po krótkiej jeździe nie jest dowodem."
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
      "Materiały otwarte w sesji 25.12.2026 o sondach GMT400 1996–1999 (4 sondy, Bank 1 = strona kierowcy) i zasadzie monitora katalizatora; opis własnymi słowami"
    ],
    "partIds": [
      "sonda-upstream",
      "sonda-downstream"
    ],
    "toolNames": [
      "Nasadka do sond lambda",
      "Multimetr",
      "Skaner OBD-II z danymi na żywo"
    ],
    "links": [
      {
        "href": "/kody-obd/p0420",
        "label": "Karta kodu P0420"
      },
      {
        "href": "/poradniki/zaplon",
        "label": "Przewodnik: zapłon"
      },
      {
        "href": "/poradniki/egr",
        "label": "Przewodnik: EGR"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      }
    ]
  },
  "R5": {
    "id": "R5",
    "kind": "solution",
    "title": "Plan: katalizator zapchany / zużyty",
    "short": "Pomiar zatkania, przyczyna, direct-fit, weryfikacja.",
    "sections": [
      {
        "heading": "Plan krok po kroku",
        "bullets": [
          "Potwierdź zatkanie backpressure/podciśnieniem albo zużycie przebiegami sond.",
          "Usuń przyczynę: misfire, mieszanka, olej/płyn w spalinach, nieszczelność wydechu.",
          "Wymień na katalizator dedykowany pod silnik/GVW; nowe uszczelki flansz, sprawdź sondy.",
          "Weryfikacja: moc na obrotach, brak P0420 po ukończeniu monitora, szczelność na zimno."
        ]
      },
      {
        "heading": "Weryfikacja",
        "bullets": [
          "Skasuj kody dopiero po zapisie freeze frame, przejedź pełny cykl jazdy do ukończenia monitorów EVAP/katalizatora i potwierdź brak powrotu kodu. Sam brak MIL po krótkiej jeździe nie jest dowodem."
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
      "Materiały otwarte w sesji 25.12.2026 o sondach GMT400 1996–1999 (4 sondy, Bank 1 = strona kierowcy) i zasadzie monitora katalizatora; opis własnymi słowami"
    ],
    "partIds": [
      "katalizator",
      "uszczelka-flanszy",
      "sonda-downstream"
    ],
    "toolNames": [
      "Manometr ciśnienia zwrotnego wydechu",
      "Pirometr IR"
    ],
    "codes": [
      "P0420"
    ],
    "links": [
      {
        "href": "/kody-obd/p0420",
        "label": "Karta kodu P0420"
      },
      {
        "href": "/poradniki/zaplon",
        "label": "Przewodnik: zapłon"
      },
      {
        "href": "/poradniki/egr",
        "label": "Przewodnik: EGR"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      }
    ]
  }
};
