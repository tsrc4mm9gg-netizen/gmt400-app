import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik zakupowy skanera diagnostycznego do GMT400 — drzewko
 * decyzyjne: rocznik i protokół (ALDL 12-pin, przejściowy 1995, OBD-II
 * J1850 VPW/Class 2), poziom zadania (kody, dane na żywo, enhanced
 * ABS/SRS/skrzynia, funkcje dwukierunkowe), forma sprzętu (dongle,
 * ręczny, warsztatowy, Tech 2/Tech2Win, PC) i pułapki marketingowe.
 * Fakty ze źródeł otwartych w sesji budowy 25.12.2026. Bez wymyślonych
 * ASIN i cen: linki afiliacyjne do wyszukiwania Amazon po nazwie
 * produktu (centralny helper affiliate); pokrycie rocznika potwierdź u producenta.
 */

export const SKANER_GRAPHICS: Record<string, GuideGraphic> = {
  "zslacza": {
    "id": "zslacza",
    "src": "/skaner-illustrations/zlacza-aldl-obd2.svg",
    "alt": "Ilustracja techniczna złącza ALDL 12-pin, złącza 16-pin z 1995 roku i złącza OBD-II 16-pin z zaznaczonym pinem 2",
    "plate": "ZŁĄCZA",
    "view": "ALDL · 1995 · OBD-II",
    "caption": "Kształt złącza nie mówi wszystkiego: 1995 ma 16-pinowe gniazdo jak OBD-II, ale dane ALDL na pinie 9. Rocznik i protokół decydują o sprzęcie.",
    "legend": [
      "ALDL 12-pin (do 1994)",
      "16-pin ALDL (1995, pin 9)",
      "OBD-II J1962 (1996+)",
      "J1850 VPW na pinie 2"
    ]
  },
  "poziomy": {
    "id": "poziomy",
    "src": "/skaner-illustrations/poziomy-skanera.svg",
    "alt": "Ilustracja techniczna czterech poziomów skanera: czytnik kodów, dane na żywo, moduły GM i funkcje dwukierunkowe",
    "plate": "POZIOMY",
    "view": "Kody → funkcje specjalne",
    "caption": "Czytnik kodów silnika to najniższy poziom. ABS, SRS, skrzynia i funkcje dwukierunkowe wymagają pokrycia GM dla konkretnego rocznika.",
    "legend": [
      "Kody generic P0xxx",
      "Dane na żywo i freeze frame",
      "ABS / SRS / skrzynia (enhanced)",
      "Funkcje dwukierunkowe"
    ]
  },
  "dongle": {
    "id": "dongle",
    "src": "/skaner-illustrations/dongle-telefon.svg",
    "alt": "Ilustracja techniczna dongle Bluetooth w złączu OBD-II połączonego z telefonem pokazującym wykresy danych na żywo",
    "plate": "DONGLE + TELEFON",
    "view": "Adapter i aplikacja",
    "caption": "Dongle to tylko interfejs: możliwości wyznacza aplikacja i jej pokrycie GM dla rocznika 1996–2000, nie napis na pudełku.",
    "legend": [
      "Dongle Bluetooth / Wi-Fi",
      "Aplikacja z danymi na żywo",
      "Pokrycie GM enhanced",
      "Aktualizacje i subskrypcja"
    ]
  },
  "warsztat": {
    "id": "warsztat",
    "src": "/skaner-illustrations/skaner-warsztatowy.svg",
    "alt": "Ilustracja techniczna skanera warsztatowego z ekranem, kablami adapterów ALDL i OBD-II oraz modułem CANDI oznaczonym jako zbędny dla GMT400",
    "plate": "WARSZTATOWY",
    "view": "Tech 2 i uniwersalne",
    "caption": "Skaner warsztatowy ma sens, gdy potrzebujesz funkcji specjalnych. Dla GMT400 CANDI nie jest potrzebny — to moduł do późniejszych GM z CAN.",
    "legend": [
      "Skaner z ekranem",
      "Adapter ALDL 12-pin",
      "Adapter OBD-II 16-pin",
      "CANDI: nie dla GMT400"
    ]
  }
};

export const SKANER_PARTS: GuidePart[] = [
  {
    "id": "obdlink-mx",
    "name": "Dongle Bluetooth z enhanced GM (przykład klasy)",
    "number": "OBDLink MX+",
    "fitment": "1996+ OBD-II; enhanced GM zależy od rocznika/modelu i aplikacji — SW-CAN nie dotyczy GMT400, liczy się J1850 VPW i pokrycie 1996–2000",
    "note": "Przykład klasy sprzętu, nie gwarancja pokrycia Twojego rocznika. Sprawdź listę pokrycia producenta przed zakupem.",
    "search": "OBDLink MX+ Bluetooth OBD2 scanner"
  },
  {
    "id": "bluedriver",
    "name": "Dongle z ABS/SRS/skrzynią (przykład klasy)",
    "number": "BlueDriver Pro",
    "fitment": "1996+ auta północnoamerykańskie; enhanced ABS/SRS/skrzynia według producenta, zakres zależy od modelu i rocznika",
    "note": "Potwierdź pokrycie dla swojego GMT400 w wyszukiwarce producenta.",
    "search": "BlueDriver Pro OBD2 scanner ABS SRS"
  },
  {
    "id": "innova",
    "name": "Skaner ręczny z ABS/SRS (przykład klasy)",
    "number": "Innova OBD2 ABS SRS scanner",
    "fitment": "1996+ OBD-II; wybieraj model z deklarowanym ABS/SRS dla GM i danymi na żywo, nie sam czytnik kodów",
    "note": "Modele różnią się pokryciem — czytaj listę funkcji dla GM, nie nagłówek aukcji.",
    "search": "Innova OBD2 scanner ABS SRS live data"
  },
  {
    "id": "aldl-kabel",
    "name": "Kabel ALDL USB do PC",
    "number": "kabel ALDL 12-pin USB",
    "fitment": "1988–1994 ALDL 12-pin; 1995 wymaga wersji 16-pin z danymi na pinie 9 — potwierdź przed zakupem",
    "note": "Do oprogramowania PC typu TunerPro; sam kabel bez definicji dla Twojego ECM nic nie pokaże.",
    "search": "GM ALDL 12 pin USB cable TunerPro"
  },
  {
    "id": "tech2",
    "name": "Skaner fabryczny GM (używany / klon)",
    "number": "GM Tech 2 scanner",
    "fitment": "ALDL z adapterem 12-pin i OBD-II/Class 2 bez CANDI dla GMT400; karta oprogramowania North American",
    "note": "Oryginał, klon i stan karty to trzy różne ryzyka — kupuj ze zwrotem i testuj na aucie.",
    "search": "GM Tech 2 scanner North American card"
  },
  {
    "id": "vxdiag",
    "name": "Interfejs PC do Tech2Win (przykład klasy)",
    "number": "VXDIAG VCX Nano GM",
    "fitment": "PC + Tech2Win dla starszych GM; zgodność oprogramowania i licencji potwierdź u sprzedawcy",
    "note": "Rozwiązanie dla zaawansowanych; nielegalne kopie oprogramowania to ryzyko prawne i bezpieczeństwa.",
    "search": "VXDIAG VCX Nano GM Tech2Win"
  },
  {
    "id": "hptuners",
    "name": "Interfejs tuningowy z funkcjami specjalnymi",
    "number": "HP Tuners MPVI",
    "fitment": "kalibracja PCM i funkcje specjalne zależnie od sterownika; Black Box GMT400 ma ograniczone wsparcie względem 0411",
    "note": "Do tuningu, nie jako pierwszy skaner diagnostyczny.",
    "search": "HP Tuners MPVI interface"
  }
];

export const SKANER_TOOLS: GuideTool[] = [
  {
    "name": "Multimetr cyfrowy",
    "search": "digital multimeter automotive",
    "note": "Zasilanie i masa złącza diagnostycznego, spadki napięcia."
  },
  {
    "name": "Próbnik napięcia 12 V",
    "search": "12V test light automotive",
    "note": "Szybki test zasilania pinów i bezpieczników."
  },
  {
    "name": "Prostownik / zasilacz podtrzymujący",
    "search": "battery maintainer charger automotive",
    "note": "Stabilne napięcie podczas funkcji specjalnych i relearn."
  },
  {
    "name": "Adapter ALDL 12-pin do 16-pin",
    "search": "GM ALDL 12 pin adapter cable",
    "note": "Tylko właściwy adapter dla rocznika; sama przejścióżka kształtu nie zmienia protokołu."
  }
];

