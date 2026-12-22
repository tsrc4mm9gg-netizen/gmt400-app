import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik HVAC GMT400 — drzewko decyzyjne.
 * Treść własnymi słowami. Procedury, wartości i lokalizacje z manuala
 * GM 1999 C/K Truck tom 1, rozdział 1 HVAC: diagnostyka s. 1-19–1-34
 * i 1-104–1-143, naprawy s. 1-51–1-52 i 1-179–1-190, opis s. 1-69–1-70
 * i 1-206–1-215, specyfikacje s. 1-5 i 1-71.
 * Forum gmt400.com tylko jako doświadczenie właścicieli (lokalizacje
 * siłowników, pękające zębatki, dostęp do recirc i nagrzewnicy, brudny
 * parownik) — streszczone, z linkami, bez kopiowania tekstu i zdjęć.
 * Numery części z katalogów wtórnych otwartych w sesji; przy rozjazdach
 * (siłownik recirc, nagrzewnica) treść każe weryfikować złącze/wariant.
 * Bez wymyślonych ASIN i cen — linki do wyszukiwania Amazon.
 */

export const HVAC_GRAPHICS: Record<string, GuideGraphic> = {
  skrzynia: {
    id: 'skrzynia',
    src: '/hvac-illustrations/skrzynia-hvac.svg',
    alt: 'Ilustracja techniczna skrzyni HVAC GMT400: dmuchawa po prawej, parownik i nagrzewnica w środku, klapa temperatury oraz wyjścia na szybę, twarz i nogi po lewej, trzy siłowniki elektryczne na obudowie',
    plate: 'SKRZYNIA HVAC',
    view: 'Przekrój poglądowy',
    caption: 'Powietrze idzie od dmuchawy przez parownik, a klapa temperatury dzieli je między nagrzewnicę i obejście. Kierunek (szyba/twarz/nogi) ustala klapa trybu, a źródło powietrza (zewnątrz/obieg) klapa recyrkulacji (GM 1999 tom 1, s. 1-207–1-215).',
    legend: ['Dmuchawa z wirnikiem', 'Parownik klimatyzacji', 'Nagrzewnica i klapa temperatury', 'Siłowniki klap na skrzyni'],
  },
  silowniki: {
    id: 'silowniki',
    src: '/hvac-illustrations/silowniki-mapa.svg',
    alt: 'Ilustracja techniczna mapy siłowników HVAC pod deską GMT400: siłownik trybu przy pedale gazu po lewej, siłownik temperatury w środku za popielniczką, siłownik recyrkulacji po prawej nad dmuchawą, panel sterowania w desce',
    plate: 'SIŁOWNIKI — MAPA',
    view: 'Widok spod deski',
    caption: 'Trzy przednie siłowniki elektryczne: tryb po lewej stronie skrzyni, temperatura na froncie skrzyni w środku, recyrkulacja przy wlocie nad dmuchawą. Manual lokalizuje tryb i temperaturę na s. 1-84–1-85; recyrkulację przy dmuchawie potwierdzają relacje właścicieli.',
    legend: ['Siłownik trybu (mode) przy pedale', 'Siłownik temperatury (blend) w środku', 'Siłownik recyrkulacji nad dmuchawą', 'Panel sterowania HVAC'],
  },
  obieg: {
    id: 'obieg',
    src: '/hvac-illustrations/obieg-klimy.svg',
    alt: 'Ilustracja techniczna obiegu klimatyzacji CCOT GMT400: sprężarka, skraplacz, rurka rozprężna, parownik i akumulator-osuszacz połączone przewodami w zamknięty obieg',
    plate: 'OBIEG KLIMY CCOT',
    view: 'Schemat obiegu',
    caption: 'Układ CCOT: sprężarka cyklicznie włącza się i wyłącza, rurka rozprężna dławi czynnik przed parownikiem, a akumulator oddziela ciecz od pary i chroni sprężarkę. Czynnik odzyskuje tylko serwis z uprawnieniami i stacją (s. 1-144, 1-206–1-209).',
    legend: ['Sprężarka ze sprzęgłem', 'Skraplacz przed chłodnicą', 'Parownik w skrzyni HVAC', 'Akumulator-osuszacz'],
  },
  rdzenie: {
    id: 'rdzenie',
    src: '/hvac-illustrations/nagrzewnica-parownik.svg',
    alt: 'Ilustracja techniczna skrzyni HVAC w widoku rozstrzelonym: nagrzewnica i parownik jako osobne rdzenie, dolna pokrywa skrzyni ze śrubami oraz dmuchawa po prawej',
    plate: 'NAGRZEWNICA · PAROWNIK',
    view: 'Widok rozstrzelony',
    caption: 'Nagrzewnica bywa osiągalna od dołu po zdjęciu pokrywy (doświadczenie właścicieli), natomiast parownik w procedurze GM wymaga odsunięcia deski i wyjęcia skrzyni oraz wcześniejszego odzysku czynnika (s. 1-182–1-185).',
    legend: ['Nagrzewnica (płyn chłodniczy)', 'Parownik (czynnik chłodniczy)', 'Dolna pokrywa skrzyni', 'Dmuchawa'],
  },
};

export const HVAC_PARTS: GuidePart[] = [
  {
    id: 'silownik-604107', name: 'Siłownik klapy trybu/temperatury', number: 'Dorman 604-107',
    fitment: 'katalogi wtórne: tryb i temperatura, głównie 1995–1999 C/K, Tahoe, Suburban; przed zakupem porównaj złącze, liczbę pinów i zakres ruchu ze starym siłownikiem',
    note: 'Forum jest niejednoznaczne co do recyrkulacji: jedni podają ten sam numer, inni 3-pinowe złącze recirc inne niż 4-pinowe pozostałych. Nie zamawiaj recirc z samego numeru 604-107.',
    search: 'Dorman 604-107 HVAC air door actuator GMT400',
  },
  {
    id: 'silownik-recirc', name: 'Siłownik klapy recyrkulacji (air inlet)', number: 'siłownik recirc wg złącza',
    fitment: 'dobieraj po roczniku, pozycji nad dmuchawą i liczbie pinów złącza; sfotografuj stary siłownik i wtyczkę przed zamówieniem',
    note: 'To najtrudniej dostępny z trzech siłowników i wg właścicieli pada najczęściej. Tymczasowo można go odpiąć, tracąc obieg zamknięty.',
    search: 'GMT400 recirculation air inlet door actuator',
  },
  {
    id: 'nagrzewnica', name: 'Nagrzewnica przednia (heater core)', number: 'ACDelco 15-60059 (przykład)',
    fitment: 'numer przykładowy dla części wariantów 1999 Suburban; rdzenie różnią się rocznikiem i wykonaniem skrzyni — potwierdź numer po VIN/katalogu i wymiarach starego rdzenia',
    note: 'Wymieniaj z nowymi uszczelnieniami pokrywy. Słodki zapach i mokry dywan pasażera to objawy nieszczelności, nie zapchania.',
    search: 'ACDelco 15-60059 heater core Suburban GMT400',
  },
  {
    id: 'parownik', name: 'Parownik przedni (evaporator core)', number: 'GM 15-6794 (przykład)',
    fitment: 'katalog wtórny podaje ten numer dla wielu C/K, Suburban, Tahoe i Yukon 1994–2000; tylny parownik C69 to inna część — potwierdź pozycję i rocznik',
    note: 'Wymiana tylko po odzysku czynnika przez serwis. Przy okazji wymień uszczelnienia i sprawdź odpływ kondensatu.',
    search: 'GM 15-6794 evaporator core GMT400 Suburban Tahoe',
  },
  {
    id: 'dmuchawa', name: 'Silnik dmuchawy z wirnikiem', number: 'dmuchawa wg rocznika',
    fitment: 'przód i tył (aux) to różne silniki; kształt obudowy i złącza zmieniał się z rocznikiem — porównaj ze starym',
    note: 'Manual każe oglądać wirnik i kołnierz pod kątem odkształceń powodujących hałas i nieszczelność (tom 1, s. 1-181).',
    search: 'GMT400 blower motor with wheel Suburban Tahoe',
  },
  {
    id: 'rezystor', name: 'Rezystor dmuchawy przedniej', number: 'Dorman 973-402 / GM 15039098',
    fitment: 'zamienniki podawane dla przodu 1995–1999; otwór w skrzyni bywa okrągły albo prostokątny — kształt płytki musi pasować do skrzyni',
    note: 'Typowy objaw: dmuchawa działa tylko na najwyższym biegu. Sprawdź też nadpalone złącze rezystora.',
    search: 'Dorman 973-402 blower motor resistor GMT400',
  },
  {
    id: 'przekaznik-dmuchawy', name: 'Przekaźnik dmuchawy', number: 'przekaźnik dmuchawy GM',
    fitment: 'dobieraj po oznaczeniu na starym przekaźniku i układzie pinów; w układzie pracuje kilka przekaźników biegów',
    note: 'Manual opisuje osobne przekaźniki dla biegów niskich, średnich i wysokiego (tom 1, s. 1-212).',
    search: 'GMT400 blower motor relay Suburban',
  },
  {
    id: 'panel-hvac', name: 'Panel sterowania HVAC', number: 'panel HVAC wg generacji',
    fitment: '88–94 przyciskowy i 95+ z pokrętłami to różne panele; wczesne roczniki różnią się też współpracą z siłownikami — kupuj z tego samego zakresu lat',
    note: 'Panel podejrzewaj dopiero po pomiarze napięć na siłowniku: klikanie zwykle oznacza zębatki siłownika, nie panel.',
    search: 'GMT400 HVAC climate control panel 1995 1999',
  },
  {
    id: 'zawor-nagrzewnicy', name: 'Zawór nagrzewnicy (heater water valve)', number: 'zawór wg nadwozia',
    fitment: 'występuje tylko w części wersji, głównie SUV/crew cab; wiele pickupów go nie ma i temperaturę reguluje wyłącznie klapa',
    note: 'Sterowany podciśnieniem przez elektrozawór przy maks. chłodzeniu. Sprawdź wężyki podciśnienia, zanim wymienisz zawór.',
    search: 'GMT400 heater water control valve Suburban Tahoe',
  },
  {
    id: 'akumulator', name: 'Akumulator-osuszacz klimatyzacji', number: 'akumulator wg czynnika',
    fitment: 'inny dla R-12, inny dla R-134a i inny przy tylnej klimie C69; wymieniaj przy otwarciu układu wg zaleceń serwisu',
    note: 'Manual: akumulator oddziela ciecz od pary i zawiera środek osuszający (tom 1, s. 1-207). Montaż i napełnianie zostaw serwisowi.',
    search: 'GMT400 A/C accumulator drier R134a Suburban',
  },
  {
    id: 'rurka-rozprezna', name: 'Rurka rozprężna (orifice tube)', number: 'orifice tube wg układu',
    fitment: 'przód C60 i tył C69 mają osobne dławienie; kolor/rurkę dobiera serwis po roczniku i układzie',
    note: 'Zapchana rurka potrafi udawać brak czynnika. To część obiegu czynnika — wymiana tylko w serwisie klimatyzacji.',
    search: 'GMT400 orifice tube C60 C69 Suburban',
  },
  {
    id: 'pianka-uszczelniajaca', name: 'Pianka uszczelniająca klap i kanałów', number: 'taśma piankowa HVAC',
    fitment: 'grubość dobierz do starej pianki na krawędziach klap i łączeniach kanałów; nie zaklejaj odpływu kondensatu',
    note: 'Rozpadnięta pianka daje świst, słaby nawiew i powietrze nie tam, gdzie trzeba — właściciele wymieniają ją przy otwartej skrzyni.',
    search: 'HVAC foam seal tape air door duct',
  },
];

