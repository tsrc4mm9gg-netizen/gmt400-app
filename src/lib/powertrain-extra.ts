// Uzupełnienia kart silników i skrzyń po audycie kompletności (18.12.2026):
// typowe usterki z opisem, parowanie silnik↔skrzynia, modele skrzyń, płyny/pojemności
// i momenty na karcie, znak silnika w VIN, FAQ specyficzne per karta.
// Źródła: manuale GM z folderu „Dokumenty GMT400” (rok/strona przy wartościach),
// gm-capacities.ts (wartości z dokumentów GM), forum gmt400.com — wyłącznie jako
// doświadczenie użytkowników (streszczenie + link, oznaczone wprost). Bez kopii tekstów GM.

import { CAPACITY_GROUPS, FLUID_SPECS, GM_DOCS, SERVICE_PARTS, type Cite } from './gm-capacities';
import { BODY_STYLES, type BodyStyle } from './body-styles';
import type { CardLink } from './powertrain-cards';

export type FaultNote = {
  title: string;
  symptom: string;
  cause: string;
  check: string;
  href: string;
  hrefLabel: string;
  /** Skąd opis: manual GM (rok/strona) albo forum (doświadczenie użytkowników). */
  sourceLabel: string;
  sourceUrl?: string;
};

const forum = (url: string): Pick<FaultNote, 'sourceLabel' | 'sourceUrl'> => ({
  sourceLabel: 'Doświadczenie użytkowników forum gmt400.com (streszczenie, nie źródło GM)',
  sourceUrl: url,
});
const gm = (label: string): Pick<FaultNote, 'sourceLabel'> => ({ sourceLabel: label });

// Wspólne zestawy usterek (własnymi słowami; szczegóły per karta niżej).
const tbiFaults: FaultNote[] = [
  {
    title: 'Moduł zapłonowy (ICM) w aparacie',
    symptom: 'Trudny rozruch, brak mocy, aż po całkowity brak iskry i brak impulsów wtryskiwaczy.',
    cause: 'Moduł w aparacie zapłonowym przegrzewa się i przestaje wysyłać sygnał obrotów do ECM — wtedy ECM nie włącza też pompy paliwa. Podobne objawy daje korozja cewki pickup i przewodów w aparacie.',
    check: 'Najpierw iskra i impulsy wtryskiwaczy przy kręceniu; tani zamiennik modułu potrafi paść po tygodniach — forum poleca jakość OE i wymianę razem z cewką.',
    href: '/diagnoza?objaw=nie-odpala&silnik=benzyna', hrefLabel: 'Diagnoza: nie odpala (benzyna)',
    ...forum('https://www.gmt400.com/threads/no-start-tbi-fuel-pressure-drops-to-zero-after-priming.53967/'),
  },
  {
    title: 'Pompa paliwa i niskie ciśnienie TBI',
    symptom: 'Gaśnięcie na biegu jałowym, szarpanie pod obciążeniem, czasem brak rozruchu bez kodów.',
    cause: 'TBI pracuje na niskim ciśnieniu (w wątkach ok. 11–13 psi) i nie ma zaworu zwrotnego — spadek ciśnienia do zera po primingu jest normalny, inaczej niż w Vortec. Pompa często kończy się w okolicy 160 tys. mil.',
    check: 'Mierz ciśnienie podczas kręcenia i pod obciążeniem, nie tylko na postoju. Pompa ma ruszyć przy rozruchu (przekaźnik ECM) oraz awaryjnie przez czujnik ciśnienia oleju.',
    href: '/diy/wymiana-pompy-paliwa', hrefLabel: 'DIY: wymiana pompy paliwa',
    ...forum('https://www.gmt400.com/threads/94-tbi-350-stalling-problem.11498/page-2'),
  },
  {
    title: 'Zawór EGR po wymianie szarpie',
    symptom: 'Szarpanie po wymianie zaworu EGR w TBI 1988–1995.',
    cause: 'Zawory EGR różnią się charakterystyką podciśnienia — zły typ daje objawy jak usterka, choć jest nowy.',
    check: 'Dobieraj zawór po numerze OE / roczniku i silniku, nie „na oko”; sprawdź też przewody podciśnienia.',
    href: '/diy/wymiana-zaworu-egr', hrefLabel: 'DIY: wymiana zaworu EGR',
    ...forum('https://www.gmt400.com/threads/1989-k1500-5-7-350-tbi-running-rich-and-pinging-after-engine-rebuild-losing-my-mind.61059/'),
  },
];

const vortecFaults: FaultNote[] = [
  {
    title: 'Uszczelka dolnego kolektora ssącego',
    symptom: 'Ubytek płynu chłodzącego (na zewnątrz albo do oleju), wypadanie zapłonów.',
    cause: 'Oryginalne uszczelki kolektora Vortec tracą szczelność; płyn miesza się z olejem albo ucieka na zewnątrz.',
    check: 'Szukaj śladów płynu przy kolektorze i „majonezu” pod korkiem oleju. Forum poleca uszczelki z metalowym rdzeniem (typ Fel-Pro PermaDryPlus); przy okazji sprawdź spider i aparat.',
    href: '/diy/wymiana-uszczelki-kolektora', hrefLabel: 'DIY: wymiana uszczelki kolektora',
    ...forum('https://www.gmt400.com/threads/97-tahoe-ls-4x4-help.56478/'),
  },
  {
    title: 'Spider SCPI — wycieki i zatkane zaworki poppet',
    symptom: 'Wypadanie zapłonów (P0300), zalewanie, trudny rozruch na ciepło.',
    cause: 'Centralny wtrysk z zaworkami poppet zatyka się i przecieka (regulator lub przewody) — paliwo trafia do kolektora, gdzie ma być tylko powietrze.',
    check: 'Przed wymianą spidera zmierz ciśnienie paliwa pod obciążeniem — umierająca pompa daje podobne kody. Standardowa modernizacja to konwersja na MPFI.',
    href: '/kody-obd/p0300', hrefLabel: 'Kod P0300 — wypadanie zapłonów',
    ...forum('https://www.gmt400.com/threads/performance-variance-on-different-start-ups.28459/page-4'),
  },
  {
    title: 'CMP retard po ruszeniu aparatu (P1345)',
    symptom: 'P1345, wypadanie zapłonów, słaba moc po wymianie aparatu/kolektora.',
    cause: 'W Vortec nie ustawia się zapłonu lampą — ustawia się offset czujnika wałka (CMP retard) na 0° ±2° przy obrotach co najmniej 1000–1200/min, odczyt ze skanera. Ten sam kod daje zużyte koło aparatu i rozciągnięty łańcuch.',
    check: 'Po każdej ingerencji w aparat sprawdź CMP retard skanerem; lampą stroboskopową tego nie ustawisz.',
    href: '/diagnoza?objaw=szarpie-gasnie&silnik=benzyna', hrefLabel: 'Diagnoza: szarpie, gaśnie (benzyna)',
    ...forum('https://www.gmt400.com/threads/timing-issue-please-help.4489/'),
  },
  {
    title: 'Kopułka, palec i plastikowy aparat',
    symptom: 'Nierówny bieg jałowy, wypadanie zapłonów, zwłaszcza w wilgoci.',
    cause: 'Vortec jest wrażliwy na jakość kopułki i palca; plastikowy korpus aparatu pęka przy uszach mocowania i wyrabia się tuleja.',
    check: 'Forum poleca kopułkę wentylowaną z mosiężnymi stykami; aluminiowy aparat to popularny zamiennik.',
    href: '/swiece', hrefLabel: 'Świece zapłonowe i przerwa',
    ...forum('https://www.gmt400.com/threads/engine-vibrate-only-at-idle.77846/'),
  },
];