export const SKANER_VALUES: GuideValue[] = [
  {
    "label": "1988–1994",
    "value": "ALDL 12-pin, kody błyskowe po zwarciu właściwych terminali (typowo A–B) przy zapłonie RUN bez rozruchu; kod 12 jako znacznik początku/końca listy",
    "source": "Materiały o GM ALDL otwarte w sesji 25.12.2026: 12-pin ALDL do 1994, 16-pin J1962 z danymi ALDL na pinie 9 w 1995 (potocznie OBD 1.5), kody błyskowe A–B tylko dla właściwych roczników — potwierdź w dokumentacji swojego auta"
  },
  {
    "label": "1995 (przejściowy)",
    "value": "gniazdo 16-pin J1962 jak OBD-II, ale dane ALDL 8192 baud na pinie 9 (potocznie OBD 1.5); zwykły skaner OBD-II może nie nawiązać komunikacji",
    "source": "Materiały o GM ALDL otwarte w sesji 25.12.2026: 12-pin ALDL do 1994, 16-pin J1962 z danymi ALDL na pinie 9 w 1995 (potocznie OBD 1.5), kody błyskowe A–B tylko dla właściwych roczników — potwierdź w dokumentacji swojego auta"
  },
  {
    "label": "1996–2000",
    "value": "OBD-II, protokół SAE J1850 VPW / GM Class 2: jeden przewód, pin 2, 10,4 kbit/s. Nie CAN i nie SW-CAN",
    "source": "Materiały o SAE J1850 VPW / GM Class 2 otwarte w sesji 25.12.2026: GM 1996–2007, jeden przewód, pin 2, 10,4 kbit/s; CAN obowiązkowy w USA od rocznika 2008"
  },
  {
    "label": "Tech 2 a GMT400",
    "value": "1992–1995 ALDL z adapterem 12-pin, 1996–2004 OBD-II/Class 2 adapterem 16-pin, bez modułu CANDI (CANDI do późniejszych GM z CAN)",
    "source": "Przewodnik wyboru GM Tech 2 otwarty w sesji 25.12.2026: ALDL 1992–1995 z adapterem 12-pin, OBD-II/Class 2 1996–2004 bez CANDI, dostęp do ABS/SRS/nadwozia/skrzyni"
  },
  {
    "label": "Cam retard offset (Vortec)",
    "value": "0° ±2° przy co najmniej 1000 obr./min, odczyt skanerem z danymi GM; lampa stroboskopowa nie ustawia fazowania czujników wału i wałka",
    "source": "Instrukcja montażu rozdzielacza Vortec (JEGS 40007) otwarta w sesji 25.12.2026: cam retard offset 0° ±2° przy min. 1000 obr./min, skaner dwukierunkowy, lampa stroboskopowa nie ustawia fazowania; P1345 przy rozjeździe"
  },
  {
    "label": "CASE relearn",
    "value": "Crankshaft Position Variation Learn po wymianie PCM, czujnika położenia wału, koła reluctora lub silnika; brak nauki może ustawić P0315",
    "source": "Materiały o GM CASE / Crankshaft Position Variation Learn otwarte w sesji 25.12.2026: po wymianie PCM/czujnika wału/koła reluctora, funkcja w Tech 2/Tech2Win, HP Tuners i skanerach dwukierunkowych; P0315 gdy nie nauczone"
  },
  {
    "label": "Enhanced GM w donglach",
    "value": "ABS/SRS/skrzynia/nadwozie zależą od rocznika, modelu i aplikacji; hasło SW-CAN dotyczy późniejszych GM i nie dowodzi pokrycia GMT400",
    "source": "Dokumentacja pokrycia OBDLink Enhanced Diagnostics i omówienia MX+ otwarte w sesji 25.12.2026: enhanced GM zależy od rocznika/modelu, SW-CAN dotyczy późniejszych GM, nie GMT400 — sprawdź pokrycie dla swojego rocznika"
  }
];

export const SKANER_START = 'E0';

