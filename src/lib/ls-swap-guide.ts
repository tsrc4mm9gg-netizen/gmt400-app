import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik LS swap w GMT400 — drzewko decyzyjne (29 węzłów).
 *
 * Źródła otwarte w sesji 23.12.2026 (własnymi słowami, bez kopiowania
 * tekstu i zdjęć):
 * - Manual GM 1999 C/K Truck, tom 2 (GMT/99-CK-2), s. 6-941–6-942:
 *   ciśnienie paliwa Vortec 5.0/5.7 415–455 kPa (60–66 psi).
 * - Wątek gmt400.com o LS swapie (opinie i praktyka właścicieli) — link
 *   w źródłach strony; numery części stamtąd oznaczone jako forumowe.
 * - GAINS, OBS LS Swap (zestawienie ze źródłami cząstkowymi): mocowania
 *   Dirty Dingo, skrzynie, paliwo ok. 58 psi, sygnał prędkości, AFM.
 * - JEGS, LS engine specs: moce fabryczne LR4/LM7/L59/LQ4/LQ9 i Gen IV.
 * - Nashville Performance, kosztorys LS swapu: przedziały USD.
 * - NBP, tabela A nr 249/A/NBP/2026 z 23.12.2026: 1 USD = 4,1542 zł.
 * - Adrenaline Motorsport, badanie po zmianach konstrukcyjnych
 *   (stan 20.12.2026): art. 81 ust. 11 pkt 3, art. 78 ust. 2 pkt 2,
 *   opłaty SKP. Informacja ogólna, nie porada prawna.
 *
 * Ceny części świadomie nie są pokazywane przy afiliacjach; ASIN tylko
 * zweryfikowane (tu: brak weryfikacji w sesji, więc wyłącznie
 * wyszukiwanie Amazon po numerze/frazie, centralny helper affiliate). Koszty
 * całkowite to przedziały orientacyjne ze źródła, przeliczone kursem
 * NBP, bez transportu, cła i VAT w Polsce — oznaczone wprost.
 */

export const LS_CHECKED = '23.12.2026';
export const LS_FORUM_URL =
  'https://www.gmt400.com/threads/explain-to-me-like-im-5-how-easy-is-an-ls-swap.69620/';

export const LS_GRAPHICS: Record<string, GuideGraphic> = {
  komora: {
    id: 'komora', src: '/ls-swap-illustrations/silnik-w-komorze.svg',
    alt: 'Ilustracja techniczna widoku bocznego silnika LS w komorze GMT400: adaptery mocowań na fabrycznych poduszkach, miska olejowa nad belką poprzeczną i koło przednie',
    plate: 'SILNIK · MOCOWANIA', view: 'Widok z boku',
    caption: 'LS siada na fabrycznych poduszkach GMT400 przez adaptery (np. Dirty Dingo DD-2550C 2WD, DD-2575-4 4WD). Pozycja przód–tył decyduje o misce, osprzęcie, klimie i wale. Schemat poglądowy, bez wymiarów.',
    legend: ['Silnik LS z osprzętem truck', 'Miska olejowa nad belką / mostem', 'Adaptery mocowań i poduszki fabryczne', 'Chłodnica i wentylator — luz do sprawdzenia'],
  },
  paliwo: {
    id: 'paliwo', src: '/ls-swap-illustrations/uklad-paliwa.svg',
    alt: 'Ilustracja techniczna układu paliwa LS swapu: zbiornik z pompą, przewód zasilający, filtr z regulatorem, listwa wtryskowa i przewód powrotny',
    plate: 'PALIWO · 58 PSI', view: 'Schemat obiegu',
    caption: 'LS potrzebuje ok. 58 psi (ok. 400 kPa) na listwie. Pompa TBI tego nie da; Vortec 1996+ pracuje w zbliżonym zakresie (manual GM 1999: 60–66 psi), ale wydajność i regulator trzeba dobrać do listwy dawcy. Schemat poglądowy.',
    legend: ['Zbiornik i pompa w zbiorniku', 'Filtr / regulator ciśnienia', 'Listwa wtryskowa LS', 'Zasilanie i powrót — układ z powrotem albo bez'],
  },
  wiazka: {
    id: 'wiazka', src: '/ls-swap-illustrations/wiazka-pcm-zegary.svg',
    alt: 'Ilustracja techniczna wiązki LS swapu: sterownik PCM w środku połączony z silnikiem, skrzynią, zestawem wskaźników i zasilaniem',
    plate: 'WIĄZKA · PCM · ZEGARY', view: 'Mapa połączeń',
    caption: 'Sterownik, wiązka i silnik muszą być z tej samej generacji (Gen III 24x albo Gen IV 58x). Osobno trzeba domknąć zegary, sygnał prędkości VSS/DRAC, tempomat i ABS. Schemat poglądowy.',
    legend: ['PCM/ECM dawcy po kalibracji', 'Silnik: czujniki, cewki, wtryski', 'Skrzynia i sygnał prędkości', 'Zegary, kontrolki, zasilania i masy'],
  },
  naped: {
    id: 'naped', src: '/ls-swap-illustrations/pozycja-napedu.svg',
    alt: 'Ilustracja techniczna linii napędu po LS swapie: silnik, skrzynia, reduktor, wał napędowy i most tylny z zaznaczoną pozycją zespołu',
    plate: 'POZYCJA NAPĘDU', view: 'Linia wału',
    caption: 'Przesunięcie silnika zmienia długość wału i kąty przegubów. Zostawienie skrzyni w fabrycznym miejscu zwykle ratuje wały; dłuższa skrzynia (np. 4L80-E) wymaga przymiarki belki i wału. Schemat poglądowy.',
    legend: ['Silnik LS na adapterach', 'Skrzynia: flexplate, spacer, konwerter', 'Reduktor 4x4 i sygnał VSS', 'Wał i most — długość i kąty po ustawieniu'],
  },
};