const dieselFaults: FaultNote[] = [
  {
    title: 'Świece żarowe i rozruch na zimno',
    symptom: 'Długie kręcenie i dymienie na zimno, nierówna praca po odpaleniu.',
    cause: 'Zużyte świece żarowe albo ich sterowanie; złe świece potrafią deformować końcówki i utknąć w głowicy.',
    check: 'Sprawdź zasilanie i oporność świec, dobieraj właściwy typ do rocznika; dwa akumulatory wymieniaj parami.',
    href: '/diagnoza?objaw=nie-odpala&silnik=diesel', hrefLabel: 'Diagnoza: nie odpala (diesel)',
    ...forum('https://www.gmt400.com/threads/how-rare-is-my-diesel-suburban.38414/'),
  },
  {
    title: 'Pompa zasilająca (lift pump) i powietrze w paliwie',
    symptom: 'Gaśnięcie, szarpanie, brak rozruchu; objawy jak usterka pompy wtryskowej.',
    cause: 'Słaba lift pump albo zasysanie powietrza przez stare oringi i przewody. W rocznikach 1988–1995 zasilanie lift pumpa idzie przez czujnik ciśnienia oleju, którego styki się wypalają.',
    check: 'Najpierw ciśnienie/zasilanie lift pumpa i szczelność przewodów, dopiero potem pompa wtryskowa.',
    href: '/diagnoza?objaw=szarpie-gasnie&silnik=diesel', hrefLabel: 'Diagnoza: szarpie, gaśnie (diesel)',
    ...forum('https://www.gmt400.com/threads/pros-and-cons-on-6-5-diesel.22809/'),
  },
  {
    title: 'Damper harmoniczny, blok i głowice',
    symptom: 'Wibracje, pęknięcia bloku (mostki główne) i głowic, w skrajnym razie złamany wał.',
    cause: 'Zużyty damper (guma) przyspiesza uszkodzenia wału i bloku; przegrzewanie dokłada pęknięcia głowic i uszczelki pod głowicą.',
    check: 'Kontroluj/wymieniaj damper profilaktycznie; przy holowaniu pilnuj temperatury (wskaźniki EGT/boost to doświadczenie użytkowników, nie norma GM).',
    href: '/usterki', hrefLabel: 'Typowe usterki GMT400',
    ...forum('https://www.gmt400.com/threads/pros-and-cons-on-6-5-diesel.22809/'),
  },
];

export const ENGINE_FAULT_NOTES: Record<string, FaultNote[]> = {
  '4-3-v6-tbi-lb4': [
    ...tbiFaults,
    {
      title: 'Pomyłka wersji 4.3 (TBI vs CPI)',
      symptom: 'Złe części i błędna diagnostyka, np. szukanie czujnika wału, którego TBI nie ma.',
      cause: 'W pickupach pełnowymiarowych 4.3 występował jako TBI (8. znak VIN: Z); wersja CPI (VIN W) z lat 1992–1995 trafiała głównie do S10/Blazera.',
      check: 'Potwierdź RPO LB4 i znak VIN przed zakupem części zapłonu/wtrysku.',
      href: '/vin', hrefLabel: 'Dekoder VIN',
      ...forum('https://www.gmt400.com/threads/1994-4-3-tbi-issues.2466/page-2'),
    },
  ],
  '4-3-vortec-l35': [
    ...vortecFaults,
    {
      title: 'P0300 to nie zawsze spider',
      symptom: 'P0300, wysokie obroty jałowe, uboga mieszanka w L35 1998.',
      cause: 'W opisanym przypadku przyczyną była umierająca pompa paliwa, nie wtrysk; po pracach przy kolektorze winne bywają też masy.',
      check: 'Ciśnienie paliwa pod obciążeniem i masy przed wymianą spidera.',
      href: '/kody-obd/p0300', hrefLabel: 'Kod P0300 — wypadanie zapłonów',
      ...forum('https://www.gmt400.com/threads/4-3-vortec-dtc-codes-hesitation-issues.21124/'),
    },
  ],
  '5-0-v8-tbi-l03': tbiFaults,
  '5-0-vortec-l30': vortecFaults,
  '5-7-v8-tbi-l05': tbiFaults,
  '5-7-vortec-l31': [
    ...vortecFaults,
    {
      title: 'Przewody chłodnicy oleju i złączka nagrzewnicy',
      symptom: 'Wyciek oleju na zagniotach przewodów; nagły ubytek płynu po pęknięciu plastikowej złączki węża nagrzewnicy w kolektorze.',
      cause: 'Przewody olejowe ciekną na połączeniu guma/metal i potrafią opróżnić silnik; plastikowa złączka łamie się ze starości.',
      check: 'Oglądaj zagnioty przewodów przy każdej wymianie oleju; złączkę wymień na metalową (forum podaje Dorman 800-401 jako zamiennik — sprawdź po aucie).',
      href: '/diagnoza/zuzycie-oleju-wycieki', hrefLabel: 'Zużycie oleju i wycieki (wg GM)',
      ...forum('https://www.gmt400.com/threads/heater-hose-on-intake-manifold.71577/post-1484122'),
    },
    {
      title: 'Gazy w płynie to nie uszczelka kolektora',
      symptom: 'Spalanie płynu chłodzącego, gazy spalinowe w układzie chłodzenia.',
      cause: 'Sama uszczelka kolektora nie daje gazów w płynie — to uszczelka pod głowicą albo pęknięta głowica, co Vortecowi zdarza się po przegrzaniu.',
      check: 'Test na spaliny w płynie i próba sprężania; nie jeźdź dalej „na dolany płyn” — płyn zmywa olej z cylindrów.',
      href: '/diagnoza/halas-silnika', hrefLabel: 'Hałasy silnika i próba sprężania (wg GM)',
      ...forum('https://www.gmt400.com/threads/need-engine-advice-5-7l-330-000-miles.72564/'),
    },
  ],
  '7-4-v8-tbi-l19': tbiFaults,
  '7-4-vortec-l29': [
    {
      title: 'Wtryskiwacze, regulator i listwa paliwowa',
      symptom: 'Wypadanie zapłonów na jałowym, nierówna praca przy większym przebiegu.',
      cause: 'L29 ma normalne wtryskiwacze i listwę (bez spidera), ale oryginalne wtryskiwacze i regulator starzeją się; listwa jest krucha.',
      check: 'Ciśnienie paliwa L29 jest niższe niż w small-blockach Vortec — normę sprawdź w manualu swojego rocznika, nie zgaduj po 5.7.',
      href: '/diagnoza?objaw=szarpie-gasnie&silnik=benzyna', hrefLabel: 'Diagnoza: szarpie, gaśnie (benzyna)',
      ...forum('https://www.gmt400.com/threads/random-misfire-at-idle-454-vortec.65242/'),
    },
    {
      title: 'Zużycie oleju i uszczelka kolektora',
      symptom: 'Bierze olej przy ok. 180 tys. mil; wyciek z kolektora raczej na zewnątrz niż do oleju.',
      cause: 'Zużycie uszczelniaczy/pierścieni i starzenie uszczelki kolektora; śruby kolektora L29 wymagają kleju do gwintów wg specyfikacji GM, inaczej się odkręcają.',
      check: 'Przy remoncie minimum: uszczelniacze wału, regulator paliwa, pompa wody, kontrola koła aparatu i wtryskiwaczy.',
      href: '/diagnoza/zuzycie-oleju-wycieki', hrefLabel: 'Zużycie oleju i wycieki (wg GM)',
      ...forum('https://www.gmt400.com/threads/454-vortec-max-miles-you-would-go.36374/'),
    },
    vortecFaults[2],
    vortecFaults[3],
  ],
  '6-2-diesel-lh6-ll4': [
    ...dieselFaults,
    {
      title: 'Zawory zwrotne 6.2 (TSB 89-329-6)',
      symptom: 'Problemy z zasilaniem paliwem opisane w biuletynie serwisowym GM dla 6.2.',
      cause: 'GM wydał biuletyn TSB 89-329-6 dotyczący zaworów zwrotnych 6.2L — konkretna, udokumentowana usterka epoki.',
      check: 'Przy objawach zasilania sprawdź zawory zwrotne wg biuletynu/manualu, zanim wymienisz pompę.',
      href: '/usterki', hrefLabel: 'Typowe usterki GMT400',
      ...gm('GM TSB 89-329-6 (plik w folderze „Dokumenty GMT400”)'),
    },
  ],
  '6-5-diesel-l49': dieselFaults,
  '6-5-turbodiesel-l56-l65': [
    {
      title: 'PMD — sterownik pompy DS4 (1994+)',
      symptom: 'Gaśnięcie, szarpanie, brak rozruchu na ciepło.',
      cause: 'Moduł PMD na pompie wtryskowej przegrzewa się w dolinie silnika. Standard użytkowników: relokacja na radiator poza silnik i wożenie zapasowego PMD.',
      check: 'Przy objawach na ciepło najpierw PMD i jego chłodzenie/zasilanie, potem pompa. Szkolenie GM STG 1994 opisuje elektronikę pompy DS i kody.',
      href: '/diagnoza?objaw=nie-odpala&silnik=diesel', hrefLabel: 'Diagnoza: nie odpala (diesel)',
      ...forum('https://www.gmt400.com/threads/6-2-6-5-turbo-diesel-performance-toolbox.16603/'),
    },
    {
      title: 'Wastegate sterowany podciśnieniem',
      symptom: 'Brak doładowania, dymienie, błędy.',
      cause: 'Nieszczelności układu PCM + pompa podciśnienia + elektrozawór + plastikowe przewody.',
      check: 'Pomiar podciśnienia przy siłowniku wastegate’a i kontrola przewodów/elektrozaworu, zanim wymienisz turbo lub pompę.',
      href: '/diagnoza?objaw=szarpie-gasnie&silnik=diesel', hrefLabel: 'Diagnoza: szarpie, gaśnie (diesel)',
      ...forum('https://www.gmt400.com/threads/6-5-diesel-suburban-2500-turbo-issues.11407/'),
    },
    {
      title: 'Chłodzenie — wczesne roczniki słabsze',
      symptom: 'Przegrzewanie przy holowaniu, uszczelki pod głowicą.',
      cause: 'Wczesne 6.5 miały słabsze chłodzenie (wentylator 5-łopatowy, jeden termostat, słabsza pompa); roczniki 1999,5–2000 mają komplet fabrycznych ulepszeń.',
      check: 'Przy zakupie/remoncie celuj w późną specyfikację chłodzenia; kontroluj damper harmoniczny.',
      href: '/usterki', hrefLabel: 'Typowe usterki GMT400',
      ...forum('https://www.gmt400.com/threads/6-5-diesel-questions.15665/'),
    },
    dieselFaults[0],
    dieselFaults[1],
  ],
};

