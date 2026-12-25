// Wygenerowano: node scripts/generate-code-guide-links.mjs
// Odwrotna mapa kod DTC -> kroki przewodników (deep-link ?krok=<id węzła>),
// z pól `codes` węzłów drzewek w src/lib/*-guide.ts. Nie edytuj ręcznie —
// po zmianie węzłów uruchom generator. Maks. 3 linki na kod, najpierw
// węzły objawów i pytań z przewodników, w których kod występuje najczęściej.

export interface CodeGuideLink {
  href: string;
  label: string;
}

export const CODE_GUIDE_LINKS: Record<string, CodeGuideLink[]> = {
  B0768: [
    { href: '/poradniki/naped-4x4?krok=A3', label: "Przewodnik: napęd 4x4 — krok: Świeci SERVICE 4WD — odczytaj kody, nie kasuj w ciemno" },
  ],
  B2725: [
    { href: '/poradniki/naped-4x4?krok=A2', label: "Przewodnik: napęd 4x4 — krok: Nie przełącza trybów, przyciski migają albo nie świecą" },
  ],
  C0221: [
    { href: '/poradniki/hamulce-abs?krok=T7', label: "Przewodnik: hamulce i ABS — krok: Kody C0xxx: test systemowy ABS i kasowanie" },
  ],
  C0222: [
    { href: '/poradniki/hamulce-abs?krok=T8', label: "Przewodnik: hamulce i ABS — krok: Czujniki prędkości kół: kody C0221–C0238" },
  ],
  C0223: [
    { href: '/poradniki/hamulce-abs?krok=T8', label: "Przewodnik: hamulce i ABS — krok: Czujniki prędkości kół: kody C0221–C0238" },
  ],
  C0225: [
    { href: '/poradniki/hamulce-abs?krok=T8', label: "Przewodnik: hamulce i ABS — krok: Czujniki prędkości kół: kody C0221–C0238" },
  ],
  C0226: [
    { href: '/poradniki/hamulce-abs?krok=T8', label: "Przewodnik: hamulce i ABS — krok: Czujniki prędkości kół: kody C0221–C0238" },
  ],
  C0227: [
    { href: '/poradniki/hamulce-abs?krok=T8', label: "Przewodnik: hamulce i ABS — krok: Czujniki prędkości kół: kody C0221–C0238" },
  ],
  C0229: [
    { href: '/poradniki/hamulce-abs?krok=T8', label: "Przewodnik: hamulce i ABS — krok: Czujniki prędkości kół: kody C0221–C0238" },
  ],
  C0235: [
    { href: '/poradniki/hamulce-abs?krok=T7', label: "Przewodnik: hamulce i ABS — krok: Kody C0xxx: test systemowy ABS i kasowanie" },
  ],
  C0236: [
    { href: '/poradniki/hamulce-abs?krok=T8', label: "Przewodnik: hamulce i ABS — krok: Czujniki prędkości kół: kody C0221–C0238" },
  ],
  C0237: [
    { href: '/poradniki/hamulce-abs?krok=T8', label: "Przewodnik: hamulce i ABS — krok: Czujniki prędkości kół: kody C0221–C0238" },
  ],
  C0238: [
    { href: '/poradniki/hamulce-abs?krok=T8', label: "Przewodnik: hamulce i ABS — krok: Czujniki prędkości kół: kody C0221–C0238" },
  ],
  C0241: [
    { href: '/poradniki/hamulce-abs?krok=T7', label: "Przewodnik: hamulce i ABS — krok: Kody C0xxx: test systemowy ABS i kasowanie" },
  ],
  C0265: [
    { href: '/poradniki/hamulce-abs?krok=A3', label: "Przewodnik: hamulce i ABS — krok: Świeci BRAKE albo ABS — która kontrolka i co znaczy?" },
  ],
  C0266: [
    { href: '/poradniki/hamulce-abs?krok=T9', label: "Przewodnik: hamulce i ABS — krok: Modulator, pompa i EBCM: kody C0241–C0288" },
  ],
  C0267: [
    { href: '/poradniki/hamulce-abs?krok=A3', label: "Przewodnik: hamulce i ABS — krok: Świeci BRAKE albo ABS — która kontrolka i co znaczy?" },
  ],
  C0268: [
    { href: '/poradniki/hamulce-abs?krok=T9', label: "Przewodnik: hamulce i ABS — krok: Modulator, pompa i EBCM: kody C0241–C0288" },
  ],
  C0269: [
    { href: '/poradniki/hamulce-abs?krok=T9', label: "Przewodnik: hamulce i ABS — krok: Modulator, pompa i EBCM: kody C0241–C0288" },
  ],
  C0271: [
    { href: '/poradniki/hamulce-abs?krok=T7', label: "Przewodnik: hamulce i ABS — krok: Kody C0xxx: test systemowy ABS i kasowanie" },
  ],
  C0274: [
    { href: '/poradniki/hamulce-abs?krok=T9', label: "Przewodnik: hamulce i ABS — krok: Modulator, pompa i EBCM: kody C0241–C0288" },
  ],
  C0281: [
    { href: '/poradniki/hamulce-abs?krok=A3', label: "Przewodnik: hamulce i ABS — krok: Świeci BRAKE albo ABS — która kontrolka i co znaczy?" },
  ],
  C0286: [
    { href: '/poradniki/hamulce-abs?krok=A3', label: "Przewodnik: hamulce i ABS — krok: Świeci BRAKE albo ABS — która kontrolka i co znaczy?" },
  ],
  C0288: [
    { href: '/poradniki/hamulce-abs?krok=A3', label: "Przewodnik: hamulce i ABS — krok: Świeci BRAKE albo ABS — która kontrolka i co znaczy?" },
  ],
  C0300: [
    { href: '/poradniki/naped-4x4?krok=A3', label: "Przewodnik: napęd 4x4 — krok: Świeci SERVICE 4WD — odczytaj kody, nie kasuj w ciemno" },
  ],
  C0305: [
    { href: '/poradniki/naped-4x4?krok=A4', label: "Przewodnik: napęd 4x4 — krok: AUTO nie reaguje na poślizg albo napęd szarpie i wiąże" },
  ],
  C0308: [
    { href: '/poradniki/naped-4x4?krok=T3', label: "Przewodnik: napęd 4x4 — krok: Mapa kodów NVG 246: C03xx i Bxxxx" },
  ],
  C0309: [
    { href: '/poradniki/naped-4x4?krok=T4', label: "Przewodnik: napęd 4x4 — krok: Silnik wyboru i enkoder: kanały P/A/B/C" },
  ],
  C0310: [
    { href: '/poradniki/naped-4x4?krok=T3', label: "Przewodnik: napęd 4x4 — krok: Mapa kodów NVG 246: C03xx i Bxxxx" },
  ],
  C0315: [
    { href: '/poradniki/naped-4x4?krok=T3', label: "Przewodnik: napęd 4x4 — krok: Mapa kodów NVG 246: C03xx i Bxxxx" },
  ],
  C0323: [
    { href: '/poradniki/naped-4x4?krok=T3', label: "Przewodnik: napęd 4x4 — krok: Mapa kodów NVG 246: C03xx i Bxxxx" },
  ],
  C0324: [
    { href: '/poradniki/naped-4x4?krok=T4', label: "Przewodnik: napęd 4x4 — krok: Silnik wyboru i enkoder: kanały P/A/B/C" },
  ],
  C0327: [
    { href: '/poradniki/naped-4x4?krok=A2', label: "Przewodnik: napęd 4x4 — krok: Nie przełącza trybów, przyciski migają albo nie świecą" },
  ],
  C0357: [
    { href: '/poradniki/naped-4x4?krok=A6', label: "Przewodnik: napęd 4x4 — krok: 4LO nie wchodzi, neutral skrzynki i holowanie" },
  ],
  C0362: [
    { href: '/poradniki/naped-4x4?krok=A6', label: "Przewodnik: napęd 4x4 — krok: 4LO nie wchodzi, neutral skrzynki i holowanie" },
  ],
  C0367: [
    { href: '/poradniki/naped-4x4?krok=A1', label: "Przewodnik: napęd 4x4 — krok: Brak napędu na przód — skrzynka czy przedni most?" },
  ],
  C0374: [
    { href: '/poradniki/naped-4x4?krok=A1', label: "Przewodnik: napęd 4x4 — krok: Brak napędu na przód — skrzynka czy przedni most?" },
  ],
  C0376: [
    { href: '/poradniki/naped-4x4?krok=A4', label: "Przewodnik: napęd 4x4 — krok: AUTO nie reaguje na poślizg albo napęd szarpie i wiąże" },
  ],
  C0387: [
    { href: '/poradniki/naped-4x4?krok=A1', label: "Przewodnik: napęd 4x4 — krok: Brak napędu na przód — skrzynka czy przedni most?" },
  ],
  C0550: [
    { href: '/poradniki/naped-4x4?krok=T3', label: "Przewodnik: napęd 4x4 — krok: Mapa kodów NVG 246: C03xx i Bxxxx" },
  ],
  C0611: [
    { href: '/poradniki/naped-4x4?krok=T3', label: "Przewodnik: napęd 4x4 — krok: Mapa kodów NVG 246: C03xx i Bxxxx" },
  ],
  P0117: [
    { href: '/poradniki/chlodzenie?krok=A5', label: "Przewodnik: chłodzenie — krok: Za zimno: wolne nagrzewanie, P0128" },
  ],
  P0118: [
    { href: '/poradniki/chlodzenie?krok=A5', label: "Przewodnik: chłodzenie — krok: Za zimno: wolne nagrzewanie, P0128" },
  ],
  P0128: [
    { href: '/poradniki/chlodzenie?krok=A5', label: "Przewodnik: chłodzenie — krok: Za zimno: wolne nagrzewanie, P0128" },
  ],
  P0171: [
    { href: '/poradniki/paliwo-csfi?krok=K1', label: "Przewodnik: paliwo CSFI — krok: Wybierz kod, który pokazuje skaner" },
    { href: '/poradniki/uszczelki-kolektora?krok=A3', label: "Przewodnik: uszczelki kolektora — krok: Misfire i kody — czy to może być kolektor?" },
    { href: '/poradniki/konwersja-mpfi?krok=K1', label: "Przewodnik: konwersja MPFI — krok: Kody P0300, P0171, P0174 — jak je czytać" },
  ],
  P0172: [
    { href: '/poradniki/paliwo-csfi?krok=K1', label: "Przewodnik: paliwo CSFI — krok: Wybierz kod, który pokazuje skaner" },
  ],
  P0174: [
    { href: '/poradniki/paliwo-csfi?krok=K1', label: "Przewodnik: paliwo CSFI — krok: Wybierz kod, który pokazuje skaner" },
    { href: '/poradniki/uszczelki-kolektora?krok=A3', label: "Przewodnik: uszczelki kolektora — krok: Misfire i kody — czy to może być kolektor?" },
    { href: '/poradniki/konwersja-mpfi?krok=K1', label: "Przewodnik: konwersja MPFI — krok: Kody P0300, P0171, P0174 — jak je czytać" },
  ],
  P0175: [
    { href: '/poradniki/paliwo-csfi?krok=K1', label: "Przewodnik: paliwo CSFI — krok: Wybierz kod, który pokazuje skaner" },
  ],
  P0218: [
    { href: '/poradniki/skrzynia-4l60e?krok=A5', label: "Przewodnik: skrzynia 4L60-E — krok: Płyn ATF — poziom, kolor, wyciek, temperatura" },
  ],
  P0300: [
    { href: '/poradniki/paliwo-csfi?krok=K1', label: "Przewodnik: paliwo CSFI — krok: Wybierz kod, który pokazuje skaner" },
    { href: '/poradniki/zaplon?krok=M1', label: "Przewodnik: zapłon — krok: Odczytaj kody OBD — co pokazuje skaner?" },
    { href: '/poradniki/konwersja-mpfi?krok=A1', label: "Przewodnik: konwersja MPFI — krok: Objawy poppetów — pasują do Twojego auta?" },
  ],
  P0301: [
    { href: '/poradniki/zaplon?krok=M1', label: "Przewodnik: zapłon — krok: Odczytaj kody OBD — co pokazuje skaner?" },
    { href: '/poradniki/uszczelki-kolektora?krok=A3', label: "Przewodnik: uszczelki kolektora — krok: Misfire i kody — czy to może być kolektor?" },
    { href: '/poradniki/paliwo-csfi?krok=K4', label: "Przewodnik: paliwo CSFI — krok: P0300 — wypadanie zapłonów od strony paliwa" },
  ],
  P0308: [
    { href: '/poradniki/zaplon?krok=M1', label: "Przewodnik: zapłon — krok: Odczytaj kody OBD — co pokazuje skaner?" },
  ],
  P0320: [
    { href: '/poradniki/zaplon?krok=K1', label: "Przewodnik: zapłon — krok: Wybierz kod, który pokazuje skaner" },
  ],
  P0325: [
    { href: '/poradniki/zaplon?krok=K1', label: "Przewodnik: zapłon — krok: Wybierz kod, który pokazuje skaner" },
  ],
  P0336: [
    { href: '/poradniki/zaplon?krok=K1', label: "Przewodnik: zapłon — krok: Wybierz kod, który pokazuje skaner" },
    { href: '/poradniki/rozruch-ladowanie?krok=A3', label: "Przewodnik: rozruch i ładowanie — krok: Kręci normalnie, nie odpala — to już nie rozrusznik" },
  ],
  P0337: [
    { href: '/poradniki/zaplon?krok=G2', label: "Przewodnik: zapłon — krok: Gaśnie po nagrzaniu — sprawdź iskrę na gorąco" },
  ],
  P0338: [
    { href: '/poradniki/zaplon?krok=G2', label: "Przewodnik: zapłon — krok: Gaśnie po nagrzaniu — sprawdź iskrę na gorąco" },
  ],
  P0339: [
    { href: '/poradniki/zaplon?krok=G2', label: "Przewodnik: zapłon — krok: Gaśnie po nagrzaniu — sprawdź iskrę na gorąco" },
  ],
  P0340: [
    { href: '/poradniki/zaplon?krok=K1', label: "Przewodnik: zapłon — krok: Wybierz kod, który pokazuje skaner" },
  ],
  P0400: [
    { href: '/poradniki/egr?krok=Z1', label: "Przewodnik: EGR — krok: 7.4 L29, 4.3 L35, diesel 6.5 i TBI — różnice" },
  ],
  P0401: [
    { href: '/poradniki/egr?krok=A1', label: "Przewodnik: EGR — krok: P0401 — przepływ za mały. Co już wiesz?" },
  ],
  P0404: [
    { href: '/poradniki/egr?krok=A2', label: "Przewodnik: EGR — krok: P0404 / P1404 — iglica nie jest tam, gdzie powinna" },
  ],
  P0405: [
    { href: '/poradniki/egr?krok=A3', label: "Przewodnik: EGR — krok: P0405 i elektryka zaworu — sygnał za niski" },
  ],
  P0406: [
    { href: '/poradniki/egr?krok=Z1', label: "Przewodnik: EGR — krok: 7.4 L29, 4.3 L35, diesel 6.5 i TBI — różnice" },
  ],
  P0420: [
    { href: '/poradniki/zaplon?krok=K1', label: "Przewodnik: zapłon — krok: Wybierz kod, który pokazuje skaner" },
    { href: '/poradniki/egr?krok=R7', label: "Przewodnik: EGR — krok: Zatkany wydech / katalizator — EGR jako objaw, nie przyczyna" },
  ],
  P0430: [
    { href: '/poradniki/egr?krok=R7', label: "Przewodnik: EGR — krok: Zatkany wydech / katalizator — EGR jako objaw, nie przyczyna" },
  ],
  P0500: [
    { href: '/poradniki/drac-vssb?krok=A2', label: "Przewodnik: DRAC/VSSB — krok: Licznik nie działa albo skacze" },
  ],
  P0502: [
    { href: '/poradniki/skrzynia-4l60e?krok=T5', label: "Przewodnik: skrzynia 4L60-E — krok: Wejścia komputera: TPS, VSS, TFT, ECT i przełącznik TFP" },
  ],
  P0503: [
    { href: '/poradniki/skrzynia-4l60e?krok=T5', label: "Przewodnik: skrzynia 4L60-E — krok: Wejścia komputera: TPS, VSS, TFT, ECT i przełącznik TFP" },
  ],
  P0601: [
    { href: '/poradniki/pcm-0411?krok=T14', label: "Przewodnik: PCM 0411 — krok: Diagnostyka po swapie: brak komunikacji, kody, MIL" },
  ],
  P0700: [
    { href: '/poradniki/skrzynia-4l60e?krok=A3', label: "Przewodnik: skrzynia 4L60-E — krok: Brak biegów / tylko jeden bieg — tryb awaryjny?" },
  ],
  P0711: [
    { href: '/poradniki/skrzynia-4l60e?krok=T5', label: "Przewodnik: skrzynia 4L60-E — krok: Wejścia komputera: TPS, VSS, TFT, ECT i przełącznik TFP" },
  ],
  P0740: [
    { href: '/poradniki/skrzynia-4l60e?krok=A2', label: "Przewodnik: skrzynia 4L60-E — krok: P1870 i blokada konwertera — co już wiesz?" },
  ],
  P0748: [
    { href: '/poradniki/skrzynia-4l60e?krok=A3', label: "Przewodnik: skrzynia 4L60-E — krok: Brak biegów / tylko jeden bieg — tryb awaryjny?" },
  ],
  P0751: [
    { href: '/poradniki/skrzynia-4l60e?krok=A1', label: "Przewodnik: skrzynia 4L60-E — krok: Ślizga się — na którym biegu i kiedy?" },
  ],
  P0753: [
    { href: '/poradniki/skrzynia-4l60e?krok=A3', label: "Przewodnik: skrzynia 4L60-E — krok: Brak biegów / tylko jeden bieg — tryb awaryjny?" },
  ],
  P0756: [
    { href: '/poradniki/skrzynia-4l60e?krok=D1', label: "Przewodnik: skrzynia 4L60-E — krok: Solenoidy 4L60-E — mapa, funkcje i kody" },
  ],
  P0758: [
    { href: '/poradniki/skrzynia-4l60e?krok=A3', label: "Przewodnik: skrzynia 4L60-E — krok: Brak biegów / tylko jeden bieg — tryb awaryjny?" },
  ],
  P0785: [
    { href: '/poradniki/skrzynia-4l60e?krok=D1', label: "Przewodnik: skrzynia 4L60-E — krok: Solenoidy 4L60-E — mapa, funkcje i kody" },
  ],
  P1336: [
    { href: '/poradniki/zaplon?krok=K1', label: "Przewodnik: zapłon — krok: Wybierz kod, który pokazuje skaner" },
    { href: '/poradniki/pcm-0411?krok=T13', label: "Przewodnik: PCM 0411 — krok: Pierwsze uruchomienie: komunikacja, Passlock, CKP learn" },
  ],
  P1345: [
    { href: '/poradniki/zaplon?krok=K1', label: "Przewodnik: zapłon — krok: Wybierz kod, który pokazuje skaner" },
  ],
  P1404: [
    { href: '/poradniki/egr?krok=A2', label: "Przewodnik: EGR — krok: P0404 / P1404 — iglica nie jest tam, gdzie powinna" },
  ],
  P1406: [
    { href: '/poradniki/egr?krok=Z1', label: "Przewodnik: EGR — krok: 7.4 L29, 4.3 L35, diesel 6.5 i TBI — różnice" },
  ],
  P1810: [
    { href: '/poradniki/skrzynia-4l60e?krok=D1', label: "Przewodnik: skrzynia 4L60-E — krok: Solenoidy 4L60-E — mapa, funkcje i kody" },
  ],
  P1860: [
    { href: '/poradniki/skrzynia-4l60e?krok=A2', label: "Przewodnik: skrzynia 4L60-E — krok: P1870 i blokada konwertera — co już wiesz?" },
  ],
  P1870: [
    { href: '/poradniki/skrzynia-4l60e?krok=A1', label: "Przewodnik: skrzynia 4L60-E — krok: Ślizga się — na którym biegu i kiedy?" },
  ],
};

export function guideLinksForCode(code: string): CodeGuideLink[] {
  return CODE_GUIDE_LINKS[code.toUpperCase()] ?? [];
}