export const LS_PARTS: GuidePart[] = [
  { id: 'mocowania-2wd', name: 'Adaptery mocowań silnika 2WD', number: 'Dirty Dingo DD-2550C', fitment: 'GMT400 2WD, Gen III/IV truck na fabrycznych poduszkach clamshell', note: 'Numer z forum gmt400.com i zestawienia GAINS; potwierdź rocznik i osprzęt przed zakupem.', search: 'Dirty Dingo DD-2550C LS swap mounts' },
  { id: 'mocowania-4wd', name: 'Adaptery mocowań silnika 4WD', number: 'Dirty Dingo DD-2575-4', fitment: 'GMT400 4WD; pozycja silnika względem przedniego mostu i miski do przymiarki', note: 'Numer z forum i GAINS; przy 4WD miska i dyferencjał rozstrzygają na aucie.', search: 'Dirty Dingo DD-2575-4 LS swap mounts 4WD' },
  { id: 'miska-holley', name: 'Niska miska olejowa swap', number: 'Holley 302-1', fitment: 'gdy miska truck dawcy wisi za nisko nad belką; sprawdź smok i pojemność zestawu', note: 'Wymieniana na forum jako opcja chowająca się nad belką; dobór po przymiarce, nie z katalogu.', search: 'Holley 302-1 LS oil pan' },
  { id: 'miska-fbody', name: 'Miska olejowa F-body', number: 'GM 19212593', gmNumber: '19212593', fitment: 'alternatywa forumowa przy typowych mocowaniach; sprawdź smok, bagnet i osłonę', note: 'Numer z wątku forum; dostępność i kompletność zestawu do zweryfikowania.', search: 'GM 19212593 LS oil pan kit' },
  { id: 'pompa-ep381', name: 'Pompa paliwa w zbiorniku (Vortec)', number: 'ACDelco EP381', fitment: 'budżetowy LS NA w TBI/Vortec do ok. 1997 wg forum; kosz i wtyczka zależą od rocznika', note: 'Forum i GAINS wskazują EP381 jako opcję OE; 1998–2000 ma inny zespół nadawczy.', search: 'ACDelco EP381 fuel pump' },
  { id: 'pompa-walbro', name: 'Pompa paliwa o większej wydajności', number: 'Walbro F90000267', fitment: 'mocniejsze / doładowane buildy; wymaga lepszego zasilania pompy niż fabryczne cienkie przewody', note: 'Numer z forum (450 l/h); bez potrzeby nie kupuj na zapas — hałas, grzanie paliwa i elektryka.', search: 'Walbro F90000267 fuel pump' },
  { id: 'filtr-regulator', name: 'Filtr paliwa z regulatorem (typ Corvette)', number: 'filtr-regulator Corvette LS', fitment: 'listwa bez powrotu (returnless) dawcy ok. 2003+; regulator blisko listwy wg praktyki swapowej', note: 'Konkretnego numeru nie zweryfikowano w sesji — dobierz po przyłączach i ciśnieniu, nie po nazwie.', search: 'Corvette fuel filter regulator LS swap' },
  { id: 'spacer-walu', name: 'Spacer wału korbowego do 4L80-E / TH400', number: 'GM 12563532', gmNumber: '12563532', fitment: 'płaski flexplate 6.0 + spacer między wałem a flexplate i dłuższe śruby', note: 'Numer z forum; zestaw śrub dobierz do spaceru, nie używaj krótkich śrub 4.8/5.3.', search: 'GM 12563532 crank spacer LS 4L80E' },
  { id: 'flexplate-atp', name: 'Flexplate adaptacyjny 4L80-E/TH400', number: 'ATP Z-270', fitment: 'alternatywa forumowa zamiast płaskiego flexplate + spaceru; tylko 80E/TH400', note: 'Sprawdź rozstaw śrub konwertera na stole przed montażem zespołu.', search: 'ATP Z-270 flexplate LS' },
  { id: 'kolo-zamachowe', name: 'Koło zamachowe manual truck', number: 'NFW1050', fitment: 'NV3500/NV4500/SM465 z wysprzęglikiem wewnętrznym; sprzęgło truck 4.8', note: 'Numer z forum; przy wysprzęgliku zewnętrznym forum dokłada inne łożysko oporowe.', search: 'NFW1050 LS flywheel' },
  { id: 'sprzeglo-luk', name: 'Zestaw sprzęgła truck', number: 'LuK 04-201', fitment: 'manual truck po 4.8; łożysko pilotowe i wysprzęglik dobierz do skrzyni', note: 'Częsty wybór forumowy, nie jedyny; moment silnika 6.0 może wymagać mocniejszego zestawu.', search: 'LuK 04-201 clutch kit' },
  { id: 'uchwyt-r4', name: 'Uchwyt sprężarki klimy R4 (1988–1995)', number: 'ICT Billet 551585X-3', fitment: 'zostaje fabryczna sprężarka R4; przewody klimy zwykle do dorobienia', note: 'Numer z forum; uchwyt może kolidować z EGR wczesnych kolektorów 1999–2002.', search: 'ICT Billet 551585X-3 R4 compressor bracket' },
  { id: 'uchwyt-sanden', name: 'Uchwyt sprężarki Sanden (1996–2000)', number: 'ICT Billet 551127-3', fitment: 'fabryczna sprężarka GMT400 1996+ i fabryczne przewody wg forum; często z uchwytem alternatora', note: 'Numer z forum; pasek i pozycja pompy wspomagania zależą od całego zestawu uchwytów.', search: 'ICT Billet 551127-3 Sanden bracket LS' },
  { id: 'czujnik-temp', name: 'Czujnik temperatury 3-przewodowy LS1', number: 'ACDelco 12551708', gmNumber: '12551708', fitment: 'jeden czujnik dla PCM i wskaźnika GMT400; forum ostrzega, że wskazanie bywa zaniżone', note: 'Numer z forum; zweryfikuj wskazanie termometrem / danymi PCM po starcie.', search: 'ACDelco 12551708 temperature sensor' },
  { id: 'kolektory-pacesetter', name: 'Kolektory long tube 4x4', number: 'Pacesetter 70-2265', fitment: '4x4 na fabrycznej lub wyższej wysokości wg forum; wersje powlekane/nierdzewne mają inne sufiksy', note: 'Numer z forum; przy obniżonym 2WD forum wskazuje inne kolektory — przymiarka obowiązkowa.', search: 'Pacesetter 70-2265 headers GMT400 LS' },
];

export const LS_TOOLS: GuideTool[] = [
  { name: 'Żuraw silnikowy i stojak do silnika', search: 'engine hoist stand 2 ton', note: 'Zespół silnik+skrzynia jest ciężki; pracuj na podstawkach, nie na samym podnośniku.' },
  { name: 'Klucz dynamometryczny', search: 'torque wrench 1/2 inch', note: 'Śruby flexplate, konwertera i mocowań dokręcaj momentem z dokumentacji dawcy/skrzyni.' },
  { name: 'Manometr ciśnienia paliwa', search: 'fuel pressure gauge Schrader GM', note: 'Pomiar na listwie: cel ok. 58 psi; sam dźwięk pompy nic nie dowodzi.' },
  { name: 'Multimetr i próbnik obwodów', search: 'automotive multimeter continuity', note: 'Zasilania, masy, przekaźniki pompy i wentylatorów przed pierwszym startem.' },
  { name: 'Skaner OBD-II z danymi na żywo', search: 'OBD2 scanner live data GM', note: 'Kody, temperatura, korekty paliwa i sygnał prędkości po kalibracji.' },
  { name: 'Obcinak do przewodów i zestaw AN', search: 'AN fitting wrench tubing cutter', note: 'Przewody paliwa tylko w klasie ciśnieniowej EFI i z dala od wydechu.' },
  { name: 'Etykiety, marker i aparat do dokumentacji', search: 'wire labels cable markers', note: 'Oznaczaj wiązkę dawcy i auta; zdjęcia pomagają też przy formalnościach.' },
];

export const LS_VALUES: GuideValue[] = [
  { label: '4.8 LR4 Gen III (przykład)', value: '255 KM / 285 lb·ft (1999), 270–285 KM / 285–295 lb·ft (2000–2007), żeliwny blok', source: 'JEGS, LS engine specs (otwarte 23.12.2026)' },
  { label: '5.3 LM7 Gen III (przykład)', value: '270 KM / 315 lb·ft (1999), 285/325 (2000–2003), 295/335 (2004–2007), żeliwny blok', source: 'JEGS, LS engine specs' },
  { label: '6.0 LQ4 / LQ9 Gen III (przykład)', value: 'LQ4 300–325 KM / 360–370 lb·ft (1999–2000 wg JEGS); LQ9 345 KM / 380 lb·ft (2002–2007)', source: 'JEGS, LS engine specs; zakres LQ4 zależy od rocznika/zastosowania' },
  { label: 'Generacje elektroniki', value: 'Gen III: koło korbowe 24x, czujnik wałka z tyłu. Gen IV: 58x, czujnik z przodu; wiązka i sterownik muszą pasować do generacji', source: 'GAINS, OBS LS Swap / LS swap guide' },
  { label: 'Ciśnienie paliwa LS', value: 'ok. 58 psi (ok. 400 kPa) na listwie; GM dla crate LS3 podaje 58–60 psi i min. 45 gph wg zestawienia GAINS', source: 'GAINS; forum gmt400.com (min. 58 psi)' },
  { label: 'Ciśnienie paliwa Vortec GMT400', value: '415–455 kPa (60–66 psi) przy pracującej pompie, 5.0/5.7 CSFI', source: 'Manual GM 1999 tom 2, s. 6-941–6-942' },
  { label: 'Mocowania Dirty Dingo', value: 'DD-2550C (2WD) i DD-2575-4 (4WD) na fabrycznych poduszkach; regulacja do ok. 2,5 cala w przód i 0,5 cala w tył wg GAINS (forum opisuje kierunki odwrotnie względem pozycji skrzyni — przymiarka rozstrzyga)', source: 'GAINS; forum gmt400.com — rozbieżność opisu oznaczona wprost' },
  { label: 'Skrzynia fabryczna 4L60-E', value: '1996+ współpracuje elektronicznie z Gen III; 1999+ z LS skręca się najprościej; przed 1996 problem elektroniki wg GAINS/PSI', source: 'GAINS (za PSI Conversion); forum: 1996–2000 da się adaptować' },
  { label: 'Koszt całkowity orientacyjnie (USA)', value: '5 000–15 000 USD za kompletny swap ze skrzynią i napędem; większość buildów hobbystycznych 8 000–12 000 USD wg źródła', source: 'Nashville Performance, kosztorys LS swapu (otwarte 23.12.2026)' },
  { label: 'Koszt przeliczony na złote', value: 'ok. 20 800–62 300 zł (5 000–15 000 USD × 4,1542 zł); bez transportu do Polski, cła, VAT, robocizny w PL i formalności', source: 'NBP tabela A 249/A/NBP/2026, 23.12.2026: 1 USD = 4,1542 zł; wyliczenie własne' },
  { label: 'Formalności PL (informacja ogólna)', value: 'dodatkowe badanie po zmianach konstrukcyjnych zmieniających dane w dowodzie (art. 81 ust. 11 pkt 3), zgłoszenie staroście do 30 dni (art. 78 ust. 2 pkt 2); opłaty SKP dla osobowego 149 + 125 = 274 zł wg cennika opisanego w źródle', source: 'Adrenaline Motorsport, stan 20.12.2026 — nie porada prawna' },
  { label: 'Niepewności', value: 'brak manuala GM dawcy w sesji: pinoutów wiązki nie publikujemy; ceny PL dawców niezweryfikowane; ASIN niezweryfikowane, więc tylko wyszukiwanie Amazon', source: 'stan sesji 23.12.2026' },
];