export const GEARBOX_FAULT_NOTES: Record<string, FaultNote[]> = {
  'th400-3l80': [
    {
      title: 'Brak jazdy do przodu, wycieki, przegrzanie',
      symptom: 'Brak napędu do przodu, wycieki przy konwerterze/pompie, przegrzewanie przy holowaniu bez chłodnicy.',
      cause: 'Spalone sprzęgło biegu do przodu, zużyte uszczelniacze; brak nadbiegu oznacza wysokie obroty na autostradzie.',
      check: 'Poziom i kolor ATF na ciepło, chłodnica ATF przy holowaniu; opcje na trasę to swap na 4L80-E (wymaga sterowania) albo przystawka nadbiegu.',
      href: '/diagnoza?objaw=skrzynia', hrefLabel: 'Diagnoza skrzyni',
      ...forum('https://www.gmt400.com/threads/89-c2500-th400-rebuild-or-replace.52729/'),
    },
    {
      title: 'Czujnik prędkości późnych 3L80 znika z rynku',
      symptom: 'Brak sygnału prędkości w późnym TH400/3L80 z elektronicznym czujnikiem.',
      cause: 'Czujnik może być niedostępny jako nowy — zostaje rynek wtórny (numer z forum niepewny, nie publikujemy go jako pewny).',
      check: 'Potwierdź typ czujnika po roczniku i wiązce przed zakupem.',
      href: '/usterki', hrefLabel: 'Typowe usterki GMT400',
      ...forum('https://www.gmt400.com/threads/c3500-speed-sensor.73393/'),
    },
  ],
  '700r4-4l60': [
    {
      title: 'Linka TV — najważniejsza regulacja',
      symptom: 'Za wczesne/późne zmiany, ślizganie, spalona skrzynia po „regulacji na czucie”.',
      cause: 'Linka TV steruje ciśnieniem głównym, nie tylko punktami zmiany. Za luźna = niskie ciśnienie i szybkie zniszczenie skrzyni; brak blokady konwertera (TCC) przegrzewa ATF.',
      check: 'Regulację weryfikuj manometrem ciśnienia; po resecie linki dostrajaj po jednym kliknięciu i jeźdź próbnie. Szkolenie GM STG 700R4 opisuje hydraulikę i regulację TV.',
      href: '/diagnoza?objaw=skrzynia', hrefLabel: 'Diagnoza skrzyni',
      ...forum('https://www.gmt400.com/threads/solved-700r4-hard-1-2-shift-2-3-light-but-not-soft.48998/'),
    },
    {
      title: 'Rocznik bazy i słabe punkty',
      symptom: 'Hałas planetarek, problemy z taśmą 2–4, ślizganie.',
      cause: 'Najlepsza baza to 1988+ z pomocniczym korpusem zaworowym; 700R4 i 4L60 to ta sama skrzynia po zmianie nazwy.',
      check: 'Diagnostyka ciśnieniowa przed rozbiórką; potwierdź rocznik skrzyni po tabliczce/RPO.',
      href: '/usterki', hrefLabel: 'Typowe usterki GMT400',
      ...forum('https://www.gmt400.com/threads/700r4-information-thread.65715/page-6'),
    },
  ],
  '4l60-e': [
    {
      title: 'Sunshell i sprzęgło 3–4',
      symptom: 'Brak wstecznego/2./4. biegu (sunshell) albo ślizganie i brak 3–4 (sprzęgło 3–4).',
      cause: 'Słabe punkty konstrukcji: sunshell, za mała powierzchnia sprzęgła 3–4, bęben wejściowy, sprag. Poprawki przy remoncie: wzmocniony sunshell, servo Corvette, zawór boost, pompa 13-łopatkowa.',
      check: 'Najpierw poziom ATF na ciepło, kody PCM i ciśnienie główne; dopiero potem rozbiórka.',
      href: '/diagnoza?objaw=skrzynia', hrefLabel: 'Diagnoza skrzyni',
      ...forum('https://www.gmt400.com/threads/answer-to-any-4l60e-trouble.3596/page-13'),
    },
    {
      title: 'Twarda zmiana 1–2',
      symptom: 'Brutalna zmiana 1–2, reszta biegów normalna.',
      cause: 'Pęknięty/zakleszczony plastikowy tłok akumulatora 1–2 i sprężyny; także TPS i ciśnienie.',
      check: 'Wymiana tłoka na typ pinless jest możliwa „z misy”, bez wyjmowania skrzyni — po potwierdzeniu diagnozy.',
      href: '/kody-obd/p0751', hrefLabel: 'Kod P0751 — solenoid zmiany biegów A',
      ...forum('https://www.gmt400.com/threads/vicious-1-2-shift-on-4l60e.62529/page-3'),
    },
    {
      title: 'Zanieczyszczenie płynem chłodniczym',
      symptom: 'Ślizganie po wycieku chłodnicy ATF w chłodnicy silnika.',
      cause: 'Płyn chłodniczy w ATF niszczy okładziny sprzęgieł.',
      check: 'Kolor ATF („truskawkowy shake”) = stop, nie jeźdź; napraw chłodnicę i oceń skrzynię przed płukaniem.',
      href: '/diy/wymiana-filtra-atf', hrefLabel: 'DIY: wymiana filtra ATF',
      ...forum('https://www.gmt400.com/threads/4l60e-information-thread.63091/page-2'),
    },
  ],
  '4l80-e': [
    {
      title: 'Temperatura przy holowaniu',
      symptom: 'Przegrzewanie, kod przegrzania, ślizganie po ciężkiej pracy.',
      cause: 'Przy chłodzeniu i wymianach płynu 4L80-E robi 230 tys. mil i więcej; najczęstszy wróg to temperatura przy holowaniu.',
      check: 'Chłodnica ATF, poziom na bagnecie na ciepło; w 1995 kod 79 (OBD-I) to przegrzanie skrzyni, nie VSS — kody sprawdzaj w manualu rocznika.',
      href: '/kody-obd/p0700', hrefLabel: 'Kod P0700 — usterka sterowania skrzynią',
      ...forum('https://www.gmt400.com/threads/95-4l80e-5-7-shows-code-79-definition-not-clear.77872/'),
    },
    {
      title: 'Pojemność z misy: manual kontra praktyka',
      symptom: 'Przepełnienie i pienienie po zalaniu „z manuala”.',
      cause: 'Manual GM podaje 7,3 l przy zdjęciu misy i 12,8 l po remoncie (1995–1998); użytkownicy raportują, że z misy schodzi realnie ok. 5 l.',
      check: 'Dolewaj stopniowo — decyduje bagnet na ciepło, na równej powierzchni, nie sama liczba z tabeli.',
      href: '/pojemnosci#automat', hrefLabel: 'Pojemności skrzyń automatycznych',
      ...forum('https://www.gmt400.com/threads/4l80e-fluid-quantity.51071/'),
    },
    {
      title: 'Brak zmiany biegów i kody solenoidów',
      symptom: 'Brak zmian, kody P0740/P0753/P0758/P0785/P1860.',
      cause: 'Biuletyn ATRA wskazuje zasilanie solenoidów (wiązka/stacyjka) jako częstą przyczynę, nie samą mechanikę.',
      check: 'Zasilanie i masy solenoidów oraz wiązka skrzyni przed remontem.',
      href: '/kody-obd/p0740', hrefLabel: 'Kod P0740 — sprzęgło blokujące konwertera (TCC)',
      ...gm('Biuletyn ATRA 583 (plik w folderze „Dokumenty GMT400”)'),
    },
  ],
  sm465: [
    {
      title: 'Ciężkie zmiany i zgrzyt L/R to często norma',
      symptom: 'Trudne włączanie na zimno, zgrzyt jedynki pełzającej i wstecznego przy szybkiej zmianie.',
      cause: 'SM465 zmienia biegi ciężko z natury; biegi L i R bez synchronizacji zgrzytają przy pośpiechu. Wymiana oleju zwykle tego nie „leczy”.',
      check: 'Poziom i właściwy olej, sprzęgło (wysprzęglanie), dopiero potem mechanika. Forum zgodnie: skrzynia „nie do zabicia”.',
      href: '/diagnoza?objaw=skrzynia', hrefLabel: 'Diagnoza skrzyni',
      ...forum('https://www.gmt400.com/threads/sm465-trouble-going-into-gear.45255/'),
    },
    {
      title: 'Zły płyn: Synchromesh to nie olej do SM465',
      symptom: 'Głośna praca i ciężkie zmiany po zalaniu rzadkiego płynu Synchromesh (5W-30).',
      cause: 'SM465 wymaga oleju przekładniowego SAE 80W-90 wg specyfikacji GM dla rocznika (patrz tabela płynów na karcie); Synchromesh jest za rzadki.',
      check: 'Jeśli ktoś wlał Synchromesh — wymień na olej zgodny z manualem rocznika.',
      href: '/pojemnosci#manual', hrefLabel: 'Pojemności skrzyń ręcznych',
      ...forum('https://www.gmt400.com/threads/which-lube-works-best-with-a-sm465.35200/'),
    },
  ],
  'hm290-5lm60': [
    {
      title: 'Hałas 3. biegu i łożysko wałka wejściowego',
      symptom: 'Hałas na 3. biegu, stukanie, wrażliwość na niski poziom płynu.',
      cause: 'Zużycie łożyska wałka wejściowego i synchronizatorów; niski poziom Synchromesh przyspiesza zużycie.',
      check: 'Poziom płynu i opiłki przy spuście; hałas zależny od biegu/sprzęgła zawęża diagnozę.',
      href: '/diagnoza?objaw=skrzynia', hrefLabel: 'Diagnoza skrzyni',
      ...forum('https://www.gmt400.com/threads/hm290-nv3500-severe-knock.79317/'),
    },
    {
      title: 'Płyn: Synchromesh, nie 5W-30 „na oszczędność”',
      symptom: 'Ciężkie zmiany po zalaniu zwykłego oleju silnikowego.',
      cause: 'Fabrycznie GM Synchromesh (numery wg rocznika w tabeli płynów); forum odradza 5W-30 jako pozorną oszczędność.',
      check: 'Wymień na Synchromesh zgodny z manualem; korki zewnętrzne odróżniają HM290 od NV3500.',
      href: '/pojemnosci#manual', hrefLabel: 'Pojemności skrzyń ręcznych',
      ...forum('https://www.gmt400.com/threads/what-5-speed-do-i-have.33407/'),
    },
  ],
  nv3500: [
    {
      title: 'Hałas i niski poziom płynu',
      symptom: 'Hałas 3. biegu, stukanie łożyska wałka wejściowego.',
      cause: 'Zużycie łożysk/synchronizatorów, często przy niskim poziomie płynu.',
      check: 'Poziom i stan Synchromesh; pojemność 2,0 l wg manuali serwisowych (1,98 l wg Unit Repair 1995) — nie 2,8 qt z forum.',
      href: '/diagnoza?objaw=skrzynia', hrefLabel: 'Diagnoza skrzyni',
      ...gm('GM Light Duty Truck Unit Repair Manual 1995, s. 7B7-21 (pojemność 1,98 l)'),
    },
    {
      title: 'Korki 17 mm i aluminiowa obudowa',
      symptom: 'Urwaną obudowa/przeciągnięte korki przy wymianie płynu.',
      cause: 'Korki wewnętrzne na imbus 17 mm; moment korków wg manualu 1995 to 60 N·m (44 lb-ft) — forum podaje inną wartość, ufaj manualowi.',
      check: 'Najpierw odkręcaj korek wlewowy, potem spustowy; nie przeciągaj aluminiowej obudowy.',
      href: '/pojemnosci#manual', hrefLabel: 'Pojemności skrzyń ręcznych',
      ...gm('GM Light Duty Truck Unit Repair Manual 1995, s. 7B7-21'),
    },
  ],
  nv4500: [
    {
      title: 'Zły płyn niszczy synchronizatory',
      symptom: 'Zgrzyt 2→3, ciężkie zmiany po wymianie oleju na „zwykły” przekładniowy/ATF/GL-5.',
      cause: 'Synchronizatory wymagają płynu GM 12346190 / odpowiednika SAE 75W-90 GL-4 (Castrol Syntorq LT wg manuala 1999). Inny płyn grozi uszkodzeniem synchronizatorów.',
      check: 'Nie Synchromesh, nie ATF, nie GL-5. Po remoncie na brązowych synchronizatorach pytaj wykonawcę o wymagany płyn.',
      href: '/pojemnosci#manual', hrefLabel: 'Pojemności skrzyń ręcznych',
      ...gm('GM Light Duty Truck Unit Repair Manual 1995, s. 7B8-12; forum gmt400.com — doświadczenie użytkowników'),
    },
    {
      title: 'Przegrzewanie na nadbiegu przy holowaniu',
      symptom: 'Wysoka temperatura, zgrzyty po długim holowaniu na 5. biegu.',
      cause: 'Ciężka praca na nadbiegu obciąża 5. bieg i synchronizatory.',
      check: 'Przy ciężkim holowaniu rozważ 4. bieg (1:1); kontroluj poziom płynu (spust przez dolną śrubę pokrywy PTO — brak korka spustowego).',
      href: '/diagnoza?objaw=skrzynia', hrefLabel: 'Diagnoza skrzyni',
      ...forum('https://www.gmt400.com/threads/manual-transmission-no-drain-plug.56956/page-2'),
    },
  ],
};