export const SKANER_NODES: Record<string, GuideNode> = {
  "E0": {
    "id": "E0",
    "kind": "start",
    "title": "Skaner diagnostyczny do GMT400 — co kupić?",
    "short": "Rocznik i złącze najpierw: ALDL do 1995, OBD-II J1850 VPW od 1996. Potem poziom funkcji.",
    "graphic": "zslacza",
    "sections": [
      {
        "heading": "Zasada: protokół i pokrycie rocznika, nie marketing",
        "body": [
          "Dobry skaner do GMT400 to taki, który mówi protokołem Twojego rocznika i ma pokrycie modułów, których potrzebujesz. Reszta to forma: telefon, ekran czy laptop."
        ],
        "bullets": [
          "GMT400 obejmuje trzy światy diagnostyki: ALDL 12-pin (do 1994), przejściowy 1995 z gniazdem 16-pin i danymi ALDL oraz OBD-II od 1996 na protokole J1850 VPW / Class 2.",
          "Najczęstszy błąd zakupowy: dongle „z ABS i skrzynią” kupiony pod hasło SW-CAN, które GMT400 w ogóle nie dotyczy, albo czytnik kodów, gdy potrzebna jest funkcja dwukierunkowa.",
          "Ten przewodnik prowadzi od rocznika i zadania do konkretnej klasy sprzętu. Ceny i ASIN celowo pomijamy — linki prowadzą do wyszukiwania Amazon przez centralny helper affiliate (tag tylko dla rynku, dla którego go ustawiono), a pokrycie potwierdź u producenta dla swojego rocznika."
        ]
      }
    ],
    "answers": [
      {
        "label": "Jaki mam rocznik i złącze?",
        "next": "A1"
      },
      {
        "label": "Co chcę robić skanerem?",
        "next": "A2"
      },
      {
        "label": "Dongle, ręczny czy warsztatowy?",
        "next": "A3"
      },
      {
        "label": "Pułapki marketingowe",
        "next": "A4"
      }
    ],
    "sources": [
      "Materiały o GM ALDL otwarte w sesji 25.12.2026: 12-pin ALDL do 1994, 16-pin J1962 z danymi ALDL na pinie 9 w 1995 (potocznie OBD 1.5), kody błyskowe A–B tylko dla właściwych roczników — potwierdź w dokumentacji swojego auta",
      "Materiały o SAE J1850 VPW / GM Class 2 otwarte w sesji 25.12.2026: GM 1996–2007, jeden przewód, pin 2, 10,4 kbit/s; CAN obowiązkowy w USA od rocznika 2008",
      "Przewodniki tematyczne gmt400.pl (kody OBD, hamulce/ABS, skrzynia, PCM 0411, tuning) — szczegóły usterek tam, tutaj wybór sprzętu"
    ],
    "links": [
      {
        "href": "/kody-obd",
        "label": "Kody błędów OBD"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      },
      {
        "href": "/poradniki/zakup-w-polsce",
        "label": "Przewodnik: zakup GMT400 w Polsce"
      }
    ]
  },
  "A1": {
    "id": "A1",
    "kind": "question",
    "title": "Rocznik i złącze — trzy światy GMT400",
    "short": "Do 1994 ALDL 12-pin, 1995 przejściowy, 1996+ OBD-II J1850 VPW.",
    "graphic": "zslacza",
    "sections": [
      {
        "heading": "Sprawdź rocznik modelowy i gniazdo",
        "bullets": [
          "1988–1994: ALDL 12-pin pod deską, kody błyskowe i dane przez kabel ALDL/Tech 2 z adapterem.",
          "1995: gniazdo 16-pin jak OBD-II, ale dane ALDL na pinie 9; zwykły skaner OBD-II może milczeć.",
          "1996–2000: OBD-II J1850 VPW / Class 2 na pinie 2; dongle i skanery uniwersalne mają sens, o ile obsługują ten protokół.",
          "Diesel 6.5 i ciężkie wersje: zakres danych zależy od sterownika i rocznika — potwierdź pokrycie osobno."
        ]
      }
    ],
    "answers": [
      {
        "label": "1988–1994: ALDL 12-pin",
        "next": "B1"
      },
      {
        "label": "1995: przejściowy 16-pin",
        "next": "B2"
      },
      {
        "label": "1996–2000: OBD-II",
        "next": "B3"
      },
      {
        "label": "Diesel 6.5 / ciężkie wersje",
        "next": "B4"
      }
    ],
    "sources": [
      "Materiały o GM ALDL otwarte w sesji 25.12.2026: 12-pin ALDL do 1994, 16-pin J1962 z danymi ALDL na pinie 9 w 1995 (potocznie OBD 1.5), kody błyskowe A–B tylko dla właściwych roczników — potwierdź w dokumentacji swojego auta",
      "Materiały o SAE J1850 VPW / GM Class 2 otwarte w sesji 25.12.2026: GM 1996–2007, jeden przewód, pin 2, 10,4 kbit/s; CAN obowiązkowy w USA od rocznika 2008"
    ],
    "links": [
      {
        "href": "/vin",
        "label": "Dekoder VIN"
      },
      {
        "href": "/kody-obd",
        "label": "Kody błędów OBD"
      }
    ]
  },
  "A2": {
    "id": "A2",
    "kind": "question",
    "title": "Co chcesz robić skanerem?",
    "short": "Kody silnika, dane na żywo, ABS/SRS/skrzynia czy funkcje dwukierunkowe.",
    "graphic": "poziomy",
    "sections": [
      {
        "heading": "Poziom zadania wyznacza klasę sprzętu",
        "bullets": [
          "Tylko kody silnika: wystarczy czytnik generic OBD-II (1996+) albo kody błyskowe ALDL (do 1994).",
          "Diagnostyka przyczyn: dane na żywo, freeze frame, korekty paliwa, wypadanie zapłonu, Mode $06.",
          "Kontrolki ABS/SRS i skrzynia: potrzebne enhanced GM dla rocznika 1996–2000, nie sam generic.",
          "Cam retard, CASE relearn, odpowietrzanie ABS: funkcje dwukierunkowe w skanerze warsztatowym, Tech 2/Tech2Win albo interfejsie tuningowym."
        ]
      }
    ],
    "answers": [
      {
        "label": "Tylko kody silnika",
        "next": "C1"
      },
      {
        "label": "Dane na żywo i przyczyny usterek",
        "next": "C2"
      },
      {
        "label": "ABS, SRS, skrzynia, nadwozie",
        "next": "C3"
      },
      {
        "label": "Funkcje dwukierunkowe i relearn",
        "next": "C4"
      },
      {
        "label": "Kody P0 a P1 GM",
        "next": "H1"
      },
      {
        "label": "Freeze frame i readiness",
        "next": "H2"
      }
    ],
    "sources": [
      "Przewodniki tematyczne gmt400.pl (kody OBD, hamulce/ABS, skrzynia, PCM 0411, tuning) — szczegóły usterek tam, tutaj wybór sprzętu",
      "Dokumentacja pokrycia OBDLink Enhanced Diagnostics i omówienia MX+ otwarte w sesji 25.12.2026: enhanced GM zależy od rocznika/modelu, SW-CAN dotyczy późniejszych GM, nie GMT400 — sprawdź pokrycie dla swojego rocznika"
    ],
    "links": [
      {
        "href": "/kody-obd",
        "label": "Kody błędów OBD"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      }
    ]
  },
  "A3": {
    "id": "A3",
    "kind": "question",
    "title": "Forma sprzętu: dongle, ręczny, warsztatowy, PC",
    "short": "Telefon jest wygodny, ekran niezależny, PC najmocniejszy dla ALDL i Tech2Win.",
    "graphic": "dongle",
    "sections": [
      {
        "heading": "Wybierz formę pod zadanie",
        "bullets": [
          "Dongle Bluetooth + aplikacja: najwygodniejszy na co dzień i na oględziny, możliwości wyznacza aplikacja.",
          "Skaner ręczny: działa bez telefonu, dobry w warsztacie i przy aucie; pokrycie GM czytaj w specyfikacji modelu.",
          "Warsztatowy uniwersalny: funkcje specjalne i wiele marek, ale aktualizacje bywają płatne.",
          "PC: kabel ALDL i TunerPro dla TBI, Tech2Win dla funkcji fabrycznych, HP Tuners do kalibracji."
        ]
      }
    ],
    "answers": [
      {
        "label": "Dongle + telefon",
        "next": "D1"
      },
      {
        "label": "Skaner ręczny uniwersalny",
        "next": "D2"
      },
      {
        "label": "Warsztatowy Autel/Launch/Foxwell klasy",
        "next": "D3"
      },
      {
        "label": "Tech 2 / Tech2Win",
        "next": "D4"
      },
      {
        "label": "PC: ALDL i TunerPro",
        "next": "E1"
      },
      {
        "label": "Nie kupuj — pożycz albo warsztat",
        "next": "F4"
      }
    ],
    "sources": [
      "Dokumentacja pokrycia OBDLink Enhanced Diagnostics i omówienia MX+ otwarte w sesji 25.12.2026: enhanced GM zależy od rocznika/modelu, SW-CAN dotyczy późniejszych GM, nie GMT400 — sprawdź pokrycie dla swojego rocznika",
      "Przewodnik wyboru GM Tech 2 otwarty w sesji 25.12.2026: ALDL 1992–1995 z adapterem 12-pin, OBD-II/Class 2 1996–2004 bez CANDI, dostęp do ABS/SRS/nadwozia/skrzyni"
    ],
    "links": [
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Przewodnik: gdzie kupić części"
      }
    ]
  },
  "A4": {
    "id": "A4",
    "kind": "question",
    "title": "Pułapki marketingowe przy zakupie skanera",
    "short": "SW-CAN, „pełna diagnostyka” i klony ELM327: czytaj pokrycie rocznika.",
    "graphic": "poziomy",
    "sections": [
      {
        "heading": "Hasła, które nie dowodzą pokrycia GMT400",
        "bullets": [
          "SW-CAN / GM LAN: późniejsze GM, nie GMT400. Dla 1996–2000 liczy się J1850 VPW i enhanced dla tego rocznika.",
          "„ABS/SRS/skrzynia” bez listy roczników: zakres bywa ograniczony do nowszych aut.",
          "Klony ELM327: niestabilna komunikacja na J1850 VPW, brak enhanced, aplikacje płatne w środku.",
          "Aktualizacje i subskrypcje: sprawdź, co działa po roku bez dopłaty i czy język polski obejmuje opisy kodów GM."
        ]
      }
    ],
    "answers": [
      {
        "label": "Klony ELM327",
        "next": "E3"
      },
      {
        "label": "Aktualizacje, subskrypcja, język",
        "next": "H3"
      },
      {
        "label": "Kasowanie kodów — bezpieczeństwo",
        "next": "H4"
      },
      {
        "label": "Checklista przed zakupem",
        "next": "G1"
      }
    ],
    "sources": [
      "Dokumentacja pokrycia OBDLink Enhanced Diagnostics i omówienia MX+ otwarte w sesji 25.12.2026: enhanced GM zależy od rocznika/modelu, SW-CAN dotyczy późniejszych GM, nie GMT400 — sprawdź pokrycie dla swojego rocznika",
      "Materiały o SAE J1850 VPW / GM Class 2 otwarte w sesji 25.12.2026: GM 1996–2007, jeden przewód, pin 2, 10,4 kbit/s; CAN obowiązkowy w USA od rocznika 2008"
    ],
    "links": [
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Przewodnik: gdzie kupić części"
      }
    ]
  },
  "B1": {
    "id": "B1",
    "kind": "check",
    "title": "1988–1994: ALDL 12-pin",
    "short": "Kody błyskowe A–B, kabel ALDL do PC albo Tech 2 z adapterem 12-pin.",
    "graphic": "zslacza",
    "sections": [
      {
        "heading": "Co działa w ALDL",
        "bullets": [
          "Kody silnika odczytasz błyskami kontrolki po zwarciu właściwych terminali ALDL przy zapłonie RUN; kod 12 oddziela listę.",
          "Dane na żywo: kabel ALDL USB + oprogramowanie PC z definicją dla Twojego ECM (np. TunerPro) albo Tech 2 z adapterem.",
          "Zwykły dongle OBD-II nie zadziała — inny protokół i inne gniazdo.",
          "ABS w starszych rocznikach ma osobne procedury zależne od układu; potwierdź w dokumentacji auta."
        ]
      }
    ],
    "answers": [
      {
        "label": "Kabel ALDL i PC",
        "next": "E1"
      },
      {
        "label": "Tech 2 z adapterem",
        "next": "D4"
      },
      {
        "label": "Plan zestawu 1988–1995",
        "next": "F2"
      }
    ],
    "sources": [
      "Materiały o GM ALDL otwarte w sesji 25.12.2026: 12-pin ALDL do 1994, 16-pin J1962 z danymi ALDL na pinie 9 w 1995 (potocznie OBD 1.5), kody błyskowe A–B tylko dla właściwych roczników — potwierdź w dokumentacji swojego auta",
      "Przewodnik wyboru GM Tech 2 otwarty w sesji 25.12.2026: ALDL 1992–1995 z adapterem 12-pin, OBD-II/Class 2 1996–2004 bez CANDI, dostęp do ABS/SRS/nadwozia/skrzyni"
    ],
    "links": [
      {
        "href": "/kody-obd",
        "label": "Kody błędów OBD"
      }
    ],
    "partIds": [
      "aldl-kabel",
      "tech2"
    ]
  },
  "B2": {
    "id": "B2",
    "kind": "check",
    "title": "1995: przejściowy 16-pin ALDL",
    "short": "Gniazdo jak OBD-II, dane ALDL na pinie 9. Nie kupuj w ciemno dongla OBD-II.",
    "graphic": "zslacza",
    "sections": [
      {
        "heading": "Najbardziej podstępny rocznik",
        "bullets": [
          "Fizycznie gniazdo J1962 16-pin, elektrycznie dane ALDL 8192 baud na pinie 9 według materiałów z sesji.",
          "Skaner musi deklarować obsługę GM 1995 ALDL; samo „OBD2 1996+” nie wystarczy.",
          "Kabel ALDL w wersji 16-pin albo Tech 2 z właściwym adapterem to bezpieczniejsze ścieżki.",
          "NIEPEWNOŚĆ: wyposażenie przejściowe bywa zależne od wersji i daty produkcji — potwierdź po VIN i gnieździe w aucie."
        ]
      }
    ],
    "answers": [
      {
        "label": "Kabel ALDL 16-pin i PC",
        "next": "E1"
      },
      {
        "label": "Tech 2 / Tech2Win",
        "next": "D4"
      },
      {
        "label": "Plan zestawu 1988–1995",
        "next": "F2"
      }
    ],
    "sources": [
      "Materiały o GM ALDL otwarte w sesji 25.12.2026: 12-pin ALDL do 1994, 16-pin J1962 z danymi ALDL na pinie 9 w 1995 (potocznie OBD 1.5), kody błyskowe A–B tylko dla właściwych roczników — potwierdź w dokumentacji swojego auta",
      "Przewodnik wyboru GM Tech 2 otwarty w sesji 25.12.2026: ALDL 1992–1995 z adapterem 12-pin, OBD-II/Class 2 1996–2004 bez CANDI, dostęp do ABS/SRS/nadwozia/skrzyni"
    ],
    "links": [
      {
        "href": "/vin",
        "label": "Dekoder VIN"
      },
      {
        "href": "/kody-obd",
        "label": "Kody błędów OBD"
      }
    ],
    "partIds": [
      "aldl-kabel",
      "tech2"
    ]
  },
  "B3": {
    "id": "B3",
    "kind": "check",
    "title": "1996–2000: OBD-II J1850 VPW / Class 2",
    "short": "Dongle i skanery uniwersalne mają sens, o ile obsługują VPW i enhanced GM rocznika.",
    "graphic": "zslacza",
    "sections": [
      {
        "heading": "Protokół, który musi być w specyfikacji",
        "bullets": [
          "SAE J1850 VPW, GM Class 2: jeden przewód, pin 2, 10,4 kbit/s. Sprzęt tylko CAN nie połączy się z GMT400.",
          "Generic OBD-II: kody silnika, dane podstawowe, freeze frame, readiness.",
          "Enhanced GM: ABS, SRS, skrzynia, nadwozie i parametry producenta zależnie od aplikacji/skanera i rocznika.",
          "Funkcje dwukierunkowe: osobna klasa sprzętu, nie każdy „pełny” dongle je ma."
        ]
      }
    ],
    "answers": [
      {
        "label": "Dongle + aplikacja",
        "next": "D1"
      },
      {
        "label": "ABS/SRS/skrzynia enhanced",
        "next": "C3"
      },
      {
        "label": "Funkcje dwukierunkowe",
        "next": "C4"
      }
    ],
    "sources": [
      "Materiały o SAE J1850 VPW / GM Class 2 otwarte w sesji 25.12.2026: GM 1996–2007, jeden przewód, pin 2, 10,4 kbit/s; CAN obowiązkowy w USA od rocznika 2008",
      "Dokumentacja pokrycia OBDLink Enhanced Diagnostics i omówienia MX+ otwarte w sesji 25.12.2026: enhanced GM zależy od rocznika/modelu, SW-CAN dotyczy późniejszych GM, nie GMT400 — sprawdź pokrycie dla swojego rocznika"
    ],
    "links": [
      {
        "href": "/kody-obd",
        "label": "Kody błędów OBD"
      },
      {
        "href": "/poradniki/hamulce-abs",
        "label": "Przewodnik: hamulce i ABS"
      },
      {
        "href": "/poradniki/skrzynia-4l60e",
        "label": "Przewodnik: skrzynia 4L60-E"
      }
    ],
    "partIds": [
      "obdlink-mx",
      "bluedriver"
    ]
  },
  "B4": {
    "id": "B4",
    "kind": "check",
    "title": "Diesel 6.5 i ciężkie wersje — potwierdź pokrycie",
    "short": "Zakres danych zależy od sterownika, rocznika i pompy DB2/DS4.",
    "graphic": "poziomy",
    "sections": [
      {
        "heading": "Nie zakładaj pokrycia z benzyny",
        "bullets": [
          "DS4 z elektroniką daje więcej danych niż mechaniczne DB2; zakres kodów i parametrów zależy od rocznika.",
          "Skanery uniwersalne często deklarują „diesel” ogólnie, bez pokrycia 6.5 GMT400.",
          "Przed zakupem potwierdź u producenta: rocznik, silnik 6.5, moduły ABS/skrzyni, jeśli ich potrzebujesz."
        ]
      }
    ],
    "answers": [
      {
        "label": "Checklista przed zakupem",
        "next": "G1"
      },
      {
        "label": "Tech 2 / Tech2Win",
        "next": "D4"
      }
    ],
    "sources": [
      "Przewodnik wyboru GM Tech 2 otwarty w sesji 25.12.2026: ALDL 1992–1995 z adapterem 12-pin, OBD-II/Class 2 1996–2004 bez CANDI, dostęp do ABS/SRS/nadwozia/skrzyni",
      "Przewodniki tematyczne gmt400.pl (kody OBD, hamulce/ABS, skrzynia, PCM 0411, tuning) — szczegóły usterek tam, tutaj wybór sprzętu"
    ],
    "links": [
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      }
    ],
    "partIds": [
      "tech2"
    ]
  },
  "C1": {
    "id": "C1",
    "kind": "check",
    "title": "Tylko kody silnika — najniższy poziom",
    "short": "Generic OBD-II 1996+ albo kody błyskowe ALDL; tanio, ale bez przyczyn.",
    "graphic": "poziomy",
    "sections": [
      {
        "heading": "Kiedy wystarczy",
        "bullets": [
          "Kontrolka silnika i kod P0xxx: czytnik generic pokaże kod i pozwoli go skasować.",
          "Nie pokaże ABS/SRS/skrzyni ani parametrów GM; przyczyna usterki nadal wymaga danych na żywo.",
          "Na oględziny auta to za mało: readiness i dane na żywo mówią, czy kody kasowano przed sprzedażą."
        ]
      }
    ],
    "answers": [
      {
        "label": "Dane na żywo",
        "next": "C2"
      },
      {
        "label": "Plan najtańszego sensownego zestawu",
        "next": "F1"
      }
    ],
    "sources": [
      "Przewodniki tematyczne gmt400.pl (kody OBD, hamulce/ABS, skrzynia, PCM 0411, tuning) — szczegóły usterek tam, tutaj wybór sprzętu"
    ],
    "links": [
      {
        "href": "/kody-obd",
        "label": "Kody błędów OBD"
      }
    ],
    "partIds": [
      "innova"
    ]
  },
  "C2": {
    "id": "C2",
    "kind": "check",
    "title": "Dane na żywo, freeze frame, Mode $06",
    "short": "Korekty paliwa, wypadanie zapłonu i warunki ustawienia kodu zamiast zgadywania.",
    "graphic": "poziomy",
    "sections": [
      {
        "heading": "Diagnostyka przyczyn",
        "bullets": [
          "Freeze frame: obroty, temperatura i obciążenie w chwili ustawienia kodu.",
          "Korekty paliwa krótko- i długoterminowe, sondy lambda, MAP/MAF, temperatura płynu — podstawa diagnozy Vortec.",
          "Liczniki wypadania zapłonu i Mode $06 pomagają znaleźć cylinder i monitor na granicy błędu.",
          "Wykresy i zapis logu w aplikacji są warte więcej niż sam odczyt kodu."
        ]
      }
    ],
    "answers": [
      {
        "label": "Dongle + aplikacja",
        "next": "D1"
      },
      {
        "label": "Kody P0 a P1",
        "next": "H1"
      },
      {
        "label": "Freeze frame i readiness",
        "next": "H2"
      }
    ],
    "sources": [
      "Przewodniki tematyczne gmt400.pl (kody OBD, hamulce/ABS, skrzynia, PCM 0411, tuning) — szczegóły usterek tam, tutaj wybór sprzętu"
    ],
    "links": [
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      },
      {
        "href": "/poradniki/paliwo-csfi",
        "label": "Przewodnik: paliwo CSFI"
      },
      {
        "href": "/poradniki/zaplon",
        "label": "Przewodnik: zapłon"
      }
    ],
    "partIds": [
      "obdlink-mx"
    ]
  },
  "C3": {
    "id": "C3",
    "kind": "check",
    "title": "ABS, SRS, skrzynia, nadwozie — enhanced GM",
    "short": "Wymaga pokrycia GM dla rocznika 1996–2000, nie samego generic OBD-II.",
    "graphic": "poziomy",
    "sections": [
      {
        "heading": "Jak zweryfikować przed zakupem",
        "bullets": [
          "Producent ma pokazać listę pokrycia: Chevrolet/GMC, rocznik, moduł ABS/SRS/skrzyni.",
          "Hasło SW-CAN nie dotyczy GMT400; pytaj o J1850 VPW i enhanced dla 1996–2000.",
          "BlueDriver/OBDLink klasy dongli i skanery ręczne z ABS/SRS to przykłady klas — zakres zależy od modelu i rocznika.",
          "Kontrolka ABS po wymianie piasty/czujnika: kod modułu powie, które koło, zamiast wymiany w ciemno."
        ]
      }
    ],
    "answers": [
      {
        "label": "Dongle enhanced",
        "next": "D1"
      },
      {
        "label": "Skaner ręczny ABS/SRS",
        "next": "D2"
      },
      {
        "label": "Checklista pokrycia",
        "next": "G1"
      }
    ],
    "sources": [
      "Dokumentacja pokrycia OBDLink Enhanced Diagnostics i omówienia MX+ otwarte w sesji 25.12.2026: enhanced GM zależy od rocznika/modelu, SW-CAN dotyczy późniejszych GM, nie GMT400 — sprawdź pokrycie dla swojego rocznika",
      "Materiały o SAE J1850 VPW / GM Class 2 otwarte w sesji 25.12.2026: GM 1996–2007, jeden przewód, pin 2, 10,4 kbit/s; CAN obowiązkowy w USA od rocznika 2008"
    ],
    "links": [
      {
        "href": "/poradniki/hamulce-abs",
        "label": "Przewodnik: hamulce i ABS"
      },
      {
        "href": "/poradniki/skrzynia-4l60e",
        "label": "Przewodnik: skrzynia 4L60-E"
      }
    ],
    "partIds": [
      "bluedriver",
      "obdlink-mx",
      "innova"
    ]
  },
  "C4": {
    "id": "C4",
    "kind": "check",
    "title": "Funkcje dwukierunkowe i relearn",
    "short": "Cam retard, CASE relearn, odpowietrzanie ABS, testy wykonawcze: klasa warsztatowa.",
    "graphic": "warsztat",
    "sections": [
      {
        "heading": "Zadania, które wymagają więcej niż odczytu",
        "bullets": [
          "Cam retard offset Vortec: odczyt 0° ±2° przy min. 1000 obr./min; ustawianie rozdzielacza bez skanera to zgadywanie.",
          "CASE / Crankshaft Position Variation Learn po wymianie PCM, czujnika wału lub silnika; brak nauki może dać P0315.",
          "Odpowietrzanie modulatora ABS i testy wykonawcze zależą od układu i rocznika — potwierdź funkcję dla swojego auta.",
          "Sprzęt: Tech 2/Tech2Win, warsztatowy uniwersalny z funkcjami GM, HP Tuners w zakresie kalibracji."
        ]
      }
    ],
    "answers": [
      {
        "label": "Tech 2 / Tech2Win",
        "next": "D4"
      },
      {
        "label": "Warsztatowy uniwersalny",
        "next": "D3"
      },
      {
        "label": "HP Tuners a diagnostyka",
        "next": "E2"
      },
      {
        "label": "Plan zestawu warsztatowego",
        "next": "F3"
      }
    ],
    "sources": [
      "Instrukcja montażu rozdzielacza Vortec (JEGS 40007) otwarta w sesji 25.12.2026: cam retard offset 0° ±2° przy min. 1000 obr./min, skaner dwukierunkowy, lampa stroboskopowa nie ustawia fazowania; P1345 przy rozjeździe",
      "Materiały o GM CASE / Crankshaft Position Variation Learn otwarte w sesji 25.12.2026: po wymianie PCM/czujnika wału/koła reluctora, funkcja w Tech 2/Tech2Win, HP Tuners i skanerach dwukierunkowych; P0315 gdy nie nauczone",
      "Przewodnik wyboru GM Tech 2 otwarty w sesji 25.12.2026: ALDL 1992–1995 z adapterem 12-pin, OBD-II/Class 2 1996–2004 bez CANDI, dostęp do ABS/SRS/nadwozia/skrzyni"
    ],
    "links": [
      {
        "href": "/poradniki/zaplon",
        "label": "Przewodnik: zapłon"
      },
      {
        "href": "/poradniki/hamulce-abs",
        "label": "Przewodnik: hamulce i ABS"
      },
      {
        "href": "/poradniki/pcm-0411",
        "label": "Przewodnik: swap PCM 0411"
      }
    ],
    "partIds": [
      "tech2",
      "vxdiag",
      "hptuners"
    ],
    "toolNames": [
      "Prostownik / zasilacz podtrzymujący"
    ]
  },
  "D1": {
    "id": "D1",
    "kind": "check",
    "title": "Dongle Bluetooth + aplikacja",
    "short": "Wygodny na co dzień i oględziny; aplikacja i pokrycie rocznika decydują.",
    "graphic": "dongle",
    "sections": [
      {
        "heading": "Jak wybrać dongle",
        "bullets": [
          "Wymagaj: J1850 VPW, dane na żywo z wykresami, freeze frame, readiness, enhanced GM dla 1996–2000, jeśli potrzebujesz ABS/SRS/skrzyni.",
          "Sprawdź system telefonu, język aplikacji, koszt funkcji po okresie próbnym i aktualizacje firmware.",
          "Przykłady klas: OBDLink MX+, BlueDriver Pro — pokrycie potwierdź dla swojego rocznika u producenta.",
          "Dongle zostawiony w gnieździe może pobierać prąd; sprawdzaj pobór na postoju."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan najtańszego sensownego zestawu",
        "next": "F1"
      },
      {
        "label": "Klony ELM327",
        "next": "E3"
      }
    ],
    "sources": [
      "Dokumentacja pokrycia OBDLink Enhanced Diagnostics i omówienia MX+ otwarte w sesji 25.12.2026: enhanced GM zależy od rocznika/modelu, SW-CAN dotyczy późniejszych GM, nie GMT400 — sprawdź pokrycie dla swojego rocznika",
      "Materiały o SAE J1850 VPW / GM Class 2 otwarte w sesji 25.12.2026: GM 1996–2007, jeden przewód, pin 2, 10,4 kbit/s; CAN obowiązkowy w USA od rocznika 2008"
    ],
    "links": [
      {
        "href": "/poradniki/zakup-w-polsce",
        "label": "Przewodnik: zakup GMT400 w Polsce"
      },
      {
        "href": "/kody-obd",
        "label": "Kody błędów OBD"
      }
    ],
    "partIds": [
      "obdlink-mx",
      "bluedriver"
    ],
    "toolNames": [
      "Multimetr cyfrowy"
    ]
  },
  "D2": {
    "id": "D2",
    "kind": "check",
    "title": "Skaner ręczny uniwersalny",
    "short": "Ekran bez telefonu, ABS/SRS w wyższych modelach; czytaj pokrycie GM.",
    "graphic": "warsztat",
    "sections": [
      {
        "heading": "Kiedy ręczny wygrywa z donglem",
        "bullets": [
          "Praca przy aucie bez telefonu, odporność na brud, szybkie podpięcie na oględzinach.",
          "Modele różnią się zasadniczo: od czytnika kodów po ABS/SRS/skrzynię i dane na żywo.",
          "Sprawdź aktualizacje, język opisów kodów GM i czy funkcje specjalne obejmują Twój rocznik."
        ]
      }
    ],
    "answers": [
      {
        "label": "ABS/SRS enhanced",
        "next": "C3"
      },
      {
        "label": "Checklista przed zakupem",
        "next": "G1"
      }
    ],
    "sources": [
      "Dokumentacja pokrycia OBDLink Enhanced Diagnostics i omówienia MX+ otwarte w sesji 25.12.2026: enhanced GM zależy od rocznika/modelu, SW-CAN dotyczy późniejszych GM, nie GMT400 — sprawdź pokrycie dla swojego rocznika"
    ],
    "links": [
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Przewodnik: gdzie kupić części"
      }
    ],
    "partIds": [
      "innova"
    ]
  },
  "D3": {
    "id": "D3",
    "kind": "check",
    "title": "Skaner warsztatowy uniwersalny",
    "short": "Autel/Launch/Foxwell klasy: funkcje specjalne i wiele marek, aktualizacje płatne.",
    "graphic": "warsztat",
    "sections": [
      {
        "heading": "Dla kogo ma sens",
        "bullets": [
          "Robisz auta innych marek albo potrzebujesz funkcji dwukierunkowych częściej niż raz w roku.",
          "Potwierdź funkcje dla GM 1996–2000: ABS bleed, relearn, testy wykonawcze zależą od modelu skanera.",
          "Policz koszt aktualizacji po okresie w cenie; bez nich pokrycie nowych aut zamiera, GMT400 zwykle działa dalej."
        ]
      }
    ],
    "answers": [
      {
        "label": "Funkcje dwukierunkowe",
        "next": "C4"
      },
      {
        "label": "Plan zestawu warsztatowego",
        "next": "F3"
      },
      {
        "label": "Aktualizacje i subskrypcja",
        "next": "H3"
      }
    ],
    "sources": [
      "Przewodniki tematyczne gmt400.pl (kody OBD, hamulce/ABS, skrzynia, PCM 0411, tuning) — szczegóły usterek tam, tutaj wybór sprzętu",
      "Dokumentacja pokrycia OBDLink Enhanced Diagnostics i omówienia MX+ otwarte w sesji 25.12.2026: enhanced GM zależy od rocznika/modelu, SW-CAN dotyczy późniejszych GM, nie GMT400 — sprawdź pokrycie dla swojego rocznika"
    ],
    "links": [
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Przewodnik: gdzie kupić części"
      }
    ],
    "partIds": [
      "innova"
    ]
  },
  "D4": {
    "id": "D4",
    "kind": "check",
    "title": "Tech 2 / Tech2Win — fabryczna ścieżka GM",
    "short": "Najpełniejsze pokrycie GMT400; oryginał, klon i licencje to osobne ryzyka.",
    "graphic": "warsztat",
    "sections": [
      {
        "heading": "Co daje Tech 2",
        "bullets": [
          "Moduły silnika, skrzyni, ABS, SRS, nadwozia i HVAC, funkcje specjalne i testy wykonawcze dla rocznika.",
          "GMT400: adapter ALDL 12-pin do 1995, 16-pin OBD-II od 1996, bez modułu CANDI.",
          "Karta oprogramowania North American i stan sprzętu decydują; klony bywają niestabilne.",
          "Tech2Win na PC z interfejsem klasy VXDIAG: zgodność i legalność oprogramowania potwierdź przed zakupem."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan zestawu warsztatowego",
        "next": "F3"
      },
      {
        "label": "Funkcje dwukierunkowe",
        "next": "C4"
      }
    ],
    "sources": [
      "Przewodnik wyboru GM Tech 2 otwarty w sesji 25.12.2026: ALDL 1992–1995 z adapterem 12-pin, OBD-II/Class 2 1996–2004 bez CANDI, dostęp do ABS/SRS/nadwozia/skrzyni"
    ],
    "links": [
      {
        "href": "/poradniki/pcm-0411",
        "label": "Przewodnik: swap PCM 0411"
      },
      {
        "href": "/poradniki/hamulce-abs",
        "label": "Przewodnik: hamulce i ABS"
      }
    ],
    "partIds": [
      "tech2",
      "vxdiag"
    ]
  },
  "E1": {
    "id": "E1",
    "kind": "check",
    "title": "PC: kabel ALDL i oprogramowanie",
    "short": "TBI i 1995: kabel ALDL + definicja ECM; dane na żywo i logi.",
    "graphic": "zslacza",
    "sections": [
      {
        "heading": "Ścieżka dla 1988–1995",
        "bullets": [
          "Kabel ALDL USB w wersji 12-pin (do 1994) albo 16-pin (1995, pin 9) i oprogramowanie z definicją dla Twojego ECM.",
          "Dane na żywo i logi do diagnozy TBI; strojenie chipów to osobny temat i ryzyko.",
          "Sam kabel bez właściwej definicji pokaże śmieci — sprawdź obsługę kodu ECM przed zakupem."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan zestawu 1988–1995",
        "next": "F2"
      },
      {
        "label": "ALDL 12-pin",
        "next": "B1"
      }
    ],
    "sources": [
      "Materiały o GM ALDL otwarte w sesji 25.12.2026: 12-pin ALDL do 1994, 16-pin J1962 z danymi ALDL na pinie 9 w 1995 (potocznie OBD 1.5), kody błyskowe A–B tylko dla właściwych roczników — potwierdź w dokumentacji swojego auta"
    ],
    "links": [
      {
        "href": "/poradniki/tuning",
        "label": "Przewodnik: tuning"
      },
      {
        "href": "/kody-obd",
        "label": "Kody błędów OBD"
      }
    ],
    "partIds": [
      "aldl-kabel"
    ]
  },
  "E2": {
    "id": "E2",
    "kind": "check",
    "title": "HP Tuners / EFILive: tuning, nie pierwszy skaner",
    "short": "Kalibracja PCM i funkcje specjalne; Black Box GMT400 ma ograniczenia.",
    "graphic": "warsztat",
    "sections": [
      {
        "heading": "Kiedy interfejs tuningowy ma sens",
        "bullets": [
          "Zmieniasz kalibrację, robisz swap PCM 0411 albo potrzebujesz funkcji specjalnych w obsługiwanym sterowniku.",
          "Seryjny Black Box Vortec ma węższe wsparcie niż 0411 — potwierdź obsługę swojego sterownika.",
          "Do samej diagnostyki ABS/SRS dongle enhanced albo skaner ręczny zwykle wystarcza taniej i prościej."
        ]
      }
    ],
    "answers": [
      {
        "label": "Swap PCM 0411",
        "next": "C4"
      },
      {
        "label": "Plan zestawu warsztatowego",
        "next": "F3"
      }
    ],
    "sources": [
      "Materiały o GM CASE / Crankshaft Position Variation Learn otwarte w sesji 25.12.2026: po wymianie PCM/czujnika wału/koła reluctora, funkcja w Tech 2/Tech2Win, HP Tuners i skanerach dwukierunkowych; P0315 gdy nie nauczone",
      "Przewodniki tematyczne gmt400.pl (kody OBD, hamulce/ABS, skrzynia, PCM 0411, tuning) — szczegóły usterek tam, tutaj wybór sprzętu"
    ],
    "links": [
      {
        "href": "/poradniki/pcm-0411",
        "label": "Przewodnik: swap PCM 0411"
      },
      {
        "href": "/poradniki/tuning",
        "label": "Przewodnik: tuning"
      }
    ],
    "partIds": [
      "hptuners"
    ]
  },
  "E3": {
    "id": "E3",
    "kind": "check",
    "title": "Klony ELM327 i tanie dongle",
    "short": "Niestabilne J1850 VPW, brak enhanced, płatne aplikacje: pozorna oszczędność.",
    "graphic": "dongle",
    "sections": [
      {
        "heading": "Objawy złego dongla",
        "bullets": [
          "Zrywanie połączenia, brak komunikacji na VPW mimo „obsługi OBD2” na pudełku.",
          "Aplikacja pokazuje kody, ale dane na żywo i enhanced są za paywallem.",
          "Pobór prądu na postoju i grzanie się obudowy; brak aktualizacji firmware.",
          "Kupuj markowy dongle z listą pokrycia i zwrotem, testuj na swoim aucie od razu."
        ]
      }
    ],
    "answers": [
      {
        "label": "Dongle + aplikacja",
        "next": "D1"
      },
      {
        "label": "Checklista przed zakupem",
        "next": "G1"
      }
    ],
    "sources": [
      "Materiały o SAE J1850 VPW / GM Class 2 otwarte w sesji 25.12.2026: GM 1996–2007, jeden przewód, pin 2, 10,4 kbit/s; CAN obowiązkowy w USA od rocznika 2008",
      "Dokumentacja pokrycia OBDLink Enhanced Diagnostics i omówienia MX+ otwarte w sesji 25.12.2026: enhanced GM zależy od rocznika/modelu, SW-CAN dotyczy późniejszych GM, nie GMT400 — sprawdź pokrycie dla swojego rocznika"
    ],
    "links": [
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Przewodnik: gdzie kupić części"
      }
    ],
    "partIds": [
      "obdlink-mx"
    ],
    "toolNames": [
      "Multimetr cyfrowy"
    ]
  },
  "F1": {
    "id": "F1",
    "kind": "solution",
    "title": "Plan: najtańszy sensowny zestaw 1996–2000",
    "short": "Markowy dongle J1850 VPW z danymi na żywo i enhanced GM rocznika.",
    "graphic": "dongle",
    "sections": [
      {
        "heading": "Zestaw startowy",
        "bullets": [
          "Dongle Bluetooth klasy OBDLink MX+ / BlueDriver z aplikacją: kody, dane na żywo, freeze frame, readiness.",
          "Enhanced ABS/SRS/skrzynia tylko, jeśli producent potwierdza pokrycie Twojego rocznika i modelu.",
          "Multimetr i próbnik 12 V do zasilania, mas i bezpieczników — skaner nie naprawia elektryki.",
          "Test w dniu zakupu: połączenie na VPW, log z jazdy, odczyt modułów, pobór prądu na postoju."
        ]
      }
    ],
    "answers": [
      {
        "label": "Checklista przed zakupem",
        "next": "G1"
      },
      {
        "label": "ABS/SRS enhanced",
        "next": "C3"
      }
    ],
    "sources": [
      "Materiały o SAE J1850 VPW / GM Class 2 otwarte w sesji 25.12.2026: GM 1996–2007, jeden przewód, pin 2, 10,4 kbit/s; CAN obowiązkowy w USA od rocznika 2008",
      "Dokumentacja pokrycia OBDLink Enhanced Diagnostics i omówienia MX+ otwarte w sesji 25.12.2026: enhanced GM zależy od rocznika/modelu, SW-CAN dotyczy późniejszych GM, nie GMT400 — sprawdź pokrycie dla swojego rocznika"
    ],
    "links": [
      {
        "href": "/kody-obd",
        "label": "Kody błędów OBD"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      },
      {
        "href": "/poradniki/zakup-w-polsce",
        "label": "Przewodnik: zakup GMT400 w Polsce"
      }
    ],
    "partIds": [
      "obdlink-mx",
      "bluedriver"
    ],
    "toolNames": [
      "Multimetr cyfrowy",
      "Próbnik napięcia 12 V"
    ]
  },
  "F2": {
    "id": "F2",
    "kind": "solution",
    "title": "Plan: zestaw 1988–1995 (ALDL)",
    "short": "Kody błyskowe za darmo, kabel ALDL do PC albo Tech 2 z adapterem.",
    "graphic": "zslacza",
    "sections": [
      {
        "heading": "Zestaw startowy",
        "bullets": [
          "Zacznij od kodów błyskowych właściwych dla rocznika — koszt zerowy, odpowiedź od razu.",
          "Dane na żywo: kabel ALDL USB (12-pin do 1994, 16-pin dla 1995) + oprogramowanie z definicją ECM.",
          "Pełne moduły i funkcje: Tech 2 z adapterem ALDL albo Tech2Win.",
          "Nie kupuj dongla OBD-II do ALDL — inny protokół, brak komunikacji."
        ]
      }
    ],
    "answers": [
      {
        "label": "Kabel ALDL i PC",
        "next": "E1"
      },
      {
        "label": "Tech 2",
        "next": "D4"
      }
    ],
    "sources": [
      "Materiały o GM ALDL otwarte w sesji 25.12.2026: 12-pin ALDL do 1994, 16-pin J1962 z danymi ALDL na pinie 9 w 1995 (potocznie OBD 1.5), kody błyskowe A–B tylko dla właściwych roczników — potwierdź w dokumentacji swojego auta",
      "Przewodnik wyboru GM Tech 2 otwarty w sesji 25.12.2026: ALDL 1992–1995 z adapterem 12-pin, OBD-II/Class 2 1996–2004 bez CANDI, dostęp do ABS/SRS/nadwozia/skrzyni"
    ],
    "links": [
      {
        "href": "/kody-obd",
        "label": "Kody błędów OBD"
      },
      {
        "href": "/poradniki/tuning",
        "label": "Przewodnik: tuning"
      }
    ],
    "partIds": [
      "aldl-kabel",
      "tech2"
    ],
    "toolNames": [
      "Adapter ALDL 12-pin do 16-pin"
    ]
  },
  "F3": {
    "id": "F3",
    "kind": "solution",
    "title": "Plan: zestaw warsztatowy i funkcje specjalne",
    "short": "Tech 2/Tech2Win albo uniwersalny z funkcjami GM rocznika; zasilanie podtrzymujące.",
    "graphic": "warsztat",
    "sections": [
      {
        "heading": "Zestaw zaawansowany",
        "bullets": [
          "Tech 2/Tech2Win dla najpełniejszego pokrycia GMT400 albo warsztatowy uniwersalny z potwierdzonymi funkcjami GM 1996–2000.",
          "Cam retard, CASE relearn, ABS bleed i testy wykonawcze tylko po potwierdzeniu funkcji dla układu i rocznika.",
          "Prostownik podtrzymujący napięcie podczas relearn i funkcji specjalnych.",
          "Aktualizacje i licencje policz w koszcie posiadania, nie tylko cenę sprzętu."
        ]
      }
    ],
    "answers": [
      {
        "label": "Funkcje dwukierunkowe",
        "next": "C4"
      },
      {
        "label": "Aktualizacje i subskrypcja",
        "next": "H3"
      }
    ],
    "sources": [
      "Przewodnik wyboru GM Tech 2 otwarty w sesji 25.12.2026: ALDL 1992–1995 z adapterem 12-pin, OBD-II/Class 2 1996–2004 bez CANDI, dostęp do ABS/SRS/nadwozia/skrzyni",
      "Instrukcja montażu rozdzielacza Vortec (JEGS 40007) otwarta w sesji 25.12.2026: cam retard offset 0° ±2° przy min. 1000 obr./min, skaner dwukierunkowy, lampa stroboskopowa nie ustawia fazowania; P1345 przy rozjeździe",
      "Materiały o GM CASE / Crankshaft Position Variation Learn otwarte w sesji 25.12.2026: po wymianie PCM/czujnika wału/koła reluctora, funkcja w Tech 2/Tech2Win, HP Tuners i skanerach dwukierunkowych; P0315 gdy nie nauczone"
    ],
    "links": [
      {
        "href": "/poradniki/pcm-0411",
        "label": "Przewodnik: swap PCM 0411"
      },
      {
        "href": "/poradniki/hamulce-abs",
        "label": "Przewodnik: hamulce i ABS"
      },
      {
        "href": "/poradniki/zaplon",
        "label": "Przewodnik: zapłon"
      }
    ],
    "partIds": [
      "tech2",
      "vxdiag",
      "hptuners"
    ],
    "toolNames": [
      "Prostownik / zasilacz podtrzymujący"
    ]
  },
  "F4": {
    "id": "F4",
    "kind": "solution",
    "title": "Plan: nie kupuj — pożycz albo jedź do warsztatu",
    "short": "Jednorazowa funkcja specjalna taniej wyjdzie w warsztacie niż w sprzęcie.",
    "graphic": "poziomy",
    "sections": [
      {
        "heading": "Kiedy nie kupować",
        "bullets": [
          "Potrzebujesz raz CASE relearn, cam retard albo ABS bleed i nie planujesz dalszej diagnostyki.",
          "Auto kupujesz dopiero i nie znasz rocznika/protokołu — najpierw auto, potem sprzęt.",
          "Warsztat z Tech 2 lub skanerem warsztatowym zrobi funkcję i potwierdzi wynik; umów zakres przed wizytą.",
          "Na co dzień wystarczy potem dongle enhanced albo czytnik z danymi na żywo."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan najtańszego zestawu",
        "next": "F1"
      },
      {
        "label": "Funkcje dwukierunkowe",
        "next": "C4"
      }
    ],
    "sources": [
      "Przewodniki tematyczne gmt400.pl (kody OBD, hamulce/ABS, skrzynia, PCM 0411, tuning) — szczegóły usterek tam, tutaj wybór sprzętu"
    ],
    "links": [
      {
        "href": "/poradniki/zakup-w-polsce",
        "label": "Przewodnik: zakup GMT400 w Polsce"
      },
      {
        "href": "/diagnoza",
        "label": "Diagnoza objawów"
      }
    ]
  },
  "G1": {
    "id": "G1",
    "kind": "solution",
    "title": "Checklista przed zakupem skanera do GMT400",
    "short": "Rocznik, protokół, moduły, funkcje, aktualizacje, zwrot i test na aucie.",
    "graphic": "poziomy",
    "sections": [
      {
        "heading": "Sprawdź przed zapłatą",
        "bullets": [
          "Rocznik i protokół: ALDL 12-pin / 1995 pin 9 / J1850 VPW 1996–2000.",
          "Moduły: silnik, skrzynia, ABS, SRS, nadwozie — lista pokrycia producenta dla modelu i rocznika.",
          "Funkcje: dane na żywo, freeze frame, readiness, Mode $06, relearn/ABS bleed, jeśli potrzebne.",
          "Koszty po zakupie: subskrypcja, aktualizacje, płatne funkcje aplikacji, język opisów.",
          "Zwrot i test na własnym aucie w dniu zakupu; pobór prądu dongla na postoju."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan zestawu 1996–2000",
        "next": "F1"
      },
      {
        "label": "Plan zestawu ALDL",
        "next": "F2"
      },
      {
        "label": "Plan warsztatowy",
        "next": "F3"
      }
    ],
    "sources": [
      "Materiały o GM ALDL otwarte w sesji 25.12.2026: 12-pin ALDL do 1994, 16-pin J1962 z danymi ALDL na pinie 9 w 1995 (potocznie OBD 1.5), kody błyskowe A–B tylko dla właściwych roczników — potwierdź w dokumentacji swojego auta",
      "Materiały o SAE J1850 VPW / GM Class 2 otwarte w sesji 25.12.2026: GM 1996–2007, jeden przewód, pin 2, 10,4 kbit/s; CAN obowiązkowy w USA od rocznika 2008",
      "Dokumentacja pokrycia OBDLink Enhanced Diagnostics i omówienia MX+ otwarte w sesji 25.12.2026: enhanced GM zależy od rocznika/modelu, SW-CAN dotyczy późniejszych GM, nie GMT400 — sprawdź pokrycie dla swojego rocznika"
    ],
    "links": [
      {
        "href": "/kody-obd",
        "label": "Kody błędów OBD"
      },
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Przewodnik: gdzie kupić części"
      },
      {
        "href": "/poradniki/zakup-w-polsce",
        "label": "Przewodnik: zakup GMT400 w Polsce"
      }
    ],
    "partIds": [
      "obdlink-mx",
      "aldl-kabel"
    ],
    "toolNames": [
      "Multimetr cyfrowy"
    ]
  },
  "H1": {
    "id": "H1",
    "kind": "info",
    "title": "Kody P0xxx a P1xxx GM",
    "short": "P0 to generic, P1 to producent: opis GM i procedura ważniejsze niż tłumaczenie aplikacji.",
    "graphic": "poziomy",
    "sections": [
      {
        "heading": "Czytaj kod we właściwym kontekście",
        "bullets": [
          "P0xxx: standardowe kody emisji, opis podobny u każdego producenta.",
          "P1xxx: kody GM, np. P1345 korelacja wału i wałka; generic opis aplikacji bywa mylący.",
          "Zawsze zapisuj kod, freeze frame i warunki przed kasowaniem; szczegóły kodów na tej stronie."
        ]
      }
    ],
    "answers": [
      {
        "label": "Dane na żywo",
        "next": "C2"
      },
      {
        "label": "Kasowanie kodów",
        "next": "H4"
      }
    ],
    "sources": [
      "Instrukcja montażu rozdzielacza Vortec (JEGS 40007) otwarta w sesji 25.12.2026: cam retard offset 0° ±2° przy min. 1000 obr./min, skaner dwukierunkowy, lampa stroboskopowa nie ustawia fazowania; P1345 przy rozjeździe",
      "Przewodniki tematyczne gmt400.pl (kody OBD, hamulce/ABS, skrzynia, PCM 0411, tuning) — szczegóły usterek tam, tutaj wybór sprzętu"
    ],
    "links": [
      {
        "href": "/kody-obd",
        "label": "Kody błędów OBD"
      },
      {
        "href": "/poradniki/zaplon",
        "label": "Przewodnik: zapłon"
      }
    ]
  },
  "H2": {
    "id": "H2",
    "kind": "info",
    "title": "Freeze frame i readiness — ślad kasowania kodów",
    "short": "Niegotowe monitory po kasowaniu kodów to sygnał przy zakupie auta.",
    "graphic": "poziomy",
    "sections": [
      {
        "heading": "Co sprawdzić na oględzinach",
        "bullets": [
          "Freeze frame pokazuje warunki ustawienia kodu; brak freeze frame przy świeżej kontrolce też jest informacją.",
          "Readiness: monitory niegotowe oznaczają niedawne kasowanie kodów lub odłączenie akumulatora.",
          "Na oględzinach żądaj jazdy do gotowości monitorów albo wyceny ryzyka w cenie auta."
        ]
      }
    ],
    "answers": [
      {
        "label": "Plan najtańszego zestawu",
        "next": "F1"
      },
      {
        "label": "Dane na żywo",
        "next": "C2"
      }
    ],
    "sources": [
      "Przewodniki tematyczne gmt400.pl (kody OBD, hamulce/ABS, skrzynia, PCM 0411, tuning) — szczegóły usterek tam, tutaj wybór sprzętu"
    ],
    "links": [
      {
        "href": "/poradniki/zakup-w-polsce",
        "label": "Przewodnik: zakup GMT400 w Polsce"
      },
      {
        "href": "/kody-obd",
        "label": "Kody błędów OBD"
      }
    ],
    "partIds": [
      "obdlink-mx"
    ]
  },
  "H3": {
    "id": "H3",
    "kind": "info",
    "title": "Aktualizacje, subskrypcja i język",
    "short": "Policz koszt posiadania: co działa po roku bez dopłaty.",
    "graphic": "dongle",
    "sections": [
      {
        "heading": "Pytania do sprzedawcy",
        "bullets": [
          "Czy enhanced GM i funkcje specjalne działają bez subskrypcji po okresie w cenie?",
          "Czy aktualizacje obejmują opisy kodów GM po polsku, czy tylko interfejs?",
          "Czy dongle działa z aplikacjami firm trzecich, czy tylko z jedną płatną?"
        ]
      }
    ],
    "answers": [
      {
        "label": "Checklista przed zakupem",
        "next": "G1"
      },
      {
        "label": "Warsztatowy uniwersalny",
        "next": "D3"
      }
    ],
    "sources": [
      "Dokumentacja pokrycia OBDLink Enhanced Diagnostics i omówienia MX+ otwarte w sesji 25.12.2026: enhanced GM zależy od rocznika/modelu, SW-CAN dotyczy późniejszych GM, nie GMT400 — sprawdź pokrycie dla swojego rocznika"
    ],
    "links": [
      {
        "href": "/poradniki/gdzie-kupic",
        "label": "Przewodnik: gdzie kupić części"
      }
    ]
  },
  "H4": {
    "id": "H4",
    "kind": "info",
    "title": "Kasowanie kodów — bezpieczeństwo i ślad diagnostyczny",
    "short": "Kasuj po zapisaniu kodu i freeze frame; kontrolka wróci, jeśli przyczyna została.",
    "graphic": "poziomy",
    "sections": [
      {
        "heading": "Zasady kasowania",
        "bullets": [
          "Zapisz kod, freeze frame i dane na żywo przed kasowaniem — inaczej kasujesz dowód.",
          "Kasowanie nie naprawia; readiness zeruje się i badanie techniczne może wykazać niegotowość monitorów.",
          "Kody SRS/ABS kasuj dopiero po naprawie przyczyny; świecąca kontrolka to informacja o bezpieczeństwie, nie ozdoba."
        ]
      }
    ],
    "answers": [
      {
        "label": "Freeze frame i readiness",
        "next": "H2"
      },
      {
        "label": "ABS/SRS enhanced",
        "next": "C3"
      }
    ],
    "sources": [
      "Przewodniki tematyczne gmt400.pl (kody OBD, hamulce/ABS, skrzynia, PCM 0411, tuning) — szczegóły usterek tam, tutaj wybór sprzętu"
    ],
    "links": [
      {
        "href": "/kody-obd",
        "label": "Kody błędów OBD"
      },
      {
        "href": "/poradniki/hamulce-abs",
        "label": "Przewodnik: hamulce i ABS"
      }
    ]
  }
};