export const HVAC_TOOLS: GuideTool[] = [
  { name: 'Multimetr i lampka próbna', search: 'digital multimeter automotive test light', note: 'Pomiar zasilania i masy siłowników, dmuchawy i rezystora przed wymianą części.' },
  { name: 'Termometr do nawiewów / pirometr', search: 'infrared thermometer automotive vent thermometer', note: 'Test temperatury ogrzewania wg manuala: pomiar na wylotach podłogowych przy 48 km/h (tom 1, s. 1-30).' },
  { name: 'Nasadka 7 mm i grzechotka z przedłużką', search: '7mm nut driver socket extension set', note: 'Śruby deski i skrzyni HVAC; przy recirc pomaga nasadka z przyklejoną śrubą i skrobak jako trzecia ręka (doświadczenie właścicieli).' },
  { name: 'Skrobak do uszczelek i lusterko inspekcyjne', search: 'gasket scraper inspection mirror automotive', note: 'Przytrzymanie śruby siłownika recirc i oględziny trudno dostępnych miejsc pod deską.' },
  { name: 'Szczypce do opasek węży', search: 'hose clamp pliers automotive', note: 'Węże nagrzewnicy zdejmuj na zimnym silniku; szybkozłącza wymagają separatora J 38723 wg manuala (s. 1-70).' },
  { name: 'Tester ciśnieniowy układu chłodzenia', search: 'cooling system pressure tester kit', note: 'Potwierdzenie nieszczelnej nagrzewnicy bez zgadywania; nie przekraczaj ciśnienia korka.' },
  { name: 'Odkurzacz warsztatowy i szczotka', search: 'shop vacuum brush attachment', note: 'Czyszczenie skrzyni, parownika i kanałów z liści, kurzu i gniazd gryzoni po otwarciu układu.' },
  { name: 'Środek do czyszczenia parownika (pianka)', search: 'evaporator coil cleaner foam automotive', note: 'Na zapach z parownika po udrożnieniu odpływu; stosuj wg instrukcji producenta, nie zalewaj elektroniki.' },
];

export const HVAC_VALUES: GuideValue[] = [
  { label: 'Temperatura płynu do testu ogrzewania', value: 'ok. 90 °C, termostat otwarty', source: 'GM 1999 tom 1, s. 1-19' },
  { label: 'Min. temperatura nawiewu podłogowego', value: '54 °C przy −18 °C na zewnątrz; 59 °C przy −4 °C; 64 °C przy 10 °C; 68 °C przy 24 °C (pomiar przy 48 km/h, HI, pełne grzanie)', source: 'GM 1999 tom 1, s. 1-30' },
  { label: 'Cykl sprężarki CCOT', value: 'wyłączenie ok. 175 kPa (25 psi), włączenie ok. 315 kPa (46 psi) po stronie niskiej; powierzchnia parownika ok. 7 °C', source: 'GM 1999 tom 1, s. 1-206' },
  { label: 'Czynnik R-134a (1999)', value: 'pickup C60: 0,91 kg; crew cab/Suburban/Utility C60: 1,02 kg; Suburban/Utility C69 z tylną klimą: 1,81 kg', source: 'GM 1999 tom 1, s. 1-71' },
  { label: 'Olej PAG (1999)', value: 'C60: 240 ml; C69: 330 ml — ilość w całym układzie, nie dolewka przy każdej naprawie', source: 'GM 1999 tom 1, s. 1-71' },
  { label: 'Śruby rezystora dmuchawy', value: '1,4 N·m (12 lb·in)', source: 'GM 1999 tom 1, s. 1-71, 1-180' },
  { label: 'Śruby silnika dmuchawy (z klimą)', value: '1,7 N·m (15 lb·in); wersja tylko ogrzewanie: 2,1 N·m (20 lb·in)', source: 'GM 1999 tom 1, s. 1-5, 1-71' },
  { label: 'Skrzynia HVAC do grodzi', value: 'nakrętki 2,8 N·m (25 lb·in); śruba wewnętrzna 11 N·m (97 lb·in); śruby zewnętrzne 1,9 N·m (17 lb·in)', source: 'GM 1999 tom 1, s. 1-52, 1-184' },
  { label: 'Złącza obiegu klimy', value: 'akumulator do parownika 41 N·m; rurka parownika 24 N·m; wyłącznik cykliczny 4,5 N·m — tylko serwis klimy', source: 'GM 1999 tom 1, s. 1-71' },
  { label: 'Automatyczna recyrkulacja', value: 'załącza się przy ciśnieniu głowicy sprężarki powyżej ok. 2275 kPa i wyłącza ok. 1724 kPa; niedostępna na DEFROST', source: 'GM 1999 tom 1, s. 1-212' },
  { label: 'Czynnik wg rocznika', value: '88–93 zwykle R-12, 1994 przejściowy, 95+ R-134a; rozstrzyga naklejka pod maską i kształt portów, nie sam rocznik', source: 'katalogi wtórne otwarte w sesji; manual 1999: R-134a s. 1-209' },
  { label: 'Siłownik recirc — numer', value: 'NIEPEWNE: źródła rozjeżdżają się, czy Dorman 604-107 obejmuje recirc; rozstrzyga liczba pinów i złącze starego siłownika', source: 'forum gmt400.com + katalogi wtórne, sesja 22.12.2026' },
];