// ---------------------------------------------------------------------------
// Parowanie silnik ↔ skrzynia (typowe zastosowania fabryczne; decyduje RPO auta).
// Podstawy: lata produkcji kart, serie 1500/2500/3500, tabela modeli GM 1994
// (silnik/skrzynia bazowa i opcjonalna) — bez twierdzenia, że każda kombinacja
// występowała w każdym nadwoziu.
// ---------------------------------------------------------------------------

export type Pairing = { slug: string; note: string };

export const ENGINE_GEARBOXES: Record<string, Pairing[]> = {
  '4-3-v6-tbi-lb4': [
    { slug: '700r4-4l60', note: 'automat 1988–1992 (MD8)' },
    { slug: '4l60-e', note: 'automat 1993–1995 (M30)' },
    { slug: 'hm290-5lm60', note: 'manual 5-biegowy 1988–1992 (MG5)' },
    { slug: 'nv3500', note: 'manual 5-biegowy 1993–1995 (MG5)' },
    { slug: 'sm465', note: 'manual 4-biegowy, wczesne roczniki (MM4) — potwierdź RPO' },
  ],
  '4-3-vortec-l35': [
    { slug: '4l60-e', note: 'automat (M30)' },
    { slug: 'nv3500', note: 'manual 5-biegowy (MG5)' },
  ],
  '5-0-v8-tbi-l03': [
    { slug: '700r4-4l60', note: 'automat 1988–1992 (MD8)' },
    { slug: '4l60-e', note: 'automat 1993–1995 (M30)' },
    { slug: 'hm290-5lm60', note: 'manual 5-biegowy 1988–1992 (MG5)' },
    { slug: 'nv3500', note: 'manual 5-biegowy 1993–1995 (MG5)' },
    { slug: 'sm465', note: 'manual 4-biegowy, wczesne roczniki (MM4) — potwierdź RPO' },
  ],
  '5-0-vortec-l30': [
    { slug: '4l60-e', note: 'automat (M30)' },
    { slug: 'nv3500', note: 'manual 5-biegowy (MG5)' },
  ],
  '5-7-v8-tbi-l05': [
    { slug: '700r4-4l60', note: 'automat 1500, 1988–1992 (MD8)' },
    { slug: '4l60-e', note: 'automat 1500, 1993–1995 (M30)' },
    { slug: '4l80-e', note: 'automat 2500/3500, 1991–1995 (MT1)' },
    { slug: 'th400-3l80', note: 'ciężki automat 1988–1990 (M40) — potwierdź RPO' },
    { slug: 'hm290-5lm60', note: 'manual 1500, 1988–1992 (MG5)' },
    { slug: 'nv3500', note: 'manual 1500, 1993–1995 (MG5)' },
    { slug: 'sm465', note: 'manual 4-biegowy 1988–1991 (MM4)' },
    { slug: 'nv4500', note: 'ciężki manual 2500/3500, 1992–1995 (MT8/MW3)' },
  ],
  '5-7-vortec-l31': [
    { slug: '4l60-e', note: 'automat 1500/Tahoe/Suburban 1500 (M30)' },
    { slug: '4l80-e', note: 'automat 2500/3500 (MT1)' },
    { slug: 'nv3500', note: 'manual 1500 (MG5)' },
    { slug: 'nv4500', note: 'ciężki manual 2500/3500 (MT8/MW3)' },
  ],
  '7-4-v8-tbi-l19': [
    { slug: 'th400-3l80', note: 'automat 1988–1990 (M40)' },
    { slug: '4l80-e', note: 'automat 1991–1995 (MT1)' },
    { slug: 'sm465', note: 'manual 4-biegowy 1988–1991 (MM4)' },
    { slug: 'nv4500', note: 'ciężki manual 1992–1995 (MT8/MW3)' },
  ],
  '7-4-vortec-l29': [
    { slug: '4l80-e', note: 'automat 2500/3500 i Suburban 2500 (MT1)' },
    { slug: 'nv4500', note: 'ciężki manual (MT8/MW3)' },
  ],
  '6-2-diesel-lh6-ll4': [
    { slug: '700r4-4l60', note: 'automat 1988–1992 (MD8)' },
    { slug: 'th400-3l80', note: 'ciężki automat 1988–1990 (M40) — potwierdź RPO' },
    { slug: 'sm465', note: 'manual 4-biegowy 1988–1991 (MM4)' },
    { slug: 'hm290-5lm60', note: 'manual 5-biegowy — potwierdź RPO/rocznik' },
  ],
  '6-5-diesel-l49': [
    { slug: '4l60-e', note: 'automat 1500 (M30) — wg tabeli GM 1994' },
    { slug: '4l80-e', note: 'automat 2500 (MT1) — wg tabeli GM 1994' },
    { slug: 'nv3500', note: 'manual 1500 (MG5) — wg tabeli GM 1994' },
    { slug: 'nv4500', note: 'ciężki manual (MT8) — wg tabeli GM 1994' },
  ],
  '6-5-turbodiesel-l56-l65': [
    { slug: '4l80-e', note: 'automat (MT1) — typowy dla diesla' },
    { slug: '4l60-e', note: 'automat lżejszych wersji L56 (M30) — potwierdź RPO' },
    { slug: 'nv4500', note: 'ciężki manual (MT8/MW3)' },
  ],
};