const L = {
  silniki: { href: '/silniki', label: 'Karty silników GMT400' },
  l31: { href: '/silniki/5-7-vortec-l31', label: 'Karta silnika L31 5.7 Vortec' },
  skrzynie: { href: '/skrzynie', label: 'Karty skrzyń' },
  karta60: { href: '/skrzynie/4l60-e', label: 'Karta skrzyni 4L60-E' },
  karta80: { href: '/skrzynie/4l80-e', label: 'Karta skrzyni 4L80-E' },
  skrzynia: { href: '/poradniki/skrzynia-4l60e', label: 'Przewodnik: skrzynia 4L60-E' },
  pcm: { href: '/poradniki/pcm-0411', label: 'Przewodnik: swap PCM 0411' },
  paliwo: { href: '/poradniki/paliwo-csfi', label: 'Przewodnik: paliwo CSFI' },
  chlodzenie: { href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie' },
  naped: { href: '/poradniki/naped-4x4', label: 'Przewodnik: napęd 4x4' },
  drac: { href: '/poradniki/drac-vssb', label: 'Przewodnik: DRAC/VSSB i licznik' },
  hvac: { href: '/poradniki/hvac', label: 'Przewodnik: HVAC i klimatyzacja' },
  gdzie: { href: '/poradniki/gdzie-kupic', label: 'Przewodnik: gdzie kupić części' },
  zamiennosc: { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
  kody: { href: '/kody-obd', label: 'Kody OBD' },
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  rpo: { href: '/narzedzia/rpo', label: 'Dekoder RPO' },
  vin: { href: '/vin', label: 'Dekoder VIN' },
  momenty: { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
  pojemnosci: { href: '/pojemnosci', label: 'Pojemności i płyny' },
};
const FORUM = 'Forum gmt400.com, wątek o LS swapie (praktyka właścicieli, streszczenie własne): ' + LS_FORUM_URL;
const GAINS = 'GAINS, OBS LS Swap 1988–1998 (zestawienie ze źródłami cząstkowymi, otwarte 23.12.2026): https://gainsecu.com/learn/swaps/ls-swap-chevrolet-obs';
const JEGS = 'JEGS, Complete LS Engine Specs & Differences Guide (otwarte 23.12.2026): https://www.jegs.com/tech-articles/complete-ls-engine-specs-differences-guide';
const COST = 'Nashville Performance, kosztorys kompletnego LS swapu (otwarte 23.12.2026): https://nashvilleperformance.com/article/cost-breakdown-how-much-does-a-complete-chevy-ls-swap-build-including-transmission-and-drivetrain-cost/';
const NBP = 'NBP, tabela A nr 249/A/NBP/2026 z 23.12.2026: 1 USD = 4,1542 zł';
const PL = 'Adrenaline Motorsport, badanie po zmianach konstrukcyjnych, stan 20.12.2026 (informacja ogólna, nie porada prawna): https://adrenalinemotorsport.pl/tuning/body-kit-stylizacja/badanie-techniczne-po-zmianach-konstrukcyjnych';
const GM99 = 'Manual GM 1999 C/K Truck, tom 2 (GMT/99-CK-2), s. 6-941–6-942 (ciśnienie paliwa 5.0/5.7)';

export const LS_START = 'E0';

export const LS_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start', title: 'LS swap w GMT400 — od czego zacząć?',
    short: 'Najpierw cel, budżet i formalności, potem dawca. Sam silnik to mniejszość projektu.',
    graphic: 'komora',
    sections: [
      { heading: 'Na czym polega LS swap', body: [
        'LS swap to wstawienie nowszego V8 rodziny LS (w praktyce truckowej najczęściej 4.8, 5.3 albo 6.0 z GMT800 i nowszych) w miejsce fabrycznego TBI/Vorteca GMT400. Komora GMT400 była projektowana pod V8, więc mechanicznie jest łatwiej niż w małym aucie — ale projekt rozstrzygają wiązka i sterownik, paliwo ok. 58 psi, pozycja silnika, skrzynia, zegary i formalności, nie samo „czy wejdzie”.',
        'Ten przewodnik prowadzi decyzjami: czy warto, jaki dawca, jaka skrzynia, jak ustawić zespół, jak domknąć elektrykę, paliwo, chłodzenie, wydech i klimę oraz jak policzyć koszty i załatwić papiery w Polsce. Pinoutów wiązki dawcy tu nie ma: w sesji nie mieliśmy manuala GM dawcy, a cudzych tabel nie kopiujemy.',
      ], bullets: ['Kompletny dawca (silnik + wiązka + PCM + osprzęt) zwykle wygrywa z gołym słupkiem.', 'Gen III 24x i Gen IV 58x to dwa różne światy elektroniki — nie mieszaj bez planu.', 'W Polsce zmiana pojemności/mocy w dowodzie oznacza badanie i wpis — zaplanuj przed zakupem.'] },
    ],
    links: [L.silniki, L.skrzynie, L.pcm, L.gdzie, L.diagnoza],
    answers: [
      { label: 'Czy w ogóle warto? Cel i alternatywy', next: 'A1' },
      { label: 'Wybieram silnik: 4.8 / 5.3 / 6.0', next: 'A2' },
      { label: 'Skrzynia i napęd 2WD/4WD', next: 'A3' },
      { label: 'Mechanika: mocowania, miska, pozycja', next: 'A4' },
      { label: 'Elektryka: wiązka, PCM, zegary', next: 'A5' },
      { label: 'Paliwo, chłodzenie, wydech, klima', next: 'A6' },
      { label: 'Koszty i formalności w Polsce', next: 'A7' },
      { label: 'Co to Gen III/IV, 24x/58x, DBC/DBW?', next: 'I1' },
    ],
    sources: [FORUM, GAINS],
  },
  A1: {
    id: 'A1', kind: 'question', title: 'Czy warto — cel, stan auta i alternatywa Vortec',
    short: 'LS ma sens przy zdrowym aucie i jasnym celu. Przy zmęczonym Vortecu najpierw diagnoza.',
    sections: [
      { heading: 'Kiedy LS swap broni się najlepiej', body: [
        'Najmocniejszy przypadek: zdrowe nadwozie i rama, fabryczny silnik do remontu albo wyraźny brak mocy/momentu do holowania, a właściciel akceptuje tygodnie pracy i formalności. Truckowe 5.3 LM7 ma fabrycznie 270–295 KM zależnie od rocznika, 6.0 LQ9 345 KM — to inna liga niż zmęczony TBI, ale też inny budżet niż naprawa osprzętu Vorteca.',
        'Najsłabszy przypadek: auto z korozją progów i ramy, hamulcami i zawieszeniem do zrobienia, a budżet tylko na silnik. LS nie naprawia reszty auta, a dodatkowa moc obnaży słabe hamulce, most i skrzynię.',
      ], bullets: ['Cel zapisz liczbowo: holowanie, daily, moc docelowa, budżet całkowity, termin.', 'Stan bazy: rama, progi, hamulce, most, skrzynia — przed silnikiem.', 'Alternatywa: zdrowy L31 + ewentualnie PCM 0411 bywa tańsza i bez zmiany silnika w dowodzie.'] },
    ],
    links: [L.l31, L.pcm, L.diagnoza, L.kody],
    answers: [
      { label: 'Policzmy budżet i zakres', next: 'T1' },
      { label: 'Zostawiam Vortec / PCM 0411', next: 'R4' },
      { label: 'Idę w LS — wybieram dawcę', next: 'A2' },
    ],
    sources: [JEGS, COST, FORUM],
  },
  A2: {
    id: 'A2', kind: 'question', title: 'Wybór silnika — 4.8, 5.3 czy 6.0',
    short: '5.3 to złoty środek, 6.0 do ciężkiej pracy, 4.8 gdy cena i lekkość wygrywają.',
    graphic: 'komora',
    sections: [
      { heading: 'Trzy truckowe przykłady Gen III', body: [
        '4.8 LR4: 255 KM w 1999 i 270–285 KM w latach 2000–2007. 5.3 LM7: 270–295 KM i 315–335 lb·ft. 6.0: LQ4 zależnie od rocznika/zastosowania oraz LQ9 345 KM / 380 lb·ft. To moce fabryczne dawcy, nie obietnica po swapie — wydech, kalibracja i stan silnika zmieniają wynik.',
        'W praktyce forum i zestawienia swapowe najczęściej polecają kompletne 5.3 z trucka/SUV: osprzęt truck, wiązka i PCM pasują do GMT400 najprościej. 6.0 ma sens w Suburbanie/Tahoe do holowania, ale częściej ciągnie za sobą 4L80-E, chłodzenie i budżet. Gen IV (58x, często AFM/VVT i elektroniczna przepustnica) daje nowszy silnik kosztem bardziej złożonej elektroniki.',
      ] },
    ],
    links: [L.silniki, L.rpo, L.vin, L.gdzie],
    answers: [
      { label: 'Identyfikacja dawcy krok po kroku', next: 'T2' },
      { label: 'Przykład: budżetowe 5.3', next: 'R1' },
      { label: 'Przykład: 6.0 do holowania', next: 'R2' },
      { label: 'Przykład: 4.8 / Gen IV świadomie', next: 'R3' },
    ],
    sources: [JEGS, GAINS, FORUM],
  },
  A3: {
    id: 'A3', kind: 'question', title: 'Skrzynia i napęd — zostaje czy od dawcy',
    short: 'Rocznik skrzyni i flexplate rozstrzygają, czy to skręcanie czy adaptacja.',
    graphic: 'naped',
    sections: [
      { heading: 'Zasada roczników', body: [
        'Według zestawienia GAINS (za PSI) tylko 4L60-E od 1996 współpracują elektronicznie ze sterownikami Gen III, a skrzynie od 1999, które fabrycznie pracowały z LS, skręcają się najprościej. Forum dopuszcza adaptację 4L60-E 1996–2000 po Vortecu, ale z właściwym flexplate i spacerem oraz możliwym dopasowaniem otworów konwertera.',
        '4L80-E to wybór do ciężkiego auta i holowania, lecz dłuższa skrzynia rusza belkę, wał i pozycję silnika. Manuale NV3500/NV4500 da się połączyć z LS częściami truckowymi. Przy 4x4 dochodzi reduktor, przedni wał i sygnał prędkości — nie zostawiaj tego na koniec.',
      ] },
    ],
    links: [L.skrzynia, L.karta60, L.karta80, L.naped, L.drac],
    answers: [
      { label: 'Flexplate, spacer, konwerter, wał', next: 'T3' },
      { label: 'Zostaje moja 4L60-E — przykład', next: 'R1' },
      { label: '6.0 + 4L80-E — przykład', next: 'R2' },
    ],
    sources: [GAINS, FORUM],
  },
  A4: {
    id: 'A4', kind: 'question', title: 'Mechanika — mocowania, miska i pozycja silnika',
    short: 'Adaptery na fabryczne poduszki, ale pozycję ustala osprzęt, miska i skrzynia.',
    graphic: 'komora',
    sections: [
      { heading: 'Adaptery zamiast nowych mocowań ramy', body: [
        'Typowa droga to płyty adaptacyjne na fabryczne poduszki clamshell: Dirty Dingo DD-2550C dla 2WD i DD-2575-4 dla 4WD. Regulacja przód–tył pozwala zostawić skrzynię w fabrycznym miejscu albo zmieścić dłuższą skrzynię, ale każde przesunięcie rusza wał, wydech, chłodnicę i klimę.',
        'Miska truck dawcy przy fabrycznej wysokości często wystarcza; przy obniżeniu albo terenie forum poleca niższą miskę F-body GM 19212593 albo Holley 302-1. Przy 4WD o wszystkim decyduje luz do przedniego dyferencjału w całym zakresie pracy zawieszenia — tego nie rozstrzyga katalog, tylko przymiarka.',
      ] },
    ],
    links: [L.naped, L.zamiennosc, L.momenty, L.gdzie],
    answers: [
      { label: 'Ustawienie zespołu krok po kroku', next: 'T4' },
      { label: 'Mechanika domknięta — finał montażu', next: 'R6' },
    ],
    sources: [FORUM, GAINS],
  },
  A5: {
    id: 'A5', kind: 'question', title: 'Elektryka — wiązka, PCM i zegary',
    short: 'Generacja silnika, wiązki i sterownika musi się zgadzać. Zegary to osobny projekt.',
    graphic: 'wiazka',
    sections: [
      { heading: 'Trzy drogi wiązki', body: [
        'Droga pierwsza: kompletna wiązka i PCM dawcy, przerobione na standalone przez specjalistę. Druga: gotowa wiązka swapowa pod konkretny silnik/skrzynię. Trzecia: samodzielna przeróbka wiązki dawcy z manualem dawcy i schematami GMT400. Bez manuala dawcy nie zgaduj pinów — ten przewodnik celowo nie publikuje pinoutu.',
        'Kalibracja musi odpowiadać silnikowi, skrzyni, przełożeniu mostu i rozmiarowi opon. Immobilizer dawcy i funkcje, których w GMT400 nie ma, rozwiązuje tuner w ramach legalnej kalibracji; usuwanie wyposażenia emisyjnego to osobny temat prawny i techniczny, nie „drobiazg w programie”. Zegary, kontrolki, tempomat, ABS i sygnał prędkości domykasz osobno.',
      ] },
    ],
    links: [L.pcm, L.drac, L.kody, L.diagnoza],
    answers: [
      { label: 'Wiązka i kalibracja krok po kroku', next: 'T5' },
      { label: 'Zegary, VSS i DRAC', next: 'T6' },
      { label: 'Elektryka domknięta — pierwszy start', next: 'R7' },
    ],
    sources: [GAINS, FORUM],
  },
  A6: {
    id: 'A6', kind: 'question', title: 'Paliwo, chłodzenie, wydech i klimatyzacja',
    short: 'Cztery układy, które zamieniają „silnik wisi” w auto do jazdy.',
    graphic: 'paliwo',
    sections: [
      { heading: 'Każdy układ ma własną bramkę', body: [
        'Paliwo: ok. 58 psi na listwie i wydajność pompy pod moc. Chłodzenie: chłodnica, wentylator i obowiązkowe odpowietrzenie głowic (steam port) — nie wolno go zaślepić. Wydech: kolektory fabryczne LS często wystarczą, long tube dają moc kosztem miejsca i hałasu; katalizatory i sondy planuj jak układ, nie dodatek. Klima: niska sprężarka LS zwykle koliduje z ramą GMT400, więc praktyka to uchwyty pod fabryczną sprężarkę R4/Sanden albo cięcie ramy, którego nie polecamy jako pierwszej drogi.',
      ] },
    ],
    links: [L.paliwo, L.chlodzenie, L.hvac, L.pojemnosci],
    answers: [
      { label: 'Paliwo 58 psi krok po kroku', next: 'T7' },
      { label: 'Chłodzenie i steam port', next: 'T8' },
      { label: 'Wydech i katalizatory', next: 'T9' },
      { label: 'Osprzęt i klimatyzacja', next: 'T11' },
    ],
    sources: [FORUM, GAINS, GM99],
  },
  A7: {
    id: 'A7', kind: 'question', title: 'Koszty i formalności w Polsce',
    short: 'Budżet całkowity i papiery przed zakupem dawcy, nie po pierwszym starcie.',
    sections: [
      { heading: 'Dwie liczby, które trzeba znać przed zakupem', body: [
        'Kosztorys amerykański dla kompletnego swapu ze skrzynią i napędem podaje 5 000–15 000 USD, a większość buildów hobbystycznych 8 000–12 000 USD. Po kursie NBP 4,1542 zł z 23.12.2026 to ok. 20 800–62 300 zł — bez transportu części do Polski, cła, VAT, polskiej robocizny i formalności. Budżet „sam silnik za kilka tysięcy” nie jest budżetem swapu.',
        'Formalnie wymiana silnika na jednostkę o innej pojemności lub mocy zmienia dane w dowodzie rejestracyjnym. Ogólna ścieżka opisana w źródle to dodatkowe badanie techniczne po zmianach konstrukcyjnych, potem zgłoszenie staroście do 30 dni i nowy dowód. To informacja ogólna, nie porada prawna — konkrety potwierdź na stacji kontroli pojazdów przed zakupem.',
      ] },
    ],
    links: [L.gdzie, L.zamiennosc, L.vin],
    answers: [
      { label: 'Budżet pozycja po pozycji', next: 'T1' },
      { label: 'Formalności PL krok po kroku', next: 'T10' },
      { label: 'Nie domyka się — stop przed zakupem', next: 'R9' },
    ],
    sources: [COST, NBP, PL],
  },
  I1: {
    id: 'I1', kind: 'info', title: 'Słownik — Gen III/IV, 24x/58x, DBC/DBW, AFM/VVT',
    short: 'Pięć skrótów, które decydują, czy części dawcy do siebie pasują.',
    sections: [
      { heading: 'Generacja to nie tylko rocznik', body: [
        'Gen III truck (np. LR4, LM7, LQ4) używa koła korbowego 24x i czujnika wałka z tyłu bloku. Gen IV używa 58x i czujnika z przodu. Sterownik i wiązka muszą widzieć ten sam sygnał; konwertery sygnału istnieją, ale to dodatkowy element i koszt, nie zamiennik dobrego doboru dawcy.',
        'DBC to przepustnica na linkę, DBW elektroniczna z pedałem i modułem TAC w starszych układach. AFM wyłącza cylindry, VVT zmienia fazy rozrządu — oba systemy muszą być obsłużone w kalibracji albo świadomie usunięte mechanicznie przez specjalistę. Dla pierwszego swapu najprostszy jest kompletny Gen III truck bez AFM.',
      ], bullets: ['24x = Gen III, 58x = Gen IV — sprawdź przed zakupem wiązki.', 'DBW wymaga pedału i wiązki z tego samego układu.', 'AFM/VVT: obsługa w kalibracji albo świadoma decyzja mechaniczna.'] },
    ],
    links: [L.pcm, L.kody, L.silniki],
    answers: [
      { label: 'Rozumiem — identyfikuję dawcę', next: 'T2' },
      { label: 'Wracam do wyboru silnika', next: 'A2' },
    ],
    sources: [GAINS, JEGS, FORUM],
  },
  T1: {
    id: 'T1', kind: 'check', title: 'Budżet swapu pozycja po pozycji',
    short: 'Silnik, skrzynia, wiązka, paliwo, chłodzenie, wydech, drobiazgi i rezerwa.',
    sections: [
      { heading: 'Przedziały ze źródła amerykańskiego', body: [
        'Kosztorys Nashville Performance podaje m.in.: używane 5.3 500–1 500 USD, 6.0 1 500–3 500 USD, skrzynie automatyczne używane od ok. 600 USD, wiązka standalone 300–800 USD, kalibracja fabrycznego ECU 200–600 USD, paliwo 200–600 USD, chłodzenie i wydech 500–1 500 USD, mocowania i uchwyty 300–1 000 USD, wał 350–800 USD. Całość 5 000–15 000 USD.',
        'Przeliczenie na złote kursem NBP 4,1542 zł daje ok. 20 800–62 300 zł, ale to tylko arytmetyka. W Polsce dolicz transport, cło i VAT od części spoza UE, dostępność dawców, robociznę warsztatu, strojenie, badanie techniczne i rezerwę na niespodzianki. Ceny polskich dawców nie były zweryfikowane w tej sesji — nie traktuj przedziału USD jako oferty.',
      ], steps: ['Spisz pozycje: dawca, skrzynia, mocowania/miska, wiązka/kalibracja, paliwo, chłodzenie, wydech, klima, wał, płyny i uszczelki.', 'Do każdej pozycji dopisz źródło ceny i koszt dostawy do Polski.', 'Dodaj rezerwę min. 10% i koszt formalności.', 'Jeśli budżet domyka się tylko przy zerowej rezerwie — to nie jest budżet.'] },
    ],
    links: [L.gdzie, L.zamiennosc],
    answers: [
      { label: 'Budżet domknięty — kupuję dawcę', next: 'R5' },
      { label: 'Budżet się nie domyka', next: 'R9' },
      { label: 'Formalności przed zakupem', next: 'T10' },
    ],
    sources: [COST, NBP],
  },
  T2: {
    id: 'T2', kind: 'check', title: 'Identyfikacja dawcy — RPO, generacja, kompletność',
    short: 'Kod silnika, 24x/58x, przepustnica, wiązka, PCM i osprzęt z jednego auta.',
    sections: [
      { heading: 'Co musi być wiadomo przed zapłatą', body: [
        'Ustal kod RPO silnika (LR4, LM7, L59, LQ4, LQ9 albo Gen IV), rocznik i auto dawcy, generację elektroniki 24x/58x, typ przepustnicy DBC/DBW oraz obecność AFM/VVT. Sam napis „5.3 LS” na ogłoszeniu nie identyfikuje silnika — 5.3 występuje w Gen III i Gen IV, z różną elektroniką.',
        'Najbezpieczniejszy zakup to kompletny pullout: silnik z osprzętem truck, wiązka, PCM, pedał przy DBW, flexplate i najlepiej skrzynia z tego samego auta. Goły słupek dokupywany po kawałku zwykle kosztuje więcej niż komplet, co podkreśla też kosztorys źródłowy.',
      ], steps: ['Zdjęcie tabliczki/kodu silnika i VIN dawcy, dokumenty zakupu do formalności.', 'Kompresja lub przynajmniej obrót wałem i oględziny oleju/płynu.', 'Lista braków: wiązka, PCM, osprzęt, kolektory, miska, flexplate, pedał DBW.', 'Potwierdź 24x/58x i DBC/DBW z dokumentacją, nie z koloru wtyczek.'] },
    ],
    links: [L.rpo, L.vin, L.silniki, L.gdzie],
    partIds: ['mocowania-2wd', 'mocowania-4wd'],
    answers: [
      { label: 'Dawca kompletny — checklista zakupu', next: 'R5' },
      { label: 'Dawca niepewny — stop', next: 'R9' },
    ],
    sources: [JEGS, GAINS, COST],
  },
  T3: {
    id: 'T3', kind: 'check', title: 'Skrzynia — flexplate, spacer, konwerter i wał',
    short: 'Najdroższe pomyłki swapu dzieją się między wałem korbowym a konwerterem.',
    graphic: 'naped',
    sections: [
      { heading: 'Trzy układy, trzy zestawy części', body: [
        'Skrzynia LS od dawcy (np. 4L60-E 1999+): fabryczny wklęsły flexplate 4.8/5.3 i krótkie śruby, bez spaceru. Starsza 4L60-E po Vortecu 1996–2000: forum opisuje wklęsły flexplate ze spacerem na zewnątrz, między flexplate a konwerterem, i możliwe dopasowanie otworów. 4L80-E/TH400: płaski flexplate 6.0, spacer GM 12563532 między wałem a flexplate i dłuższe śruby, albo flexplate adaptacyjny ATP Z-270.',
        'Nigdy nie dociągaj skrzyni do silnika śrubami obudowy. Zespół ma zejść się ręcznie, a luz konwertera do flexplate sprawdzasz przed skręceniem — forum podaje maks. 3/16 cala i podkładki przy większym luzie. Po ustawieniu silnika i skrzyni zmierz wał i kąty przegubów; przesunięcie zespołu zmienia obie wartości.',
      ], bullets: ['Manual truck: koło NFW1050 i sprzęgło truck, np. LuK 04-201 wg forum.', '6L80/6L90 to osobny projekt: sterowanie, sygnały PRNDL/NSS i wał.', 'Przy 4x4 sprawdź wejście reduktora i przedni wał przed zakupem skrzyni.'] },
    ],
    links: [L.skrzynia, L.karta60, L.karta80, L.naped],
    partIds: ['spacer-walu', 'flexplate-atp', 'kolo-zamachowe', 'sprzeglo-luk'],
    answers: [
      { label: 'Zespół skręcony na stole — montaż', next: 'R6' },
      { label: 'Wracam do wyboru skrzyni', next: 'A3' },
    ],
    sources: [FORUM, GAINS],
  },
  T4: {
    id: 'T4', kind: 'check', title: 'Pozycja silnika — mocowania, miska, osprzęt',
    short: 'Przymiarka z osprzętem i skrzynią, zanim cokolwiek przykręcisz na stałe.',
    graphic: 'komora',
    sections: [
      { heading: 'Kolejność przymiarki', body: [
        'Zawieś silnik z pełnym osprzętem truck i skrzynią, ustaw na adapterach i sprawdź jednocześnie: miskę nad belką/przednim mostem, sprężarkę klimy przy ramie, alternator i pompę wspomagania, kolektory przy ramie i kolumnie kierowniczej, wentylator przy chłodnicy oraz tunel skrzyni. GAINS ostrzega, że niska sprężarka truck potrafi wymusić przesunięcie silnika w przód w 2WD.',
        'Rozbieżność źródeł oznaczamy wprost: GAINS opisuje regulację mocowań do 2,5 cala w przód i 0,5 cala w tył, forum opisuje kierunki względem pozycji skrzyni odwrotnie. Nie rozstrzygamy tego z biurka — pozycję ustala przymiarka na Twoim aucie i zachowanie skrzyni/wału.',
      ], steps: ['Silnik + skrzynia razem, na żurawiu, auto na podstawkach.', 'Sprawdź miskę, klimę, kolektory, chłodnicę i tunel w jednej przymiarce.', 'Zaznacz pozycję adapterów, dopiero potem dokręcaj.', 'Zmierz wał po ustawieniu, nie przed.'] },
    ],
    links: [L.naped, L.hvac, L.chlodzenie, L.momenty],
    partIds: ['mocowania-2wd', 'mocowania-4wd', 'miska-holley', 'miska-fbody'],
    answers: [
      { label: 'Pozycja ustalona — finał mechaniki', next: 'R6' },
      { label: 'Klima nie mieści się', next: 'T11' },
    ],
    sources: [GAINS, FORUM],
  },
  T5: {
    id: 'T5', kind: 'check', title: 'Wiązka i kalibracja — bez zgadywania pinów',
    short: 'Manual dawcy albo specjalista od wiązek. Trzeciej bezpiecznej drogi nie ma.',
    graphic: 'wiazka',
    sections: [
      { heading: 'Bramka bezpieczeństwa elektryki', body: [
        'W tej sesji nie mieliśmy manuala GM dawcy, więc przewodnik nie publikuje tabeli pinów wiązki LS. Bezpieczne drogi są trzy: gotowa wiązka swapowa pod Twój silnik i skrzynię, przeróbka wiązki dawcy przez specjalistę albo własna praca z manualem dawcy i schematami GMT400, obwód po obwodzie.',
        'Kalibracja PCM musi znać silnik, skrzynię, przełożenie mostu, rozmiar opon i typ przepustnicy. Immobilizer dawcy rozwiązuje tuner; funkcje emisyjne i ich usuwanie to temat legalności i badania technicznego, nie obietnica z ogłoszenia. Po pierwszym starcie skanuj kody i dane na żywo, zamiast zgadywać z dźwięku.',
      ], bullets: ['Zasilania i masy najpierw, sygnały potem.', 'Przekaźniki pompy i wentylatorów na osobnych, bezpiecznikowanych obwodach.', 'Każdy nieużywany przewód izoluj i opisuj, nie ucinaj „na zapas”.'] },
    ],
    links: [L.pcm, L.kody, L.diagnoza, L.drac],
    answers: [
      { label: 'Zegary i sygnał prędkości', next: 'T6' },
      { label: 'Elektryka gotowa — pierwszy start', next: 'R7' },
    ],
    sources: [GAINS, FORUM],
  },
  T6: {
    id: 'T6', kind: 'check', title: 'Zegary, VSS i DRAC — licznik ma mówić prawdę',
    short: 'Prędkość, obroty, temperatura i ciśnienie oleju domykasz osobno od PCM.',
    graphic: 'wiazka',
    sections: [
      { heading: 'Sygnał prędkości to nie jeden przewód', body: [
        'W GMT400 sygnał prędkości zasila licznik, sterownik, tempomat i ABS, a droga sygnału zależy od rocznika: wczesne auta mają bufor DRAC w zestawie wskaźników, późniejsze osobny moduł. GAINS ostrzega, że usunięcie bufora potrafi zabić tempomat i tylny ABS, a zły podział impulsów daje licznik pokazujący połowę prędkości. Kalibracja licznika i kalibracja PCM to dwie osobne rzeczy.',
        'Temperatura i ciśnienie oleju: forum używa 3-przewodowego czujnika LS1 ACDelco 12551708 dla PCM i wskaźnika, z zastrzeżeniem zaniżonego wskazania, albo adaptera pod fabryczny czujnik ciśnienia oleju GMT400. Po starcie porównaj wskazania z danymi PCM i manometrem, zamiast ufać samej wskazówce.',
      ] },
    ],
    links: [L.drac, L.pcm, L.kody, L.diagnoza],
    partIds: ['czujnik-temp'],
    answers: [
      { label: 'Licznik skalibrowany — odbiór', next: 'R8' },
      { label: 'Wracam do wiązki', next: 'T5' },
    ],
    sources: [GAINS, FORUM],
  },
  T7: {
    id: 'T7', kind: 'check', title: 'Paliwo — 58 psi, pompa i regulator do listwy',
    short: 'TBI nie wystarczy, Vortec jest blisko, ale regulator dobierasz do dawcy.',
    graphic: 'paliwo',
    sections: [
      { heading: 'Ciśnienie i wydajność, nie tylko ciśnienie', body: [
        'LS potrzebuje ok. 58 psi na listwie. Forum wprost mówi, że pompa TBI 1988–1995 tego nie da, a fabryczna pompa Vortec 1996–2000 ciśnieniowo wystarczy do umiarkowanej mocy. Manual GM 1999 potwierdza zakres Vorteca: 415–455 kPa, czyli 60–66 psi przy pracującej pompie.',
        'Listwa z powrotem (wczesny Gen III) adaptuje się najprościej do fabrycznych przewodów GMT400. Listwa bez powrotu wymaga regulatora, w praktyce często filtra-regulatora typu Corvette blisko listwy. Pompa ACDelco EP381 to budżetowa opcja forumowa do umiarkowanych buildów; mocniejsze projekty idą w pompy o większej wydajności i grubsze zasilanie pompy. Ciśnienie mierz manometrem na listwie, pod obciążeniem też.',
      ], bullets: ['Przewody i złącza tylko w klasie EFI, z dala od wydechu.', 'Odciąż ciśnienie przed rozpinaniem układu.', 'Kosz/zespół nadawczy 1998–2000 różni się od wcześniejszych — sprawdź rocznik.'] },
    ],
    links: [L.paliwo, L.kody, L.gdzie],
    partIds: ['pompa-ep381', 'pompa-walbro', 'filtr-regulator'],
    answers: [
      { label: 'Paliwo domknięte — pierwszy start', next: 'R7' },
      { label: 'Chłodzenie następne', next: 'T8' },
    ],
    sources: [FORUM, GAINS, GM99],
  },
  T8: {
    id: 'T8', kind: 'check', title: 'Chłodzenie — chłodnica, wentylator, steam port',
    short: 'Odpowietrzenie głowic nie jest opcją. Wentylator dobierasz do pozycji silnika.',
    sections: [
      { heading: 'Steam port i przepływ powietrza', body: [
        'Mały przewód odpowietrzający z góry głowic (steam port) musi wracać do układu chłodzenia — forum podkreśla, że nie wolno go zaślepić. Praktyczne drogi to trójnik w górnym wężu chłodnicy albo przyłącze w pompie wody/chłodnicy, wykonane tak, by powietrze miało dokąd uciec.',
        'Fabryczna chłodnica GMT400 w dobrym stanie często zostaje, ale wentylator mechaniczny, elektryczny z dawcy i aftermarket mają różne wymagania miejsca i sterowania. PCM LS potrafi sterować wentylatorami przez przekaźniki. Pozycja silnika przesunięta w przód zjada luz do chłodnicy — sprawdź to na przymiarce, nie po zakupie wentylatora.',
      ] },
    ],
    links: [L.chlodzenie, L.pojemnosci, L.diagnoza],
    answers: [
      { label: 'Chłodzenie domknięte — start', next: 'R7' },
      { label: 'Wydech następny', next: 'T9' },
    ],
    sources: [FORUM, GAINS],
  },
  T9: {
    id: 'T9', kind: 'check', title: 'Wydech — kolektory, katalizatory, sondy',
    short: 'Fabryczne kolektory LS często wystarczą. Long tube to decyzja, nie obowiązek.',
    sections: [
      { heading: 'Przepływ kontra miejsce i legalność', body: [
        'Forum ocenia fabryczne kolektory LS jako dobrze płynące i nie poleca krótkich kolektorów aftermarket jako automatycznego upgradeu; long tube mają sens przy celu mocowym i miejscu w komorze. Dla 4x4 na fabrycznej wysokości forum wymienia Pacesetter 70-2265 i wersje 1 7/8 cala, dla obniżonego 2WD inne kolektory i inną pozycję silnika.',
        'Katalizatory, sondy lambda i osłony termiczne planuj razem z kolektorami i pozycją silnika. Usunięcie katalizatorów albo sond to nie „etap swapu”, tylko decyzja o legalności i badaniu technicznym. Sprawdź luz do rozrusznika, kolumny kierowniczej, przedniego wału 4x4 i przewodów paliwa.',
      ] },
    ],
    links: [L.kody, L.diagnoza, L.gdzie],
    partIds: ['kolektory-pacesetter'],
    answers: [
      { label: 'Wydech domknięty — odbiór', next: 'R8' },
      { label: 'Osprzęt i klima', next: 'T11' },
    ],
    sources: [FORUM, GAINS],
  },
  T10: {
    id: 'T10', kind: 'check', title: 'Formalności w Polsce — badanie, dowód, ubezpieczyciel',
    short: 'Informacja ogólna, nie porada prawna. Stacja kontroli przed zakupem dawcy.',
    sections: [
      { heading: 'Ścieżka opisana w źródle (stan 20.12.2026)', body: [
        'Wymiana silnika na jednostkę o innej pojemności lub mocy niż w dowodzie rejestracyjnym należy do zmian powodujących zmianę danych w dowodzie. Źródło wskazuje dodatkowe badanie techniczne po zmianach konstrukcyjnych na podstawie art. 81 ust. 11 pkt 3 Prawa o ruchu drogowym, a potem zawiadomienie starosty do 30 dni na podstawie art. 78 ust. 2 pkt 2 i wymianę dowodu.',
        'Na stację warto zabrać dowód rejestracyjny, dokumenty zakupu silnika i zespołów, dane techniczne nowego silnika oraz fakturę warsztatu, jeśli montaż robi warsztat. Opinia rzeczoznawcy może być wymagana, gdy diagnosta ma trudność z ustaleniem parametrów — przy swapie z innego modelu źródło mówi, że stacje proszą o nią w praktyce. Opłaty SKP dla auta osobowego źródło podaje jako 149 zł + 125 zł = 274 zł, nowy dowód 54 zł plus opłata ewidencyjna; rzeczoznawca to stawka rynkowa.',
      ], bullets: ['Rozmowa ze stacją przed zakupem dawcy jest tańsza niż niespodzianka po montażu.', 'Poinformuj ubezpieczyciela o zmianie silnika/mocy — warunki polisy mogą się zmienić.', 'To informacja ogólna, nie porada prawna; przepisy i cenniki sprawdź na dzień badania.'] },
    ],
    links: [L.vin, L.rpo, L.gdzie],
    answers: [
      { label: 'Formalności jasne — finał i odbiór', next: 'R8' },
      { label: 'Formalności blokują projekt', next: 'R9' },
    ],
    sources: [PL],
  },
  T11: {
    id: 'T11', kind: 'check', title: 'Osprzęt i klimatyzacja — sprężarka, pasek, wspomaganie',
    short: 'Niska sprężarka LS zwykle nie mieści się przy ramie. Uchwyty pod fabryczną klimę.',
    sections: [
      { heading: 'Klima GMT400 na silniku LS', body: [
        'Forum opisuje dwie praktyczne drogi: auta 1988–1995 zostawiają sprężarkę R4 na uchwycie ICT Billet 551585X-3 i dorabiają przewody, auta 1996–2000 zostawiają Sandena na uchwycie ICT Billet 551127-3 i zwykle fabryczne przewody. Niska fabryczna sprężarka LS wymagałaby cięcia i wzmacniania ramy — forum świadomie tego nie opisuje jako drogi domowej.',
        'Uchwyty osprzętu dobieraj jako zestaw: sprężarka, alternator, pompa wspomagania i długość paska zależą od siebie. Pozycja silnika i kolektory potrafią kolidować z uchwytami, więc klima wchodzi w przymiarkę razem z silnikiem, nie po niej.',
      ] },
    ],
    links: [L.hvac, L.chlodzenie, L.gdzie],
    partIds: ['uchwyt-r4', 'uchwyt-sanden'],
    answers: [
      { label: 'Osprzęt domknięty — montaż', next: 'R6' },
      { label: 'Wracam do pozycji silnika', next: 'T4' },
    ],
    sources: [FORUM, GAINS],
  },
  R1: {
    id: 'R1', kind: 'solution', title: 'Przykład: budżetowe 5.3 Gen III i własna 4L60-E',
    short: 'Kompletne 5.3 truck, skrzynia 1996+ po adaptacji, fabryczne kolektory.',
    graphic: 'komora',
    sections: [
      { heading: 'Zestaw, który najczęściej domyka budżet', body: [
        'Dawca: kompletne 5.3 LM7/L59 Gen III z osprzętem truck, wiązką i PCM. Skrzynia: własna 4L60-E 1996–2000 po sprawdzeniu stanu, z flexplate i spacerem dobranym do rocznika, albo skrzynia LS od dawcy, jeśli budżet pozwala. Mocowania adapterowe, miska po przymiarce, paliwo 58 psi pompą w klasie EP381 przy umiarkowanej mocy, fabryczne kolektory LS i katalizatory.',
        'To przykład planu, nie gwarancja kosztu. Budżet licz pozycjami z węzła T1 i formalnościami z T10; w Polsce transport i dostępność dawcy potrafią przesunąć wynik bardziej niż wybór kolektorów.',
      ] },
    ],
    links: [L.skrzynia, L.paliwo, L.gdzie, L.kody],
    partIds: ['mocowania-2wd', 'mocowania-4wd', 'pompa-ep381'],
    answers: [{ label: 'Checklista zakupu dawcy', next: 'R5' }, { label: 'Formalności PL', next: 'T10' }],
    sources: [FORUM, GAINS, COST],
  },
  R2: {
    id: 'R2', kind: 'solution', title: 'Przykład: 6.0 i 4L80-E do ciężkiego auta',
    short: 'Moment do holowania kosztem skrzyni, wału, chłodzenia i budżetu.',
    graphic: 'naped',
    sections: [
      { heading: 'Zestaw do Suburbana, Tahoe i holowania', body: [
        'Dawca: 6.0 LQ4/LQ9 Gen III kompletny, skrzynia 4L80-E z płaskim flexplate, spacerem GM 12563532 i dłuższymi śrubami albo flexplate ATP Z-270. Do tego belka skrzyni, wał po pomiarze, chłodnica skrzyni, paliwo z zapasem wydajności i hamulce/most w stanie adekwatnym do momentu.',
        'Nie kupuj samego 6.0 „bo mocniejsze”, jeśli reszta budżetu kończy się na silniku. W tym zestawie skrzynia i chłodzenie są częścią silnika, nie dodatkami.',
      ] },
    ],
    links: [L.karta80, L.skrzynia, L.chlodzenie, L.naped],
    partIds: ['spacer-walu', 'flexplate-atp', 'pompa-walbro'],
    answers: [{ label: 'Checklista zakupu dawcy', next: 'R5' }, { label: 'Budżet pozycjami', next: 'T1' }],
    sources: [FORUM, JEGS, COST],
  },
  R3: {
    id: 'R3', kind: 'solution', title: 'Przykład: 4.8 albo Gen IV — świadomie, nie przypadkiem',
    short: '4.8 gdy cena wygrywa. Gen IV tylko z kompletną elektroniką 58x.',
    sections: [
      { heading: 'Dwa różne powody, dwa różne ryzyka', body: [
        '4.8 LR4 ma sens, gdy kompletny dawca jest wyraźnie tańszy od 5.3, a cel to sprawne daily, nie holowanie na granicy. Różnica momentu do 5.3 jest odczuwalna w ciężkim GMT400, więc nie kupuj 4.8 tylko dlatego, że ogłoszenie nazywa go „LS”.',
        'Gen IV 5.3/6.0 daje nowszy silnik, ale 58x, często DBW oraz AFM/VVT wymagają kompletnej wiązki, sterownika, pedału i kalibracji obsługującej te systemy. Mieszanie Gen IV silnika z Gen III elektroniką bez konwertera i planu to droga do auta, które kręci, ale nie odpala.',
      ] },
    ],
    links: [L.silniki, L.pcm, L.kody],
    answers: [{ label: 'Identyfikacja dawcy', next: 'T2' }, { label: 'Słownik generacji', next: 'I1' }],
    sources: [JEGS, GAINS],
  },
  R4: {
    id: 'R4', kind: 'solution', title: 'Alternatywa: zostaje Vortec, ewentualnie PCM 0411',
    short: 'Zdrowy L31 i dobra diagnoza bywają lepszą decyzją niż swap.',
    sections: [
      { heading: 'Kiedy nie robić LS swapu', body: [
        'Jeśli Vortec ma dobrą kompresję, nie bierze oleju w nadmiarze, a problemem są osprzęt, paliwo CSFI, zapłon albo sterownik, naprawa bazy i ewentualny swap PCM 0411 dadzą sprawne auto bez zmiany silnika w dowodzie i bez projektu na tygodnie. LS swap nie jest lekarstwem na nieznaną usterkę.',
        'Wróć do LS, gdy silnik jest do remontu, cel mocowy jest jasny, a budżet całkowity i formalności są domknięte przed zakupem dawcy.',
      ] },
    ],
    links: [L.l31, L.pcm, L.paliwo, L.diagnoza, L.kody],
    answers: [{ label: 'Diagnoza objawów', next: 'A1' }, { label: 'Jednak LS — budżet', next: 'T1' }],
    sources: [FORUM, COST],
  },
  R5: {
    id: 'R5', kind: 'solution', title: 'Checklista zakupu kompletnego dawcy',
    short: 'Dokumenty, kompletność, generacja i stan — przed zapłatą, nie po.',
    sections: [
      { heading: 'Lista do odhaczenia przy dawcy', body: [
        'Kupujesz projekt, nie tylko silnik. Brak wiązki, PCM, osprzętu albo dokumentów potrafi kosztować więcej niż różnica ceny między dawcami.',
      ], steps: [
        'Kod silnika RPO, rocznik, VIN dawcy i dokument zakupu do formalności.',
        'Generacja 24x/58x, DBC/DBW, AFM/VVT — potwierdzone, nie zgadnięte.',
        'Komplet: osprzęt truck, wiązka, PCM, kolektory, flexplate, pedał DBW, skrzynia jeśli w planie.',
        'Stan: obrót wałem, olej, płyn, ślady przegrzania, kompresja jeśli możliwa.',
        'Transport i miejsce pracy: żuraw, stojak, podstawki, czas na przymiarki.',
      ] },
    ],
    links: [L.gdzie, L.vin, L.rpo, L.zamiennosc],
    partIds: ['mocowania-2wd', 'mocowania-4wd', 'miska-holley'],
    answers: [{ label: 'Dawca kupiony — pozycja silnika', next: 'T4' }, { label: 'Formalności przed montażem', next: 'T10' }],
    sources: [COST, GAINS, PL],
  },
  R6: {
    id: 'R6', kind: 'solution', title: 'Finał mechaniki — zespół ustawiony i skręcony',
    short: 'Pozycja, miska, skrzynia, wał i osprzęt sprawdzone w jednej przymiarce.',
    graphic: 'naped',
    sections: [
      { heading: 'Warunki zamknięcia mechaniki', body: [
        'Mechanika jest domknięta dopiero, gdy silnik siedzi na adapterach, miska ma luz w całym zakresie pracy zawieszenia, skrzynia i reduktor są podparte belką, wał ma zmierzoną długość i kąty, a kolektory, klima i chłodnica nie kolidują. Śruby flexplate i konwertera dokręcone momentem z dokumentacji, konwerter nie był dociągany śrubami obudowy.',
      ], bullets: ['Zdjęcia pozycji i luzów przed ostatecznym dokręceniem.', 'Płyny i filtry nowe, uszczelki osprzętu wymienione na stole.', 'Następny etap: paliwo, chłodzenie i elektryka przed pierwszym startem.'] },
    ],
    links: [L.momenty, L.pojemnosci, L.naped, L.chlodzenie],
    partIds: ['mocowania-2wd', 'mocowania-4wd', 'spacer-walu'],
    answers: [{ label: 'Paliwo i chłodzenie', next: 'T7' }, { label: 'Wiązka i kalibracja', next: 'T5' }],
    sources: [FORUM, GAINS],
  },
  R7: {
    id: 'R7', kind: 'solution', title: 'Pierwszy start — paliwo, chłodzenie, kody',
    short: 'Ciśnienie paliwa zmierzone, układ chłodzenia odpowietrzony, skaner podłączony.',
    graphic: 'wiazka',
    sections: [
      { heading: 'Kolejność pierwszego uruchomienia', body: [
        'Przed rozruchem: ciśnienie paliwa na listwie ok. 58 psi i brak wycieków przy pracującej pompie, olej i płyn chłodniczy na poziomie, steam port podłączony, masy i zasilania sprawdzone, skaner pokazuje obroty wału i temperaturę. Pierwszy start to test układów, nie jazda próbna.',
        'Po starcie: wycieki, ciśnienie oleju zweryfikowane niezależnie od wskazówki, temperatura i praca wentylatorów, kody błędów, korekty paliwa i sygnał prędkości. Dopiero potem krótka jazda i ponowna kontrola śrub, przewodów i temperatury skrzyni.',
      ] },
    ],
    links: [L.kody, L.diagnoza, L.paliwo, L.chlodzenie],
    partIds: ['pompa-ep381', 'czujnik-temp'],
    answers: [{ label: 'Zegary i licznik', next: 'T6' }, { label: 'Odbiór i formalności', next: 'R8' }],
    sources: [FORUM, GAINS, GM99],
  },
  R8: {
    id: 'R8', kind: 'solution', title: 'Odbiór drogowy i formalności — auto gotowe legalnie',
    short: 'Jazda próbna, temperatury, licznik, badanie i wpis w dowodzie.',
    sections: [
      { heading: 'Gotowe znaczy: jeździ, mierzy i ma papiery', body: [
        'Odbiór techniczny: temperatury silnika i skrzyni pod obciążeniem, ciśnienie paliwa pod obciążeniem, brak kodów, licznik zgodny z GPS, tempomat i ABS działające, klima i wspomaganie bez kolizji paska, wydech szczelny z katalizatorami i sondami w układzie.',
        'Odbiór formalny w Polsce: dodatkowe badanie po zmianach konstrukcyjnych, zgłoszenie staroście do 30 dni, nowy dowód z danymi silnika i informacja do ubezpieczyciela. Szczegóły i opłaty opisuje węzeł formalności; to informacja ogólna, nie porada prawna.',
      ] },
    ],
    links: [L.drac, L.kody, L.diagnoza, L.gdzie],
    answers: [{ label: 'Formalności krok po kroku', next: 'T10' }, { label: 'Wracam na start przewodnika', next: 'E0' }],
    sources: [PL, FORUM, GAINS],
  },
  R9: {
    id: 'R9', kind: 'solution', title: 'Stop przed zakupem — czego brakuje do projektu',
    short: 'Brak budżetu, dawcy albo ścieżki formalnej to powód, by nie kupować silnika.',
    sections: [
      { heading: 'Decyzja stop też jest wynikiem przewodnika', body: [
        'Nie kupuj dawcy, gdy budżet kończy się na silniku, dawca jest niekompletny albo nieidentyfikowalny, stacja kontroli nie widzi ścieżki wpisu, a auto bazowe wymaga najpierw ramy, hamulców i zawieszenia. Tani silnik kupiony przed planem zwykle staje się najdroższą częścią projektu.',
        'Bezpieczne następne kroki: diagnoza i naprawa Vorteca, rozmowa ze stacją kontroli, zebranie kompletnego dawcy z dokumentami albo odłożenie projektu do domknięcia budżetu całkowitego.',
      ] },
    ],
    links: [L.diagnoza, L.l31, L.pcm, L.gdzie],
    answers: [{ label: 'Alternatywa Vortec / PCM 0411', next: 'R4' }, { label: 'Budżet od nowa', next: 'T1' }],
    sources: [COST, PL, FORUM],
  },
};