const GM1 = 'Manual serwisowy GM 1999 C/K Truck, tom 1, rozdział 1 HVAC';
const FORUM_BLEND = 'Forum gmt400.com, wątek o siłowniku klapy temperatury (zębatki, lokalizacje, Dorman 604-107, piny recirc): https://www.gmt400.com/threads/blend-door-actuator.53046/page-2';
const FORUM_MODE = 'Forum gmt400.com, wątek o klikaniu siłowników (trzy siłowniki, dostęp do recirc): https://www.gmt400.com/threads/ac-vent-actuators-mode-issue.63354/post-1490206';
const FORUM_RECIRC = 'Forum gmt400.com, wątek o klapie recyrkulacji (elektryczne klapy, wskaźnik pozycji, zawór podciśnieniowy): https://www.gmt400.com/threads/recirc-door-and-probably-other-blend-door-issues.50224/';
const FORUM_DASH = 'Forum gmt400.com, wątek o zdejmowaniu deski do parownika (nagrzewnica bez deski, pianki klap): https://www.gmt400.com/threads/pulling-the-dash.42304/';
const FORUM_BOX = 'Forum gmt400.com, wątek o skrzyni ogrzewania (brudny parownik, gniazda gryzoni, nagrzewnica vs parownik): https://www.gmt400.com/threads/brief-write-up-about-removing-dash-heater-box.62179/';
const L = {
  chlodzenie: { href: '/poradniki/chlodzenie', label: 'Przewodnik: chłodzenie silnika' },
  wnetrze: { href: '/poradniki/wnetrze', label: 'Przewodnik: wnętrze i deska' },
  dmuchawaDiy: { href: '/diy/wymiana-silnika-dmuchawy', label: 'DIY: wymiana silnika dmuchawy' },
  zamiennosc: { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
  gdzieKupic: { href: '/poradniki/gdzie-kupic', label: 'Przewodnik: gdzie kupić części' },
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  usterki: { href: '/usterki', label: 'Baza usterek' },
  momenty: { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
  pojemnosci: { href: '/pojemnosci', label: 'Pojemności i płyny' },
  modele: { href: '/modele', label: 'Modele GMT400' },
};

export const HVAC_START = 'E0';

export const HVAC_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start',
    title: 'HVAC — co nie działa?',
    short: 'Klikanie pod deską, powietrze nie tam, brak ciepła, brak zimna, słaby nawiew, zapach.',
    graphic: 'skrzynia',
    sections: [
      {
        heading: 'Jak działa układ w jednym zdaniu',
        body: [
          'Dmuchawa tłoczy powietrze przez parownik klimatyzacji, klapa temperatury dzieli je między nagrzewnicę a obejście, klapa trybu kieruje je na szybę, twarz albo nogi, a klapa recyrkulacji wybiera powietrze z zewnątrz albo z kabiny. W autach z klimatyzacją klapami sterują siłowniki elektryczne z plastikowymi zębatkami — to one najczęściej klikają.',
          'Najpierw nazwij objaw, potem mierz. Wymiana części w ciemno kończy się zwykle drugim demontażem deski.',
        ],
        bullets: [
          'Czynnik chłodniczy odzyskuje i napełnia tylko serwis z uprawnieniami i stacją — nie wypuszczaj go do atmosfery.',
          'Gorący płyn chłodniczy parzy: węże nagrzewnicy zdejmuj na zimnym silniku.',
          '88–94 panel przyciskowy, 95+ pokrętła; wersja tylko z ogrzewaniem ma sterowanie linkami, bez siłowników klimy.',
        ],
      },
    ],
    links: [L.diagnoza, L.chlodzenie, L.wnetrze, L.usterki],
    answers: [
      { label: 'Klika / trzeszczy pod deską', next: 'A1' },
      { label: 'Powietrze leci nie tam, gdzie trzeba', next: 'A2' },
      { label: 'Nie grzeje albo grzeje słabo', next: 'A3' },
      { label: 'Nie chłodzi / klima słaba', next: 'A4' },
      { label: 'Słaby nawiew albo dmuchawa nie działa', next: 'A5' },
      { label: 'Zapach, wilgoć, zaparowane szyby', next: 'A6' },
    ],
    sources: [`${GM1}, s. 1-104–1-105 (test funkcji), 1-206–1-215 (opis układu)`, FORUM_MODE],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Klikanie pod deską — który siłownik?',
    short: 'Pękająca zębatka siłownika klapy: tryb przy pedale, temperatura w środku, recirc nad dmuchawą.',
    graphic: 'silowniki',
    sections: [
      {
        heading: 'Dlaczego klika',
        body: [
          'W środku siłownika pracuje mały silnik z przekładnią zębatą z tworzywa. Po latach główna zębatka pęka albo traci zęby: silnik kręci, klapa stoi, a przeskakujące zęby słychać jako klikanie, trzeszczenie albo tępe stukanie. Klapa nie trzyma też zadanej pozycji.',
          'Klikanie przy zmianie trybu wskazuje siłownik trybu, przy zmianie temperatury — siłownik temperatury, a przy włączaniu klimy, recyrkulacji albo tuż po przekręceniu kluczyka — zwykle recyrkulację.',
        ],
        bullets: [
          'Recirc pada najczęściej: pracuje przy każdym cyklu klimy i dociska klapę do oporu bez sprzężenia zwrotnego pozycji (doświadczenie właścicieli).',
          'Odpięcie wtyczki klikającego siłownika wycisza objaw do czasu wymiany, ale klapa zostaje w jednej pozycji.',
          'Nie wymieniaj panelu, zanim nie zlokalizujesz dźwięku i nie zmierzysz napięcia na siłowniku.',
        ],
      },
    ],
    links: [L.wnetrze, L.diagnoza, L.zamiennosc],
    answers: [
      { label: 'Mapa trzech siłowników i generacji', next: 'T1' },
      { label: 'Test: siłownik, panel czy wiązka?', next: 'T2' },
      { label: 'Wiem który — wymiana trybu/temperatury', next: 'T3' },
      { label: 'Klika przy dmuchawie — recyrkulacja', next: 'T4' },
    ],
    sources: [FORUM_MODE, FORUM_BLEND, `${GM1}, s. 1-84–1-85 (lokalizacje)`],
  },
  A2: {
    id: 'A2', kind: 'question',
    title: 'Powietrze nie tam, gdzie trzeba',
    short: 'Tylko na szybę, tylko na nogi albo mieszanie trybów: klapa trybu, cięgna i uszczelnienia.',
    graphic: 'silowniki',
    sections: [
      {
        heading: 'Test trybów jak w manualu',
        steps: [
          'Silnik ciepły, dmuchawa HI, temperatura na pełne grzanie.',
          'DEFROST: większość powietrza na szybę, trochę na nogi.',
          'Tryb mieszany szyba/nogi: powietrze w obu miejscach.',
          'HEATER/nogi: większość na podłogę, reszta na szybę, nic z nawiewów deski.',
          'VENT/twarz: powietrze z nawiewów deski, bez podłogi i szyby.',
        ],
        body: [
          'Jeśli rozkład nie zmienia się z pokrętłem, podejrzany jest siłownik trybu, jego cięgna regulacyjne albo sama klapa. Jeśli zmienia się, ale wszędzie trochę wieje, zwykle winne są rozpadnięte pianki uszczelniające klap i kanałów.',
        ],
      },
    ],
    links: [L.diagnoza, L.wnetrze, L.usterki],
    answers: [
      { label: 'Test siłownika trybu krok po kroku', next: 'T2' },
      { label: 'Wymiana siłownika trybu', next: 'T3' },
      { label: 'Wieje wszędzie po trochu — pianki i kanały', next: 'T10' },
    ],
    sources: [`${GM1}, s. 1-19 (test funkcji), 1-105 (test rozdziału powietrza), 1-130 (siłownik trybu)`, FORUM_DASH],
  },
  A3: {
    id: 'A3', kind: 'question',
    title: 'Nie grzeje albo grzeje słabo',
    short: 'Najpierw temperatura silnika i węże nagrzewnicy, potem klapa temperatury i rdzeń.',
    graphic: 'rdzenie',
    sections: [
      {
        heading: 'Trzy różne przyczyny, trzy testy',
        bullets: [
          'Silnik nie osiąga ok. 90 °C: termostat albo układ chłodzenia — nagrzewnica nie ma z czego grzać.',
          'Silnik ciepły, jeden wąż nagrzewnicy gorący, drugi zimny: brak przepływu przez rdzeń (zapowietrzenie, zapchany rdzeń, zawór).',
          'Oba węże gorące, a w kabinie zimno: przepływ jest, więc klapa temperatury nie kieruje powietrza przez nagrzewnicę.',
          'Słodki zapach, tłuste zaparowanie szyby i mokry dywan pasażera: nieszczelna nagrzewnica, nie zapchana.',
        ],
      },
    ],
    links: [L.chlodzenie, L.diagnoza, L.pojemnosci],
    answers: [
      { label: 'Test ogrzewania krok po kroku', next: 'T5' },
      { label: 'Klapa temperatury klika / nie rusza się', next: 'T2' },
      { label: 'Nagrzewnica zapchana albo cieknie', next: 'T6' },
    ],
    sources: [`${GM1}, s. 1-30–1-33 (temperatura nawiewu, słabe ogrzewanie)`, FORUM_BLEND],
  },
  A4: {
    id: 'A4', kind: 'question',
    title: 'Nie chłodzi albo klima jest słaba',
    short: 'Sprzęgło sprężarki, cykle CCOT, przepływ powietrza i dopiero potem czynnik w serwisie.',
    graphic: 'obieg',
    sections: [
      {
        heading: 'Kolejność bez zgadywania',
        bullets: [
          'Czy sprzęgło sprężarki w ogóle się załącza i czy cyklicznie się wyłącza? Brak załączenia to elektryka, ciśnienia albo brak czynnika.',
          'Czy nawiew jest mocny? Zapchany parownik udaje słabą klimę przy sprawnym obiegu.',
          'Czy klapa temperatury domyka się na zimno, a recyrkulacja działa? Gorące powietrze z nagrzewnicy podgrzewa schłodzone.',
          'Czy skraplacz przed chłodnicą jest czysty i wentylator silnika pracuje? Bez oddawania ciepła klima słabnie w korku.',
        ],
        body: [
          'Dobijanie czynnika bez znalezienia wycieku to wyrzucanie pieniędzy i emisja do atmosfery. Pomiar ciśnień, odzysk, próżnię i napełnianie wagą robi serwis klimatyzacji.',
        ],
      },
    ],
    links: [L.chlodzenie, L.diagnoza, L.usterki, L.pojemnosci],
    answers: [
      { label: 'Test klimy: sprzęgło, cykle, temperatury', next: 'T7' },
      { label: 'Parownik zapchany / cieknie / śmierdzi', next: 'T8' },
      { label: 'Słaby nawiew mimo dmuchawy', next: 'T10' },
      { label: 'Bezpieczeństwo: czynnik i zakres serwisu', next: 'T12' },
    ],
    sources: [`${GM1}, s. 1-105 (test sprężarki), 1-124–1-129 (ciśnienia i wydajność), 1-139–1-143 (słabe chłodzenie)`],
  },
  A5: {
    id: 'A5', kind: 'question',
    title: 'Słaby nawiew albo dmuchawa nie działa',
    short: 'Biegi dmuchawy rozdzielają przyczyny: rezystor, przekaźniki, silnik, zasilanie i masa.',
    graphic: 'skrzynia',
    sections: [
      {
        heading: 'Objaw mówi, gdzie szukać',
        bullets: [
          'Działa tylko najwyższy bieg: klasycznie rezystor dmuchawy albo jego nadpalone złącze.',
          'Brak jednego średniego biegu: rezystor, przekaźnik tego biegu albo panel.',
          'Nie działa żaden bieg: bezpiecznik, zasilanie, masa, silnik dmuchawy albo panel.',
          'Dmuchawa huczy, wibruje albo piszczy: wirnik, łożyska silnika albo ciało obce w skrzyni.',
          'Dmuchawa pracuje głośno, a z nawiewów słabo wieje: zatkany wlot, parownik albo klapa recyrkulacji.',
        ],
      },
    ],
    links: [L.dmuchawaDiy, L.diagnoza, L.usterki],
    answers: [
      { label: 'Diagnostyka dmuchawy i rezystora', next: 'T9' },
      { label: 'Dmuchawa pracuje, przepływ słaby', next: 'T10' },
      { label: 'Tylna dmuchawa Suburban/Tahoe', next: 'T11' },
    ],
    sources: [`${GM1}, s. 1-104 (test biegów), 1-113–1-124 (tabele dmuchawy), 1-212 (przekaźniki i rezystor)`],
  },
  A6: {
    id: 'A6', kind: 'question',
    title: 'Zapach, wilgoć i zaparowane szyby',
    short: 'Stęchlizna to parownik i odpływ, słodki zapach to nagrzewnica, mokry dywan to woda z zewnątrz.',
    graphic: 'rdzenie',
    sections: [
      {
        heading: 'Rozróżnij zapachy',
        bullets: [
          'Stęchlizna po włączeniu klimy: wilgotny, brudny parownik i/lub zatkany odpływ kondensatu.',
          'Słodki zapach i tłusta mgła na szybie od środka: płyn chłodniczy z nieszczelnej nagrzewnicy.',
          'Zapach moczu i słaby nawiew: gniazdo gryzoni w skrzyni HVAC — właściciele znajdują je na parowniku po latach postoju.',
          'Woda na dywanie po deszczu, bez zapachu płynu: uszczelki, folia wodna drzwi albo odpływy nadwozia, nie HVAC.',
        ],
        body: [
          'Manualowa diagnostyka zapachu zaczyna od przecieków wody do kabiny i zatkanej rurki odpływowej parownika (s. 1-143). Perfumy i ozon bez usunięcia źródła tylko maskują objaw.',
        ],
      },
    ],
    links: [L.wnetrze, L.chlodzenie, L.diagnoza],
    answers: [
      { label: 'Parownik: czyszczenie, odpływ, wymiana', next: 'T8' },
      { label: 'Podejrzenie nieszczelnej nagrzewnicy', next: 'T6' },
      { label: 'Przepływ i czyszczenie skrzyni', next: 'T10' },
    ],
    sources: [`${GM1}, s. 1-143 (diagnostyka zapachu i hałasu)`, FORUM_BOX],
  },

  T1: {
    id: 'T1', kind: 'check',
    title: 'Mapa siłowników i generacje sterowania',
    short: '88–94 przyciski, 95+ pokrętła, ogrzewanie bez klimy na linkach, tył C69 osobno.',
    graphic: 'silowniki',
    level: 'każdy',
    sections: [
      {
        heading: 'Trzy przednie siłowniki (auta z klimą)',
        bullets: [
          'Tryb (mode): lewa strona skrzyni, przy pedale gazu — kieruje powietrze szyba/twarz/nogi, współpracuje z cięgnami regulacyjnymi.',
          'Temperatura (blend): środek deski, front skrzyni za popielniczką — dzieli powietrze między nagrzewnicę a obejście.',
          'Recyrkulacja (air inlet): prawa strona, nad/za dmuchawą przy schowku — otwiera wlot z zewnątrz albo obieg z kabiny, tylko dwie pozycje.',
        ],
      },
      {
        heading: 'Generacje i wyjątki',
        bullets: [
          '1988–94: panel przyciskowy, siłowniki elektryczne; ręczny przycisk recyrkulacji doszedł na początku lat 90. — dokładny rocznik zależy od wersji.',
          '1995+: panel z trzema pokrętłami; recyrkulacja przyciskiem albo skrajną pozycją MAX temperatury, niedostępna na DEFROST.',
          'Tylko ogrzewanie: sterowanie linkami i suwakami, bez siłowników klimy — klikanie szukaj wtedy w dmuchawie i mechanice linek.',
          'Suburban/Tahoe z tylną klimą C69: z tyłu osobna dmuchawa, rezystor i siłowniki trybu oraz temperatury.',
          'Zawór nagrzewnicy na podciśnienie występuje tylko w części wersji (głównie SUV); większość pickupów go nie ma.',
        ],
      },
    ],
    links: [L.modele, L.wnetrze, L.zamiennosc],
    answers: [
      { label: 'Lokalizuję klikający siłownik', next: 'T2' },
      { label: 'Tylny układ C69', next: 'T11' },
    ],
    sources: [`${GM1}, s. 1-69–1-70 (ogrzewanie na linkach), 1-84–1-85 (lokalizacje), 1-211–1-215 (panel i siłowniki)`, FORUM_MODE, FORUM_RECIRC],
  },
  T2: {
    id: 'T2', kind: 'check',
    title: 'Test siłownika: zębatki, panel czy wiązka?',
    short: 'Słuch, wskaźnik pozycji, odpięcie wtyczki i pomiar napięcia rozstrzygają bez wymiany w ciemno.',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Procedura',
        steps: [
          'Wycisz kabinę, zapłon RUN, dmuchawa nisko. Zmieniaj tylko jeden parametr naraz: tryb, temperaturę, recyrkulację — i słuchaj, skąd klika.',
          'Zajrzyj pod deskę z latarką: na siłowniku jest srebrny wskaźnik pozycji. Ma obracać się płynnie między skrajnymi znakami; drganie i cofanie przy klikaniu oznacza przekładnię.',
          'Odepnij wtyczkę podejrzanego siłownika i powtórz test. Cisza potwierdza źródło dźwięku, ale jeszcze nie to, czy winny jest siłownik czy sygnał.',
          'Multimetrem sprawdź zasilanie i masę na wtyczce przy zmianie nastawy. Stabilne zasilanie przy klikającym siłowniku = siłownik; brak/zanik napięcia = panel, bezpiecznik albo wiązka.',
          'Sprawdź ręcznie, czy oś klapy nie jest zablokowana ciałem obcym albo rozpadniętą pianką — nowy siłownik na zablokowanej klapie też padnie.',
        ],
        bullets: [
          'Klikanie bez zmiany nastawy, tuż po kluczyku: recyrkulacja wraca do pozycji zewnętrznej i dociska klapę.',
          'Losowe ruchy klapy i wahania napięcia: podejrzany panel sterowania, zwłaszcza wczesny przyciskowy.',
          'Nie podawaj napięcia z akumulatora wprost na siłownik bez schematu — w środku jest elektronika pozycjonowania.',
        ],
      },
    ],
    links: [L.diagnoza, L.wnetrze, L.zamiennosc],
    answers: [
      { label: 'Siłownik trybu/temperatury uszkodzony', next: 'T3' },
      { label: 'Siłownik recyrkulacji uszkodzony', next: 'T4' },
      { label: 'Napięcie złe — panel / wiązka', next: 'R3' },
    ],
    partIds: ['silownik-604107', 'silownik-recirc'],
    toolNames: ['Multimetr i lampka próbna'],
    sources: [`${GM1}, s. 1-130–1-135 (diagnostyka siłowników)`, FORUM_RECIRC, FORUM_MODE],
  },
  T3: {
    id: 'T3', kind: 'check',
    title: 'Wymiana siłownika trybu i temperatury',
    short: 'Dostęp spod deski, samopozycjonowanie przed montażem, cięgna trybu bez siłowego ustawiania.',
    graphic: 'silowniki',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Tryb (przy pedale gazu)',
        steps: [
          'Odłącz ujemny kabel akumulatora.',
          'Odepnij złącze siłownika po lewej stronie skrzyni, wykręć śruby i zdejmij cięgna regulacyjne z dźwigni.',
          'Nowy siłownik podepnij elektrycznie przed montażem, włącz zapłon RUN i pozwól mu się samopozycjonować, potem zapłon OFF i odepnij.',
          'Zamontuj siłownik, śruby i cięgna, podepnij złącze, podłącz akumulator i przetestuj wszystkie tryby.',
        ],
      },
      {
        heading: 'Temperatura (środek deski)',
        steps: [
          'Odłącz akumulator, odsuń/zdemontuj elementy deski wg dostępu w swoim roczniku — manual każe odchylić deskę, w praktyce często wystarcza dostęp od dołu i przez schowek.',
          'Odepnij złącze z frontu skrzyni, wykręć śruby i zdejmij siłownik.',
          'Samopozycjonowanie jak wyżej, montaż odwrotny, test pełnego zakresu zimno–gorąco.',
        ],
        bullets: [
          'Porównaj stary i nowy: złącze, piny, kształt osi i zakres ruchu. Dorman 604-107 katalogi podają dla trybu i temperatury 95–99.',
          'Śruby plastiku dokręcaj delikatnie — skrzynia HVAC pęka od nadmiernego momentu.',
        ],
      },
    ],
    links: [L.wnetrze, L.momenty, L.gdzieKupic],
    answers: [
      { label: 'Wymieniony i przetestowany — finał', next: 'R1' },
      { label: 'Nowy też klika — wróć do testu napięć', next: 'T2' },
    ],
    partIds: ['silownik-604107'],
    toolNames: ['Nasadka 7 mm i grzechotka z przedłużką', 'Multimetr i lampka próbna'],
    sources: [`${GM1}, s. 1-188–1-190 (wymiana siłowników trybu i temperatury)`, FORUM_BLEND],
  },
  T4: {
    id: 'T4', kind: 'check',
    title: 'Wymiana siłownika recyrkulacji bez zdejmowania deski',
    short: 'Najtrudniejszy dostęp: schowek, latarka, nasadka z taśmą i skrobak jako trzecia ręka.',
    graphic: 'silowniki',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Dostęp i sztuczka właścicieli',
        steps: [
          'Odłącz akumulator. Zdemontuj wkład schowka, żeby wpuścić światło nad dmuchawę; siłownik siedzi wysoko przy wlocie powietrza.',
          'Odepnij złącze i policz piny — to rozstrzyga numer części, bo źródła rozjeżdżają się co do zamienności z 604-107.',
          'Górną śrubę odkręcaj nasadką/bitem na przedłużce; przy montażu przyklej śrubę taśmą do nasadki i przytrzymuj zestaw skrobakiem do uszczelek, obracając bit kluczem.',
          'Po montażu przetestuj: recyrkulacja ma zamykać wlot zewnętrzny, a po wyłączeniu wracać do powietrza z zewnątrz; na DEFROST recyrkulacja jest niedostępna.',
        ],
        bullets: [
          'Tymczasowo: odpięty siłownik = cisza, ale brak obiegu zamkniętego i słabsze maks. chłodzenie.',
          'Jeśli klapa recirc jest ciężka albo zablokowana, najpierw usuń przyczynę — nowy siłownik nie powinien walczyć z klapą.',
          'Duże dłonie i brak cierpliwości to powód, by połączyć wymianę z inną pracą przy desce.',
        ],
      },
    ],
    links: [L.wnetrze, L.zamiennosc, L.gdzieKupic],
    answers: [
      { label: 'Recirc wymieniony / świadomie odpięty — finał', next: 'R2' },
      { label: 'To jednak nie recirc — wróć do testu', next: 'T2' },
    ],
    partIds: ['silownik-recirc', 'silownik-604107'],
    toolNames: ['Nasadka 7 mm i grzechotka z przedłużką', 'Skrobak do uszczelek i lusterko inspekcyjne'],
    sources: [FORUM_MODE, FORUM_BLEND, `${GM1}, s. 1-133 (diagnostyka wlotu powietrza), 1-212 (recyrkulacja)`],
  },
  T5: {
    id: 'T5', kind: 'check',
    title: 'Test ogrzewania: silnik, węże, klapa, rdzeń',
    short: '90 °C płynu, oba węże, temperatura nawiewu z tabeli GM i ruch klapy temperatury.',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Procedura',
        steps: [
          'Rozgrzej silnik do ok. 90 °C z otwartym termostatem. Zimniejszy silnik kieruje do układu chłodzenia, nie do HVAC.',
          'Ogrzewanie na pełne grzanie, dmuchawa HI, tryb na nogi. Porównaj temperaturę obu węży nagrzewnicy przy grodzi.',
          'Oba gorące: przepływ jest — sprawdź wskaźnik i ruch siłownika temperatury oraz domknięcie klapy.',
          'Jeden gorący, drugi zimny: brak przepływu — poziom płynu, zapowietrzenie, zawór nagrzewnicy (jeśli jest), zapchany rdzeń.',
          'Zmierz temperaturę nawiewu podłogowego i porównaj z minimum GM dla temperatury zewnętrznej (tabela wartości na tej stronie).',
        ],
        bullets: [
          'Manualowe przyczyny słabego ogrzewania poza skrzynią: niski poziom płynu, termostat, zapchany rdzeń/wąż, przeszkoda w przepływie powietrza i nieszczelności kabiny.',
          'W wersji z zaworem nagrzewnicy sprawdź wężyki podciśnienia i elektrozawór przy akumulatorze klimy.',
          'Nie otwieraj korka chłodnicy na gorącym silniku.',
        ],
      },
    ],
    links: [L.chlodzenie, L.pojemnosci, L.diagnoza],
    answers: [
      { label: 'Klapa temperatury nie działa', next: 'T2' },
      { label: 'Brak przepływu / rdzeń zapchany', next: 'T6' },
      { label: 'Silnik zimny — układ chłodzenia', next: 'R4' },
    ],
    toolNames: ['Termometr do nawiewów / pirometr'],
    sources: [`${GM1}, s. 1-19 (test funkcji), 1-30 (temperatura nawiewu), 1-31–1-33 i 1-137–1-139 (słabe ogrzewanie)`, FORUM_RECIRC],
  },
  T6: {
    id: 'T6', kind: 'check',
    title: 'Nagrzewnica: zapchana, zapowietrzona czy nieszczelna?',
    short: 'Płukanie wsteczne niskim ciśnieniem, test ciśnieniowy i wymiana od dołu albo ze skrzynią.',
    graphic: 'rdzenie',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Rozpoznanie',
        bullets: [
          'Zapchana: jeden wąż gorący, drugi zimny, brak zapachu płynu, dywan suchy.',
          'Zapowietrzona: bulgotanie spod deski po wymianie płynu, ogrzewanie wraca i znika.',
          'Nieszczelna: słodki zapach, tłuste parowanie szyby, ubytek płynu, wilgoć pod dywanem pasażera.',
        ],
      },
      {
        heading: 'Płukanie i wymiana',
        steps: [
          'Na zimnym silniku odepnij węże nagrzewnicy i płucz rdzeń wstecznie wodą o niskim ciśnieniu; manual każe po płukaniu wymienić płyn i retestować przy ciśnieniu nie większym niż ok. 30 psi.',
          'Nieszczelność potwierdź testerem ciśnieniowym układu chłodzenia, nie zgaduj po zapachu.',
          'Wymiana: spuść płyn, odepnij węże przy grodzi. Właściciele wymieniają rdzeń od dołu po zdjęciu dolnej pokrywy skrzyni, bez pełnego zdejmowania deski; procedura GM 1999 odchyla deskę i wyjmuje skrzynię do grodzi.',
          'Nowe uszczelnienia pokrywy, śruby skrzyni wg momentów GM, napełnienie i odpowietrzenie układu, test temperatury nawiewu.',
        ],
      },
    ],
    links: [L.chlodzenie, L.wnetrze, L.momenty, L.pojemnosci],
    answers: [
      { label: 'Nagrzewnica naprawiona/wymieniona — finał', next: 'R5' },
      { label: 'Przepływ jest, winna klapa temperatury', next: 'T2' },
    ],
    partIds: ['nagrzewnica', 'zawor-nagrzewnicy'],
    toolNames: ['Tester ciśnieniowy układu chłodzenia', 'Szczypce do opasek węży'],
    sources: [`${GM1}, s. 1-32 (płukanie wsteczne), 1-51–1-52 i 1-185 (wymiana nagrzewnicy)`, FORUM_DASH, FORUM_BOX],
  },
  T7: {
    id: 'T7', kind: 'check',
    title: 'Test klimy: sprzęgło, cykle i wydajność',
    short: 'Załączanie sprzęgła, cykle CCOT, temperatury rur i nawiewu, czysty skraplacz.',
    graphic: 'obieg',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Obserwacje bez otwierania obiegu',
        steps: [
          'Silnik pracuje, dmuchawa HI, klima włączona: sprzęgło sprężarki ma się załączyć, a z nawiewów lecieć zimne powietrze.',
          'Wyłącz klimę przy dmuchawie HI: sprzęgło ma się rozłączyć, a powietrze po kilku minutach ogrzać.',
          'Obserwuj cykle: układ CCOT wyłącza sprężarkę ok. 175 kPa i włącza ok. 315 kPa po stronie niskiej, trzymając parownik ok. 7 °C. Bardzo szybkie cykle przy gorącej pogodzie manual wiąże z niskim napełnieniem.',
          'Porównaj dotykiem temperaturę rury wlotowej parownika i akumulatora — podobna, chłodna temperatura wspiera prawidłowe napełnienie; to wskazówka, nie pomiar.',
          'Sprawdź czystość skraplacza, pracę wentylatora, pasek i to, czy klapa temperatury oraz recyrkulacja nie podgrzewają powietrza.',
        ],
        bullets: [
          'Brak załączenia sprzęgła: bezpiecznik, przekaźnik, wyłączniki ciśnieniowe, panel, PCM/VCM albo brak czynnika — diagnostyka elektryczna przed wymianą sprężarki.',
          'Syczenie 30–60 s po wyłączeniu silnika manual uznaje za normalne wyrównywanie ciśnień przez rurkę rozprężną.',
          'Ciśnienia robocze i ilość czynnika mierzy serwis stacją, nie manometr z zestawu do dobijania.',
        ],
      },
    ],
    links: [L.chlodzenie, L.diagnoza, L.pojemnosci],
    answers: [
      { label: 'Obieg wymaga serwisu / wycieku — finał', next: 'R6' },
      { label: 'Przepływ powietrza słaby — parownik', next: 'T8' },
      { label: 'Klapa temperatury/recirc podgrzewa', next: 'T2' },
    ],
    toolNames: ['Termometr do nawiewów / pirometr', 'Multimetr i lampka próbna'],
    sources: [`${GM1}, s. 1-104–1-105 (testy), 1-124–1-129 (ciśnienia, wydajność, wycieki), 1-206–1-208 (CCOT)`],
  },
  T8: {
    id: 'T8', kind: 'check',
    title: 'Parownik: zapchany, brudny, nieszczelny',
    short: 'Odpływ kondensatu, czyszczenie pianką, a wymiana tylko po odzysku czynnika i odsunięciu deski.',
    graphic: 'rdzenie',
    level: 'warsztat',
    sections: [
      {
        heading: 'Objawy i proste kroki',
        bullets: [
          'Słaby nawiew przy głośnej dmuchawie i stęchlizna: warstwa brudu na parowniku działa jak koc.',
          'Woda w kabinie przy pracy klimy: zatkany odpływ kondensatu — udrożnij go od strony komory silnika, delikatnie, bez przebijania rdzenia.',
          'Tłusty ślad i zapach czynnika/oleju przy skrzyni: możliwy wyciek parownika — potwierdza serwis detektorem i próbą szczelności.',
        ],
        steps: [
          'Udrożnij odpływ i wysusz dywan; dopiero potem środek czyszczący do parownika wg instrukcji producenta.',
          'Przy otwartej skrzyni odkurz liście, kurz i ewentualne gniazda gryzoni; wymień rozpadnięte pianki klap.',
          'Wymiana rdzenia wg GM: odzysk czynnika w serwisie, spuszczenie płynu, odsunięcie deski i kolumny, wyjęcie skrzyni, nowe uszczelnienia, próżnia i napełnienie wagą w serwisie.',
        ],
      },
    ],
    links: [L.wnetrze, L.diagnoza, L.gdzieKupic],
    answers: [
      { label: 'Parownik wyczyszczony/wymieniony — finał', next: 'R7' },
      { label: 'Zakres prac i bezpieczeństwo czynnika', next: 'T12' },
    ],
    partIds: ['parownik', 'akumulator', 'rurka-rozprezna', 'pianka-uszczelniajaca'],
    toolNames: ['Odkurzacz warsztatowy i szczotka', 'Środek do czyszczenia parownika (pianka)'],
    sources: [`${GM1}, s. 1-143 (zapach, odpływ), 1-182–1-185 (wymiana parownika)`, FORUM_BOX, FORUM_DASH],
  },
  T9: {
    id: 'T9', kind: 'check',
    title: 'Dmuchawa: rezystor, przekaźniki, silnik, masa',
    short: 'Test biegów LO/M1/M2/HI, napięcie na silniku i oględziny wirnika oraz złączy.',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Diagnostyka',
        steps: [
          'Przejedź wszystkie biegi: LO przez oba rezystory, M1 przez jeden, M2 równolegle, HI z pominięciem rezystora przez przekaźnik.',
          'Tylko HI: wyjmij rezystor z góry skrzyni (dostęp po odchyleniu deski/schowka), oglądnij spirale i złącze pod kątem nadpalenia; śruby rezystora 1,4 N·m.',
          'Żaden bieg: sprawdź bezpiecznik HTR-A/C, zasilanie i masę na złączu silnika, potem sam silnik na stole z zabezpieczonym zasilaniem.',
          'Hałas i wibracje: zdejmij silnik z wirnikiem od strony pasażera, oglądnij łopatki, piastę i kołnierz; ciało obce w skrzyni usuń przed wymianą silnika.',
        ],
        bullets: [
          'Nadpalone złącze rezystora wymieniaj razem z rezystorem, inaczej usterka wróci.',
          'Silnik dmuchawy wymienia się bez czynnika i bez płynu — to praca elektryczno-mechaniczna pod deską.',
        ],
      },
    ],
    links: [L.dmuchawaDiy, L.diagnoza, L.momenty],
    answers: [
      { label: 'Dmuchawa/rezystor naprawione — finał', next: 'R8' },
      { label: 'Dmuchawa dobra, przepływ słaby', next: 'T10' },
    ],
    partIds: ['rezystor', 'dmuchawa', 'przekaznik-dmuchawy'],
    toolNames: ['Multimetr i lampka próbna', 'Nasadka 7 mm i grzechotka z przedłużką'],
    sources: [`${GM1}, s. 1-104 (test biegów), 1-179–1-181 (przekaźnik, rezystor, silnik), 1-212 (obwód biegów)`],
  },
  T10: {
    id: 'T10', kind: 'check',
    title: 'Słaby przepływ mimo pracującej dmuchawy',
    short: 'Wlot powietrza, klapa recirc, brudny parownik, kanały i pianki uszczelniające.',
    graphic: 'skrzynia',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Droga powietrza krok po kroku',
        steps: [
          'Wlot pod szybą: usuń liście i brud z podszybia; sprawdź, czy klapa recyrkulacji nie stoi w pozycji zamkniętej na stałe.',
          'Porównaj nawiew na recyrkulacji i powietrzu zewnętrznym — duża różnica kieruje do wlotu albo klapy recirc.',
          'Zajrzyj do skrzyni przez otwór dmuchawy/rezystora: warstwa brudu na parowniku i gniazda gryzoni potrafią niemal zamknąć przepływ.',
          'Sprawdź kanały i łączenia pod deską: rozłączony kanał wieje pod deskę zamiast do nawiewów.',
          'Rozpadnięte pianki klap wymień przy otwartej skrzyni i uszczelnij łączenia kanałów taśmą piankową.',
        ],
        bullets: [
          'GMT400 nie ma filtra kabinowego do wymiany — słaby nawiew to brud w skrzyni, nie zapomniany filtr.',
          'Świst przy jednym trybie zwykle oznacza nieszczelną klapę albo kanał, nie dmuchawę.',
        ],
      },
    ],
    links: [L.wnetrze, L.diagnoza, L.usterki],
    answers: [
      { label: 'Przepływ przywrócony — finał', next: 'R9' },
      { label: 'Parownik wymaga czyszczenia/wymiany', next: 'T8' },
      { label: 'Klapa recirc nie działa', next: 'T4' },
    ],
    partIds: ['pianka-uszczelniajaca'],
    toolNames: ['Odkurzacz warsztatowy i szczotka', 'Skrobak do uszczelek i lusterko inspekcyjne'],
    sources: [`${GM1}, s. 1-31–1-34 (przeszkody przepływu, hałas), 1-190 (kanał rozdzielczy)`, FORUM_BOX, FORUM_DASH],
  },
  T11: {
    id: 'T11', kind: 'check',
    title: 'Tylny HVAC Suburban/Tahoe (C69 i aux heater)',
    short: 'Osobna dmuchawa, rezystor, siłowniki i rdzenie z tyłu; sterowanie z sufitu i deski.',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Co jest z tyłu',
        bullets: [
          'Tylna dmuchawa z rezystorem i przekaźnikami przy prawym tylnym nadkolu; biegi LO/MED/HI osobno od przodu.',
          'Siłowniki trybu i temperatury tylnej skrzyni — klikają tak samo jak przednie i diagnozuje się je tak samo.',
          'Tylna nagrzewnica aux ma własny rdzeń i węże; tylny parownik C69 własną rurkę/TXV i przewody czynnika.',
          'Sterowanie: panel w desce i/lub w konsoli sufitowej, zależnie od wersji; przód w pozycji REAR oddaje sterowanie tyłowi.',
        ],
        steps: [
          'Rozdziel przód i tył: jeśli przód działa, a tył nie, nie wymieniaj przednich części.',
          'Biegi tylnej dmuchawy: tylko HI = rezystor aux; żaden = zasilanie, przekaźniki, silnik, przełącznik.',
          'Brak tylnego ciepła przy ciepłym przodzie: węże aux, zapowietrzenie, klapa temperatury tyłu.',
          'Brak tylnego zimna przy zimnym przodzie: klapa tyłu, przepływ powietrza, a obieg czynnika tylko w serwisie.',
        ],
      },
    ],
    links: [L.modele, L.diagnoza, L.pojemnosci],
    answers: [
      { label: 'Tylny układ naprawiony — finał', next: 'R10' },
      { label: 'Klikanie siłownika — test jak z przodu', next: 'T2' },
    ],
    partIds: ['dmuchawa', 'rezystor'],
    toolNames: ['Multimetr i lampka próbna'],
    sources: [`${GM1}, s. 1-64–1-67 (tylna dmuchawa, nagrzewnica, rezystor), 1-199–1-205 (tylny parownik i siłownik), 1-215 (sterowanie tyłu)`],
  },
  T12: {
    id: 'T12', kind: 'check',
    title: 'Bezpieczeństwo i zakres prac HVAC',
    short: 'Czynnik tylko serwis, R-12 vs R-134a, gorący płyn, akumulator i poduszki przy desce.',
    level: 'każdy',
    sections: [
      {
        heading: 'Granice DIY',
        bullets: [
          'Odzysk, próżnia, próba szczelności i napełnianie czynnika: serwis z uprawnieniami i stacją spełniającą wymagania dla R-134a. Nie wypuszczaj czynnika i nie mieszaj R-12 z R-134a.',
          'Rocznik nie rozstrzyga czynnika w aucie po konwersji: czytaj naklejkę pod maską i kształt portów serwisowych. 1994 to rok przejściowy.',
          'Samodzielnie możesz diagnozować elektrykę, wymieniać siłowniki, dmuchawę, rezystor i nagrzewnicę oraz czyścić skrzynię.',
          'Węże nagrzewnicy i korek chłodnicy tylko na zimnym silniku; płyn chłodniczy jest toksyczny — zbieraj go, nie wylewaj.',
          'Praca przy desce w autach z poduszkami: odłącz akumulator i stosuj procedurę wyłączenia SIR z przewodnika Wnętrze.',
        ],
      },
    ],
    links: [L.wnetrze, L.chlodzenie, L.diagnoza],
    answers: [
      { label: 'Obieg klimy do serwisu — finał', next: 'R6' },
      { label: 'Parownik do wymiany z serwisem', next: 'T8' },
      { label: 'Część elektryczna/mechaniczna samemu', next: 'T2' },
    ],
    sources: [`${GM1}, s. 1-144 (odzysk i napełnianie), 1-209–1-211 (postępowanie z R-134a)`],
  },

  R1: {
    id: 'R1', kind: 'solution',
    title: 'Finał: siłownik trybu/temperatury wymieniony',
    short: 'Samopozycjonowanie, test wszystkich trybów i pełnego zakresu temperatury, cisza pod deską.',
    graphic: 'silowniki',
    sections: [
      {
        heading: 'Kontrola końcowa',
        steps: [
          'Przejedź tryby DEFROST → mieszany → nogi → twarz i sprawdź rozkład powietrza wg testu GM.',
          'Temperaturę przeprowadź od pełnego zimna do pełnego gorąca; wskaźnik siłownika ma iść płynnie, bez klikania i cofania.',
          'Posłuchaj po przekręceniu kluczyka i po wyłączeniu — siłownik nie powinien dociskać klapy w nieskończoność.',
        ],
        bullets: [
          'Zachowaj stary siłownik do porównania przy kolejnym zakupie: złącze i piny rozstrzygają numer.',
          'Jeśli drugi siłownik ma ten sam wiek i zaczyna klikać, wymiana przy okazji jest tańsza niż ponowny demontaż.',
        ],
      },
    ],
    links: [L.wnetrze, L.gdzieKupic, L.zamiennosc],
    answers: [],
    partIds: ['silownik-604107'],
    sources: [`${GM1}, s. 1-105 (test rozdziału), 1-188–1-190 (wymiana)`, FORUM_BLEND],
  },
  R2: {
    id: 'R2', kind: 'solution',
    title: 'Finał: recyrkulacja naprawiona albo świadomie odpięta',
    short: 'Obieg zamknięty działa na MAX, wraca do powietrza zewnętrznego i nie klika.',
    sections: [
      {
        heading: 'Kontrola końcowa',
        steps: [
          'Włącz klimę i recyrkulację: dźwięk nawiewu ma się zmienić, a wlot zewnętrzny zamknąć.',
          'Wyłącz recyrkulację: klapa wraca do powietrza z zewnątrz bez stukania.',
          'Na DEFROST recyrkulacja ma być niedostępna — to zachowanie fabryczne, nie usterka.',
        ],
        bullets: [
          'Odpięty siłownik to rozwiązanie tymczasowe: cisza kosztem obiegu zamkniętego i słabszego maks. chłodzenia.',
          'Zapisz liczbę pinów złącza — przy zamówieniu właściwego siłownika to ważniejsze niż nazwa w katalogu.',
        ],
      },
    ],
    links: [L.wnetrze, L.zamiennosc, L.gdzieKupic],
    answers: [],
    partIds: ['silownik-recirc'],
    sources: [`${GM1}, s. 1-133 (wlot powietrza), 1-212 (recyrkulacja i DEFROST)`, FORUM_MODE],
  },
  R3: {
    id: 'R3', kind: 'solution',
    title: 'Finał: panel sterowania albo wiązka',
    short: 'Siłownik sprawny, sygnał z panelu zły: wymiana panelu tej samej generacji albo naprawa przewodów.',
    sections: [
      {
        heading: 'Decyzja po pomiarach',
        bullets: [
          'Brak zasilania na kilku siłownikach naraz: bezpiecznik, masa i złącza panelu przed wymianą panelu.',
          'Napięcie faluje albo pojawia się bez nastawy: panel sterowania, zwłaszcza wczesny przyciskowy 88–94.',
          'Panel kupuj z tego samego zakresu lat i typu sterowania; wygląd przycisków nie gwarantuje zgodności z siłownikami.',
          'Po wymianie przetestuj wszystkie tryby, temperaturę, recyrkulację i biegi dmuchawy.',
        ],
      },
    ],
    links: [L.wnetrze, L.zamiennosc, L.diagnoza],
    answers: [],
    partIds: ['panel-hvac'],
    toolNames: ['Multimetr i lampka próbna'],
    sources: [`${GM1}, s. 1-130–1-135 (diagnostyka siłowników), 1-186–1-188 (panel)`, FORUM_RECIRC],
  },
  R4: {
    id: 'R4', kind: 'solution',
    title: 'Finał: ogrzewanie wraca po stronie silnika/klapy',
    short: 'Ciepły silnik, sprawna klapa temperatury i temperatura nawiewu zgodna z tabelą GM.',
    sections: [
      {
        heading: 'Kontrola końcowa',
        bullets: [
          'Silnik trzyma ok. 90 °C, oba węże nagrzewnicy gorące, nawiew podłogowy spełnia minimum GM dla temperatury zewnętrznej.',
          'Jeśli winny był termostat albo poziom płynu, dokończ naprawę w przewodniku chłodzenia i odpowietrz układ.',
          'Jeśli winna była klapa, testuj pełny zakres temperatury także na klimie — niedomknięta klapa podgrzewa schłodzone powietrze.',
        ],
      },
    ],
    links: [L.chlodzenie, L.pojemnosci, L.diagnoza],
    answers: [],
    partIds: ['zawor-nagrzewnicy'],
    toolNames: ['Termometr do nawiewów / pirometr'],
    sources: [`${GM1}, s. 1-30–1-33 (test i słabe ogrzewanie)`],
  },
  R5: {
    id: 'R5', kind: 'solution',
    title: 'Finał: nagrzewnica przepłukana albo wymieniona',
    short: 'Przepływ przez rdzeń wrócił, brak zapachu płynu, dywan suchy, poziom płynu stabilny.',
    graphic: 'rdzenie',
    sections: [
      {
        heading: 'Kontrola końcowa',
        steps: [
          'Odpowietrz układ chłodzenia i sprawdź poziom płynu po pełnym nagrzaniu i ostygnięciu.',
          'Oba węże nagrzewnicy gorące, temperatura nawiewu zgodna z tabelą GM.',
          'Po kilku dniach sprawdź dywan pasażera i zapach w kabinie; ubytek płynu oznacza dalszy wyciek, nie „docieranie”.',
        ],
        bullets: [
          'Stary, zapchany rdzeń po płukaniu może zacząć cieknąć — obserwuj poziom płynu przez pierwsze tygodnie.',
          'Wymiana od dołu bez deski jest możliwa wg właścicieli, ale procedura GM ze skrzynią daje pewniejszy dostęp do uszczelnień.',
        ],
      },
    ],
    links: [L.chlodzenie, L.wnetrze, L.momenty],
    answers: [],
    partIds: ['nagrzewnica'],
    sources: [`${GM1}, s. 1-51–1-52 (wymiana), 1-32 (płukanie)`, FORUM_DASH],
  },
  R6: {
    id: 'R6', kind: 'solution',
    title: 'Finał: obieg klimy naprawiony w serwisie',
    short: 'Wyciek znaleziony, czynnik odzyskany, próżnia i napełnienie wagą wg wersji C60/C69.',
    graphic: 'obieg',
    sections: [
      {
        heading: 'Czego wymagać od serwisu',
        bullets: [
          'Diagnoza wycieku przed napełnieniem, a nie samo dobicie czynnika.',
          'Ilość czynnika i oleju PAG wg wersji: 1999 C60 pickup 0,91 kg, C60 SUV/crew 1,02 kg, C69 z tyłem 1,81 kg; inne roczniki wg naklejki pod maską.',
          'Nowe uszczelnienia otwieranych złączy i momenty GM; akumulator-osuszacz wg stanu i zaleceń serwisu.',
          'Po naprawie test wydajności: cykle sprężarki, temperatura nawiewu i brak szybkiego cyklowania.',
        ],
        body: [
          'Jeśli auto ma R-12 albo konwersję, serwis ma najpierw ustalić, co jest w układzie. Mieszanie czynników i olejów kończy się awarią sprężarki.',
        ],
      },
    ],
    links: [L.pojemnosci, L.chlodzenie, L.diagnoza],
    answers: [],
    partIds: ['akumulator', 'rurka-rozprezna'],
    sources: [`${GM1}, s. 1-71 (pojemności), 1-126–1-129 (wycieki i wydajność), 1-144 (odzysk i napełnianie), 1-209 (R-134a)`],
  },
  R7: {
    id: 'R7', kind: 'solution',
    title: 'Finał: parownik czysty albo wymieniony',
    short: 'Nawiew mocny, zapach zniknął, kondensat kapie pod auto, a nie na dywan.',
    graphic: 'rdzenie',
    sections: [
      {
        heading: 'Kontrola końcowa',
        bullets: [
          'Przy pracy klimy pod autem ma pojawiać się woda z odpływu kondensatu; dywan pasażera suchy.',
          'Nawiew na HI wyraźnie mocniejszy niż przed czyszczeniem, bez stęchlizny po włączeniu klimy.',
          'Po wymianie rdzenia: próba szczelności, próżnia i napełnienie wagą w serwisie oraz test cykli sprężarki.',
          'Przy otwartej skrzyni wymień pianki klap — drugi demontaż deski kosztuje więcej niż pianka.',
        ],
      },
    ],
    links: [L.wnetrze, L.diagnoza, L.gdzieKupic],
    answers: [],
    partIds: ['parownik', 'pianka-uszczelniajaca'],
    toolNames: ['Środek do czyszczenia parownika (pianka)', 'Odkurzacz warsztatowy i szczotka'],
    sources: [`${GM1}, s. 1-143 (zapach i odpływ), 1-182–1-185 (wymiana)`, FORUM_BOX],
  },
  R8: {
    id: 'R8', kind: 'solution',
    title: 'Finał: dmuchawa i biegi naprawione',
    short: 'LO/M1/M2/HI działają, bez hałasu, wibracji i nadpalonych złączy.',
    sections: [
      {
        heading: 'Kontrola końcowa',
        steps: [
          'Przejedź wszystkie biegi dmuchawy i tryby powietrza; każdy bieg ma wyraźnie zmieniać przepływ i dźwięk.',
          'Po kilkunastu minutach pracy sprawdź złącze rezystora — nie powinno być gorące ani śmierdzieć spalenizną.',
          'Hałas na HI przy czystym wirniku kieruje do łożysk silnika albo ciała obcego w skrzyni.',
        ],
      },
    ],
    links: [L.dmuchawaDiy, L.diagnoza, L.momenty],
    answers: [],
    partIds: ['rezystor', 'dmuchawa', 'przekaznik-dmuchawy'],
    sources: [`${GM1}, s. 1-104 (test biegów), 1-179–1-181 (naprawy)`],
  },
  R9: {
    id: 'R9', kind: 'solution',
    title: 'Finał: przepływ powietrza przywrócony',
    short: 'Wlot czysty, skrzynia odkurzona, kanały połączone, klapy uszczelnione pianką.',
    graphic: 'skrzynia',
    sections: [
      {
        heading: 'Kontrola końcowa',
        bullets: [
          'Nawiew mocny na każdym trybie, bez świstu i bez wiania pod deskę.',
          'Recyrkulacja i powietrze zewnętrzne dają wyczuwalną różnicę dźwięku i przepływu.',
          'Podszybie utrzymuj czyste — liście w wlocie to początek brudnego parownika i zapachu.',
        ],
      },
    ],
    links: [L.wnetrze, L.diagnoza, L.usterki],
    answers: [],
    partIds: ['pianka-uszczelniajaca'],
    toolNames: ['Odkurzacz warsztatowy i szczotka'],
    sources: [`${GM1}, s. 1-31–1-34 (przepływ i hałas)`, FORUM_BOX],
  },
  R10: {
    id: 'R10', kind: 'solution',
    title: 'Finał: tylny HVAC działa niezależnie',
    short: 'Tylna dmuchawa, temperatura i tryb działają ze sterowania przodu i sufitu.',
    sections: [
      {
        heading: 'Kontrola końcowa',
        bullets: [
          'Biegi tylnej dmuchawy LO/MED/HI zmieniają przepływ; tylko HI oznaczałby rezystor aux.',
          'Tylne ciepło przy ciepłym silniku i tylne zimno przy pracującej klimie, bez klikania siłowników tyłu.',
          'Sterowanie z deski w pozycji REAR oddaje kontrolę panelowi sufitowemu — sprawdź obie drogi.',
          'Wycieki płynu przy tylnych wężach albo czynnika przy tylnym parowniku naprawiaj od razu; tył ma długie przewody pod autem.',
        ],
      },
    ],
    links: [L.modele, L.diagnoza, L.pojemnosci],
    answers: [],
    partIds: ['dmuchawa', 'rezystor'],
    sources: [`${GM1}, s. 1-64–1-67, 1-199–1-205, 1-215 (tylny układ)`],
  },
};