/** Silniki parowane ze skrzynią — odwrócenie ENGINE_GEARBOXES (jedno źródło prawdy). */
export function enginesForGearbox(gearboxSlug: string): Pairing[] {
  return Object.entries(ENGINE_GEARBOXES).flatMap(([engineSlug, pairings]) => {
    const match = pairings.find(p => p.slug === gearboxSlug);
    return match ? [{ slug: engineSlug, note: match.note }] : [];
  });
}

// Modele/serie skrzyń: nadwozia z katalogu przycięte do lat skrzyni + opis serii.
// To typowe zastosowania, nie lista każdej kombinacji — decyduje RPO.
export type GearboxModel = { body: BodyStyle; years: string; href: string; note: string };

const GEARBOX_MODEL_DEFS: Record<string, { bodies: string[]; note: string }> = {
  'th400-3l80': { bodies: ['ck-reg', 'ck-ext', 'sierra', 'dually'], note: 'głównie 2500/3500 i ciężkie wersje' },
  '700r4-4l60': { bodies: ['ck-reg', 'ck-ext', 'k1500', 'sierra', 'tahoe-2d', 'yukon', 'suburban'], note: 'głównie 1500; SUV tylko 1992' },
  '4l60-e': { bodies: ['tahoe-4d', 'tahoe-2d', 'suburban', 'yukon', 'ck-reg', 'ck-ext', 'k1500', 'sierra'], note: 'głównie 1500 i SUV 1500' },
  '4l80-e': { bodies: ['suburban', 'ck-reg', 'ck-ext', 'sierra', 'dually'], note: '2500/3500, Suburban 2500, diesel i 7.4' },
  sm465: { bodies: ['ck-reg', 'ck-ext', 'k1500', 'sierra', 'dually'], note: 'pickupy 1500–3500' },
  'hm290-5lm60': { bodies: ['ck-reg', 'ck-ext', 'k1500', 'sierra'], note: 'lżejsze pickupy 1500' },
  nv3500: { bodies: ['ck-reg', 'ck-ext', 'k1500', 'sierra'], note: 'lżejsze pickupy 1500' },
  nv4500: { bodies: ['ck-reg', 'ck-ext', 'sierra', 'dually'], note: '2500/3500 i diesel; w 1500 rzadka opcja' },
};

export function modelsForGearbox(slug: string, years: string): GearboxModel[] {
  const def = GEARBOX_MODEL_DEFS[slug];
  if (!def) return [];
  const [from, to] = years.split(/[–-]/).map(v => Number(v.trim()));
  return def.bodies.flatMap(id => {
    const body = BODY_STYLES.find(b => b.id === id);
    if (!body) return [];
    const lo = Math.max(from, body.from);
    const hi = Math.min(to, body.to);
    if (lo > hi) return [];
    return [{ body, years: lo === hi ? String(lo) : `${lo}–${hi}`, href: `/modele/${body.id}`, note: def.note }];
  });
}

// ---------------------------------------------------------------------------
// Płyny, pojemności, momenty na karcie (wartości, nie tylko linki).
// ---------------------------------------------------------------------------

export type FluidRow = { label: string; value: string; source: string };

const citeText = (src: Cite[]) => src.map(s => `${GM_DOCS[s.doc]}, ${s.page}`).join(' · ');

function capacityRows(groupId: string, items: string[]): FluidRow[] {
  const group = CAPACITY_GROUPS.find(g => g.id === groupId);
  if (!group) return [];
  return group.rows
    .filter(r => items.includes(r.item))
    .map(r => ({
      label: `${group.title}: ${r.item} (${r.variant}, ${r.years})`,
      value: r.value + (r.note ? ` — ${r.note}` : ''),
      source: citeText(r.src),
    }));
}

function fluidSpecRows(items: string[]): FluidRow[] {
  return FLUID_SPECS.filter(r => items.includes(r.item)).map(r => ({
    label: `${r.item} (${r.years})`,
    value: r.spec,
    source: citeText(r.src),
  }));
}

const ENGINE_CAPACITY_ITEMS: Record<string, { olej: string[]; chlodzenie: string[] }> = {
  '4-3-v6-tbi-lb4': { olej: ['4.3 / 5.0 / 5.7', '4.3 V6'], chlodzenie: ['4.3 V6'] },
  '4-3-vortec-l35': { olej: ['4.3 Vortec'], chlodzenie: ['4.3 V6 Vortec'] },
  '5-0-v8-tbi-l03': { olej: ['4.3 / 5.0 / 5.7', '5.0 / 5.7'], chlodzenie: ['5.0 / 5.7 V8'] },
  '5-0-vortec-l30': { olej: ['5.0 / 5.7 Vortec'], chlodzenie: ['5.0 / 5.7 Vortec'] },
  '5-7-v8-tbi-l05': { olej: ['4.3 / 5.0 / 5.7', '5.0 / 5.7'], chlodzenie: ['5.0 / 5.7 V8', '5.7 V8'] },
  '5-7-vortec-l31': { olej: ['5.0 / 5.7 Vortec'], chlodzenie: ['5.0 / 5.7 Vortec', '5.7 Vortec', '5.7 (Tahoe / Suburban)'] },
  '7-4-v8-tbi-l19': { olej: ['7.4 V8'], chlodzenie: ['7.4 V8'] },
  '7-4-vortec-l29': { olej: ['7.4 Vortec'], chlodzenie: ['7.4 Vortec', '7.4 (Suburban)'] },
  '6-2-diesel-lh6-ll4': { olej: ['6.2 diesel'], chlodzenie: ['6.2 diesel'] },
  '6-5-diesel-l49': { olej: ['6.5 diesel wolnossący (L49)'], chlodzenie: ['6.5 diesel wolnossący (L49)'] },
  '6-5-turbodiesel-l56-l65': { olej: ['6.5 turbodiesel'], chlodzenie: ['6.5 turbodiesel'] },
};

export function engineFluidRows(slug: string): FluidRow[] {
  const items = ENGINE_CAPACITY_ITEMS[slug];
  if (!items) return [];
  return [...capacityRows('olej', items.olej), ...capacityRows('chlodzenie', items.chlodzenie)];
}

const GEARBOX_CAPACITY_ITEMS: Record<string, { group: string; items: string[]; specs: string[] }> = {
  'th400-3l80': { group: 'automat', items: ['THM400 (3-biegowa)'], specs: ['Skrzynia automatyczna'] },
  '700r4-4l60': { group: 'automat', items: ['700-R4 / 4L60'], specs: ['Skrzynia automatyczna'] },
  '4l60-e': { group: 'automat', items: ['4L60 / 4L60-E'], specs: ['Skrzynia automatyczna'] },
  '4l80-e': { group: 'automat', items: ['4L80-E'], specs: ['Skrzynia automatyczna'] },
  sm465: { group: 'manual', items: ['4-biegowa 117 mm (SM465)'], specs: ['Skrzynia ręczna M20 (4-biegowa)', 'Skrzynia ręczna M20 i MT8'] },
  'hm290-5lm60': {
    group: 'manual', items: ['4-biegowa 85 mm i 5-biegowa 85 mm', 'NVG 5LM60 / NVG3500 / NV3500 (5-biegowa)'],
    specs: ['Skrzynia ręczna MC0 (4-biegowa bez biegu pełzającego) i MG5', 'Skrzynia ręczna MG5', 'Skrzynia ręczna MG5, MY2'],
  },
  nv3500: {
    group: 'manual', items: ['NVG 5LM60 / NVG3500 / NV3500 (5-biegowa)'],
    specs: ['Skrzynia ręczna MG5, MY2', 'Skrzynia ręczna NV3500'],
  },
  nv4500: {
    group: 'manual', items: ['NP4500 / NVG4500 (5-biegowa)', 'NVG4500 / NV4500 (5-biegowa)'],
    specs: ['Skrzynia ręczna M20 i MT8', 'Skrzynia ręczna MT8 (NVG4500)'],
  },
};

export function gearboxFluidRows(slug: string): FluidRow[] {
  const def = GEARBOX_CAPACITY_ITEMS[slug];
  if (!def) return [];
  const rows = [...fluidSpecRows(def.specs), ...capacityRows(def.group, def.items)];
  if (slug === 'nv4500') {
    rows.push({
      label: 'Płyn NV4500 — numer GM (późniejszy)',
      value: 'GM 12346190 lub odpowiednik SAE 75W-90 GL-4 (Castrol Syntorq LT); pojemność 3,78 l (4 qt). Nie Synchromesh, nie ATF, nie GL-5.',
      source: 'GM Service Manual 1999, tom 1, s. 0-44 (GM 12346190 / SAE 75W-90 GL-4) oraz tom 3, s. 7-7 (Castrol Syntorq LT, 3,78 l)',
    });
  }
  if (slug === 'nv3500') {
    rows.push({
      label: 'Pojemność NV3500 — manuale serwisowe vs Unit Repair',
      value: '2,0 l w manualach serwisowych 1996/1997/1999 oraz 1,98 l (2,0 qt) w Unit Repair Manual 1995, Synchromesh Transmission Fluid; poziom do dolnej krawędzi korka wlewowego. Wartość 2,8 qt z forum nie zgadza się z manualami.',
      source: 'GM Service Manual 1996, sekcja 0B (PDF 60); 1997, s. 0B-28; 1999 tom 1, s. 0-43; Unit Repair Manual 1995, s. 7B7-21',
    });
  }
  return rows;
}

/** Części eksploatacyjne wg GM (SERVICE_PARTS) pasujące do karty silnika. */
const ENGINE_SERVICE_VARIANTS: Record<string, string[]> = {
  '4-3-v6-tbi-lb4': ['4.3 (VIN Z)', 'benzyna (VIN Z / H / K / N)', 'benzyna'],
  '4-3-vortec-l35': ['Vortec 4.3 / 5.0 / 5.7 / 7.4', 'Vortec 4.3 (VIN W)', 'Vortec'],
  '5-0-v8-tbi-l03': ['5.0 / 5.7 / 7.4 (VIN H / K / N)', '5.0 / 5.7 / diesel / 7.4', '5.0 / 5.7 / 6.5 / 7.4', 'benzyna (VIN Z / H / K / N)', 'benzyna'],
  '5-0-vortec-l30': ['Vortec 4.3 / 5.0 / 5.7 / 7.4', 'Vortec 5.0 / 5.7 / 7.4 (VIN M / R / J)', 'Vortec'],
  '5-7-v8-tbi-l05': ['5.0 / 5.7 / 7.4 (VIN H / K / N)', '5.0 / 5.7 / diesel / 7.4', '5.0 / 5.7 / 6.5 / 7.4', 'benzyna (VIN Z / H / K / N)', 'benzyna'],
  '5-7-vortec-l31': ['Vortec 4.3 / 5.0 / 5.7 / 7.4', 'Vortec 5.0 / 5.7 / 7.4 (VIN M / R / J)', 'Vortec'],
  '7-4-v8-tbi-l19': ['5.0 / 5.7 / 7.4 (VIN H / K / N)', '5.0 / 5.7 / diesel / 7.4', '5.0 / 5.7 / 6.5 / 7.4', 'benzyna (VIN Z / H / K / N)', 'benzyna'],
  '7-4-vortec-l29': ['Vortec 4.3 / 5.0 / 5.7 / 7.4', 'Vortec 5.0 / 5.7 / 7.4 (VIN M / R / J)', 'Vortec 7.4 (VIN J)', 'Vortec'],
  '6-2-diesel-lh6-ll4': ['6.2 / 6.5 diesel (VIN C / J / F)', 'diesel'],
  '6-5-diesel-l49': ['6.5 turbodiesel (VIN F / P / S)', 'diesel'],
  '6-5-turbodiesel-l56-l65': ['6.5 turbodiesel (VIN F / P / S)', 'diesel'],
};

export function engineServiceParts(slug: string): FluidRow[] {
  const variants = ENGINE_SERVICE_VARIANTS[slug] ?? [];
  return SERVICE_PARTS.filter(r => variants.includes(r.variant)).map(r => ({
    label: `${r.item} (${r.variant}, ${r.years})`,
    value: r.part,
    source: citeText(r.src),
  }));
}

// Momenty dokręcania — wybrane, z dokumentów GM (momenty-gm.json / manuale).
const TORQUE_TBI: FluidRow[] = [
  { label: 'Świeca zapłonowa (1994–1995)', value: '15 N·m (11 lb-ft)', source: 'GM Service Manual 1994, s. 899; 1995, s. 845' },
  { label: 'Świeca zapłonowa nowa / używana (1994)', value: '27 N·m (20 lb-ft) / 15 N·m (11 lb-ft)', source: 'GM Unit Repair Manual 1994, s. 359' },
];
const TORQUE_VORTEC: FluidRow[] = [
  { label: 'Świece zapłonowe, nowa głowica (1998)', value: '30 N·m (22 lb-ft)', source: 'GM Service Manual 1998, tom 3' },
  { label: 'Filtr oleju, dokręcenie (1998)', value: '20 N·m (15 lb-ft)', source: 'GM Service Manual 1998, tom 3' },
];

export const ENGINE_TORQUE_ROWS: Record<string, FluidRow[]> = {
  '4-3-v6-tbi-lb4': TORQUE_TBI,
  '4-3-vortec-l35': TORQUE_VORTEC,
  '5-0-v8-tbi-l03': TORQUE_TBI,
  '5-0-vortec-l30': TORQUE_VORTEC,
  '5-7-v8-tbi-l05': TORQUE_TBI,
  '5-7-vortec-l31': TORQUE_VORTEC,
  '7-4-v8-tbi-l19': TORQUE_TBI,
  '7-4-vortec-l29': [
    { label: 'Świece zapłonowe, nowa głowica (1998)', value: '30 N·m (22 lb-ft)', source: 'GM Service Manual 1998, tom 3, s. 708' },
    { label: 'Filtr oleju, dokręcenie (1998)', value: '40 N·m (30 lb-ft)', source: 'GM Service Manual 1998, tom 3, s. 708' },
  ],
  '6-2-diesel-lh6-ll4': [
    { label: 'Świece żarowe 6.2 (1988–1990)', value: '14 N·m (10 lb-ft)', source: 'GM Unit Repair Manual 1988, s. 562; 1989, s. 566; 1990, s. 584' },
  ],
  '6-5-diesel-l49': [
    { label: 'Świece żarowe 6.5 (1994–1995, w aucie)', value: '23 N·m (17 lb-ft); cylinder nr 8: 17 N·m (13 lb-ft)', source: 'GM 1994 Driveability/Emissions, s. 714; GM Service Manual 1995, tom 2, s. 717' },
  ],
  '6-5-turbodiesel-l56-l65': [
    { label: 'Świece żarowe 6.5 (1998)', value: '22 N·m (16 lb-ft)', source: 'GM Service Manual 1998, tom 3, s. 475' },
    { label: 'Świece żarowe 6.5 (1994–1995, w aucie)', value: '23 N·m (17 lb-ft); cylinder nr 8: 17 N·m (13 lb-ft)', source: 'GM 1994 Driveability/Emissions, s. 714; GM Service Manual 1995, tom 2, s. 717' },
    { label: 'Wtryskiwacze w głowicę (1998)', value: '80 N·m (59 lb-ft)', source: 'GM Service Manual 1998, tom 3, s. 475' },
  ],
};

export const GEARBOX_TORQUE_ROWS: Record<string, FluidRow[]> = {
  'hm290-5lm60': [
    { label: 'Korek spustowy oleju HM290/5LM60', value: '60 N·m (44 lb-ft)', source: 'GM Unit Repair Manual 1988, s. 869; 1989, s. 875; 1990, s. 920' },
  ],
  nv3500: [
    { label: 'Korki spustowy i wlewowy NV3500', value: '60 N·m (44 lb-ft)', source: 'GM Service Manual 1996, sekcja 0B (PDF 60); 1997, s. 0B-28; 1999 tom 1, s. 0-43; Unit Repair Manual 1995, s. 7B7-21' },
  ],
  nv4500: [
    { label: 'Korek spustowy oleju NV4500 (1992)', value: '41 N·m (30 lb-ft)', source: 'GM Service Manual 1992, s. 1183' },
  ],
};

// Znak silnika w VIN (8. znak) — z wariantów tabel GM (gm-capacities) i manuala 1994.
export const ENGINE_VIN_CHAR: Record<string, string> = {
  '4-3-v6-tbi-lb4': 'Z',
  '4-3-vortec-l35': 'W',
  '5-0-v8-tbi-l03': 'H',
  '5-0-vortec-l30': 'M',
  '5-7-v8-tbi-l05': 'K',
  '5-7-vortec-l31': 'R',
  '7-4-v8-tbi-l19': 'N',
  '7-4-vortec-l29': 'J',
  '6-2-diesel-lh6-ll4': 'C / J (zależnie od wersji)',
  '6-5-diesel-l49': 'P',
  '6-5-turbodiesel-l56-l65': 'S (L56) / F (L65)',
};

// Uwagi o latach modeli (niespójności z audytu).
export const ENGINE_MODEL_NOTES: Record<string, string> = {
  '4-3-vortec-l35': 'Lista modeli kończy się na 1998. W manualu 1999 nie ma sekcji L35 ani L35 w tabeli identyfikacji C/K — dane mechaniczne na karcie są z manuali 1996/1997, a silnik w aucie potwierdzaj kodem RPO L35 i 8. znakiem VIN W.',
  '5-0-vortec-l30': 'Silnik produkowano do 1999, a lista modeli kończy się na 1998, bo katalog nadwozi pickupów C/K obejmuje lata 1988–1998. Dla rocznika 1999 potwierdź silnik kodem RPO L30.',
  '6-5-turbodiesel-l56-l65': 'Lata przy modelach są przycięte do lat nadwozia. W Tahoe/Yukon diesel występował tylko w wersji 3-drzwiowej 4WD 1994–1999; Dually/C3500HD produkowano do 2002, stąd zakres wykracza poza typowe GMT400.',
  '6-5-diesel-l49': 'L49 (8. znak VIN: P) występował krótko, 1994–1995, głównie w pickupach; w tabeli GM 1994 pojawia się z automatami M30/MT1 i manualami MG5/MT8 zależnie od serii.',
};

export const GEARBOX_NOTES: Record<string, string> = {
  nv3500: 'Karta obejmuje lata 1993–1998 w pickupach GMT400; tabele pojemności GM podają NV3500 dla 1992–1998 (wcześniej jako 5LM60). Kody RPO: MG5 (RWD) i M50 (4WD). W manualu 1999 nie ma sekcji NV3500 — dane z manuali 1996/1997.',
  nv4500: 'Warianty: MT8 (katalogi do 1993, jedynka 6,34) i MW3 (manuale 1996–1999, jedynka 5,61). Manuale serwisowe GM przełożeń nie podają — wsteczny 6,34 / 5,61 / 5,04 to źródło wtórne do weryfikacji, szczegóły w sekcji źródeł.',
};

// FAQ specyficzne per karta (uzupełnia pytania szablonowe w szablonie).
export const ENGINE_FAQ_EXTRA: Record<string, { question: string; answer: string }[]> = {
  '4-3-v6-tbi-lb4': [{ question: 'Czy 4.3 TBI to to samo co 4.3 CPI z S10?', answer: 'Nie. W pickupach pełnowymiarowych 4.3 to TBI (RPO LB4, 8. znak VIN Z); CPI (VIN W) trafiało głównie do S10/Blazera. Części zapłonu i wtrysku dobieraj po RPO.' }],
  '4-3-vortec-l35': [{ question: 'Czy L35 ma spider jak V8 Vortec?', answer: 'Tak, zasilanie CSFI jest podobne do V8 Vortec. Przy P0300 najpierw zmierz ciśnienie paliwa — pompa potrafi dawać te same kody co spider.' }],
  '5-0-v8-tbi-l03': [{ question: 'Jak odróżnić 5.0 TBI od 5.7 TBI?', answer: 'Z zewnątrz wyglądają tak samo. Decyduje kod RPO L03 na naklejce w schowku i 8. znak VIN (H dla 5.0, K dla 5.7).' }],
  '5-0-vortec-l30': [{ question: 'Czy 5.0 Vortec ma problem z uszczelką kolektora jak 5.7?', answer: 'Tak, ten sam typ uszczelki dolnego kolektora. Objaw to ubytek płynu chłodzącego i wypadanie zapłonów; stosuj uszczelki z metalowym rdzeniem.' }],
  '5-7-v8-tbi-l05': [{ question: 'Ciśnienie paliwa spada do zera po primingu — pompa padła?', answer: 'W TBI to normalne: układ nie ma zaworu zwrotnego. Ciśnienie mierz podczas kręcenia i pod obciążeniem (ok. 11–13 psi wg doświadczenia użytkowników).' }],
  '5-7-vortec-l31': [{ question: 'Czy 5.7 Vortec ma problem z uszczelką kolektora?', answer: 'Tak, to klasyczna usterka L31: ubytek płynu chłodzącego, czasem do oleju. Przy wymianie stosuj uszczelki z metalowym rdzeniem i po ruszeniu aparatu ustaw CMP retard skanerem (0° ±2°).' }],
  '7-4-v8-tbi-l19': [{ question: 'Czym różni się 454 SS od zwykłego L19?', answer: '454 SS (1991–1993) miał mocniejszy wariant L19: 255 KM / 549 N·m wobec 230 KM / 522 N·m w pozostałych wersjach.' }],
  '7-4-vortec-l29': [{ question: 'Czy L29 ma spider jak 5.7 Vortec?', answer: 'Nie. L29 ma normalne wtryskiwacze i listwę paliwową. Starzeją się wtryskiwacze i regulator ciśnienia, a ciśnienie paliwa jest niższe niż w small-blockach Vortec.' }],
  '6-2-diesel-lh6-ll4': [{ question: 'Czym różnią się LH6 i LL4?', answer: 'LH6 (VIN C) to wersja lżejsza CK1/CK2 z EGR/EPR, LL4 (VIN J) cięższa CK2/CK3 bez EGR w katalogu; różnią się też kolektorem ssącym i kalibracją pompy wtryskowej. Szczegóły i numery w sekcji źródeł na karcie.' }],
  '6-5-diesel-l49': [{ question: 'Czy L49 ma PMD jak 6.5 TD?', answer: 'L49 to wolnossące 6.5 (VIN P) z lat 1994–1995, bez turbiny. Problemy typowe dla diesla to świece żarowe, lift pump i powietrze w paliwie; PMD dotyczy elektronicznej pompy DS4 w wersjach turbo.' }],
  '6-5-turbodiesel-l56-l65': [{ question: 'Co to jest PMD i dlaczego wozi się zapasowy?', answer: 'PMD to sterownik elektronicznej pompy wtryskowej DS4 (1994+), który przegrzewa się w dolinie silnika. Objawy: gaśnięcie i brak rozruchu na ciepło. Użytkownicy relokują PMD na radiator poza silnik i wożą zapasowy.' }],
};

export const GEARBOX_FAQ_EXTRA: Record<string, { question: string; answer: string }[]> = {
  'th400-3l80': [{ question: 'Jaki płyn i ile do TH400?', answer: 'Specyfikacja epokowa GM: Dexron II (1988–1991). Pojemność: miska 4,0 l, po remoncie 10,0 l (manuale 1988–1989). Dolewaj stopniowo i sprawdzaj bagnetem na ciepło.' }],
  '700r4-4l60': [{ question: 'Dlaczego regulacja linki TV jest tak ważna?', answer: 'Linka TV steruje ciśnieniem głównym skrzyni, nie tylko punktami zmiany. Za luźna linka = niskie ciśnienie i szybkie spalenie skrzyni. Regulację weryfikuj manometrem.' }],
  '4l60-e': [{ question: 'Co pada najpierw w 4L60-E?', answer: 'Typowe słabe punkty to sunshell i sprzęgło 3–4 oraz tłok akumulatora 1–2 (twarda zmiana 1–2). Diagnozę zacznij od poziomu ATF, kodów PCM i ciśnienia głównego.' }],
  '4l80-e': [{ question: 'Ile ATF wchodzi do 4L80-E przy wymianie z misy?', answer: 'Manual GM (1995–1998) podaje 7,3 l z misy i 12,8 l po remoncie, ale użytkownicy raportują ok. 5 l z misy. Dolewaj stopniowo — decyduje bagnet na ciepło.' }],
  sm465: [{ question: 'Jaki olej do SM465?', answer: 'Olej przekładniowy SAE 80W-90 wg specyfikacji GM dla rocznika (1988: GL-5, GM 1052271; 1989: GM 12345577). Nie Synchromesh — jest za rzadki dla tej skrzyni. Pojemność 4,0 l.' }],
  'hm290-5lm60': [{ question: 'MG5 to HM290 czy NV3500?', answer: 'Decyduje rocznik: 1988–1992 to Getrag HM290/5LM60, od 1993 NV3500. HM290 ma zewnętrzne korki, NV3500 wewnętrzne na imbus 17 mm.' }],
  nv3500: [{ question: 'Ile płynu do NV3500?', answer: '2,0 l wg manuali serwisowych 1996/1997/1999 oraz 1,98 l (2,0 qt) wg Unit Repair Manual 1995 (s. 7B7-21); poziom do dolnej krawędzi korka wlewowego. Wartość 2,8 qt z forum nie zgadza się z manualami.' }],
  nv4500: [{ question: 'Jaki płyn do NV4500?', answer: 'GM 12346190 lub odpowiednik SAE 75W-90 GL-4 wg GM 1999 (sekcja skrzyni nazywa płyn Castrol Syntorq LT), 3,78 l (4 qt). Nie Synchromesh, nie ATF, nie GL-5.' }],
};

// Linki DIY/usterki dokładane do kart (istniejące trasy).
export const ENGINE_EXTRA_LINKS: Record<string, CardLink[]> = {
  '4-3-v6-tbi-lb4': [{ label: 'Typowe usterki GMT400', href: '/usterki' }, { label: 'DIY: wymiana oleju silnikowego', href: '/diy/wymiana-oleju-silnikowego' }, { label: 'DIY: wymiana świec zapłonowych', href: '/diy/wymiana-swiec-zaplonowych' }],
  '4-3-vortec-l35': [{ label: 'Typowe usterki GMT400', href: '/usterki' }, { label: 'DIY: wymiana pompy wody', href: '/diy/wymiana-pompy-wody' }, { label: 'DIY: wymiana termostatu', href: '/diy/wymiana-termostatu' }],
  '5-0-v8-tbi-l03': [{ label: 'Typowe usterki GMT400', href: '/usterki' }, { label: 'DIY: wymiana pompy paliwa', href: '/diy/wymiana-pompy-paliwa' }],
  '5-0-vortec-l30': [{ label: 'Typowe usterki GMT400', href: '/usterki' }, { label: 'DIY: wymiana czujnika O2', href: '/diy/wymiana-czujnika-o2' }, { label: 'DIY: wymiana czujnika MAP', href: '/diy/wymiana-czujnika-map' }],
  '5-7-v8-tbi-l05': [{ label: 'Typowe usterki GMT400', href: '/usterki' }, { label: 'DIY: wymiana zaworu EGR', href: '/diy/wymiana-zaworu-egr' }],
  '5-7-vortec-l31': [{ label: 'Typowe usterki GMT400', href: '/usterki' }, { label: 'DIY: wymiana czujnika ECT', href: '/diy/wymiana-czujnika-ect' }, { label: 'DIY: wymiana pompy paliwa', href: '/diy/wymiana-pompy-paliwa' }],
  '7-4-v8-tbi-l19': [{ label: 'Typowe usterki GMT400', href: '/usterki' }, { label: 'DIY: wymiana oleju silnikowego', href: '/diy/wymiana-oleju-silnikowego' }],
  '7-4-vortec-l29': [{ label: 'Typowe usterki GMT400', href: '/usterki' }, { label: 'DIY: wymiana pompy wody', href: '/diy/wymiana-pompy-wody' }],
  '6-2-diesel-lh6-ll4': [{ label: 'Typowe usterki GMT400', href: '/usterki' }, { label: 'Kody OBD-I (1988–1995)', href: '/kody-obd/obd1' }],
  '6-5-diesel-l49': [{ label: 'Typowe usterki GMT400', href: '/usterki' }, { label: 'Kody OBD-I (1988–1995)', href: '/kody-obd/obd1', hint: 'roczniki 1994–1995' }],
  '6-5-turbodiesel-l56-l65': [{ label: 'Typowe usterki GMT400', href: '/usterki' }, { label: 'Kody OBD-I (1988–1995)', href: '/kody-obd/obd1', hint: 'wczesne roczniki; późne OBD-II' }],
};

export const GEARBOX_EXTRA_LINKS: Record<string, CardLink[]> = {
  'th400-3l80': [{ label: 'Typowe usterki GMT400', href: '/usterki' }, { label: 'DIY: wymiana filtra ATF', href: '/diy/wymiana-filtra-atf' }],
  '700r4-4l60': [{ label: 'Typowe usterki GMT400', href: '/usterki' }, { label: 'DIY: wymiana filtra ATF', href: '/diy/wymiana-filtra-atf' }],
  '4l60-e': [{ label: 'Typowe usterki GMT400', href: '/usterki' }, { label: 'DIY: wymiana czujnika VSS', href: '/diy/wymiana-czujnika-vss' }],
  '4l80-e': [{ label: 'Typowe usterki GMT400', href: '/usterki' }, { label: 'DIY: wymiana filtra ATF', href: '/diy/wymiana-filtra-atf' }],
  sm465: [{ label: 'Typowe usterki GMT400', href: '/usterki' }],
  'hm290-5lm60': [{ label: 'Typowe usterki GMT400', href: '/usterki' }],
  nv3500: [{ label: 'Typowe usterki GMT400', href: '/usterki' }],
  nv4500: [{ label: 'Typowe usterki GMT400', href: '/usterki' }],
};
