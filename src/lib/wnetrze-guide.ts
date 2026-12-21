import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik Wnętrze GMT400 — drzewko decyzyjne.
 * Treść własnymi słowami. Procedury i momenty z manuala GM 1999
 * tom 4: deska IP Carrier (8-686–8-693), obracanie deski
 * (8-683–8-685), SIR (9-120–9-121, 9-151–9-153), panel drzwi
 * (8-1068–8-1072), fotele (8-1135, 8-1159–8-1167, 8-1174–8-1185),
 * dywan (8-1288–8-1289), podsufitka (8-1296), czyszczenie
 * (8-1326–8-1328), skrzypienia (8-892).
 * Numery LMC 39-2442/39-2443 i marki nakładek/pokrowców z planu
 * poradników sekcja 8 — dostępność do sprawdzenia, bez cen.
 * Kod 52I oznaczony jako niepewny (light vs medium neutral).
 * Bez wymyślonych ASIN i cen — linki do wyszukiwania Amazon.
 */

export const WNETRZE_GRAPHICS: Record<string, GuideGraphic> = {
  deska: {
    id: 'deska',
    src: '/wnetrze-illustrations/deska-exploded.svg',
    alt: 'Ilustracja techniczna deski rozdzielczej GMT400 w widoku rozstrzelonym: górna nakładka deski, ramka zegarów, moduł poduszki pasażera, schowek, kolumna kierownicy i dolne osłony kolan odsunięte od siebie wzdłuż osi montażu',
    plate: 'DESKA — EXPLODED',
    view: 'Widok rozstrzelony',
    caption: 'Deska schodzi jako kompletny nośnik (IP carrier): najpierw odłącz akumulator i wyłącz SIR, potem kolumna, złącza i śruby mocujące (tom 4, s. 8-686–8-688). Poduszka pasażera jest osobnym modułem w prawej części deski (s. 9-151).',
    legend: ['Nakładka / nośnik deski', 'Ramka zegarów i przełączniki', 'Moduł poduszki pasażera (97–99)', 'Schowek i osłony kolan'],
  },
  fotel: {
    id: 'fotel',
    src: '/wnetrze-illustrations/fotel-przekroj.svg',
    alt: 'Ilustracja techniczna przekroju fotela GMT400: poszycie, pianka siedziska i oparcia, rama, mechanizm pochylania, szyny regulacji i podstawa z silnikami elektrycznej regulacji',
    plate: 'FOTEL — PRZEKRÓJ',
    view: 'Przekrój boczny',
    caption: 'Poszycie trzymają zaczepy do ramy i paski rzepowe do pianki — zdejmujesz je po wyjęciu fotela z auta (tom 4, s. 8-1184). Śruby fotela do podłogi: 55 N·m (s. 8-1135, 8-1175).',
    legend: ['Poszycie i pianka siedziska', 'Oparcie i mechanizm pochylania', 'Szyna regulacji przód–tył', 'Podstawa i silniki elektryki'],
  },
  panel: {
    id: 'panel',
    src: '/wnetrze-illustrations/panel-drzwi.svg',
    alt: 'Ilustracja techniczna panelu drzwi GMT400 odsuniętego od blachy drzwi: zaczepy retainerów na obwodzie panelu, śruba podłokietnika, klamka, panel przełączników i folia wodna na blasze drzwi',
    plate: 'PANEL DRZWI',
    view: 'Panel i folia wodna',
    caption: 'Panel trzymają retainery na obwodzie i jedna śruba podłokietnika pod zaślepką; podważaj retainery narzędziem J 38778, nie ciągnij za panel (tom 4, s. 8-1068). Folia wodna uszczelnia blachę drzwi przed wodą (s. 8-1071).',
    legend: ['Panel drzwi z retainerami', 'Śruba podłokietnika (2 N·m)', 'Klamka i panel przełączników', 'Folia wodna na blasze'],
  },
  sufit: {
    id: 'sufit',
    src: '/wnetrze-illustrations/podsufitka-dywan.svg',
    alt: 'Ilustracja techniczna przekroju kabiny GMT400: podsufitka z konsolą sufitową i osłonami przeciwsłonecznymi u góry oraz dywan z warstwą wygłuszenia na podłodze, fotele i progi po bokach',
    plate: 'PODSUFITKA · DYWAN',
    view: 'Przekrój kabiny',
    caption: 'Podsufitka schodzi po zdjęciu uchwytów, osłon, listew słupków i konsoli (tom 4, s. 8-1296); dywan wymaga zdjęcia foteli, progów i pasów (s. 8-1288). Kolejność renowacji: sufit przed dywanem i fotelami.',
    legend: ['Podsufitka i konsola sufitowa', 'Listwy słupków i uchwyty', 'Dywan na podłodze', 'Wygłuszenie pod dywanem'],
  },
};

export const WNETRZE_PARTS: GuidePart[] = [
  {
    id: 'nakladka-dashskin', name: 'Nakładka na deskę (molded dash cover)', number: 'DashSkin / Coverlay',
    fitment: 'dobieraj dokładnie pod generację deski: 88–94, 95–96 albo 97–99 z poduszką pasażera; kolor wg kodu trim ze SPID',
    note: 'Marki z planu poradnika sekcja 8. Nakładka klejona silikonem na starą deskę — nie naprawia połamanych mocowań pod spodem.',
    search: 'DashSkin Coverlay dash cover GMT400 1995 1999',
  },
  {
    id: 'deska-lmc', name: 'Nowa deska rozdzielcza (kompletna)', number: 'LMC 39-2442 / 39-2443',
    fitment: 'wg planu 39-2443 to lata 97–99 (z poduszką pasażera); drugi numer potwierdź w katalogu LMC dla swojego rocznika przed zamówieniem',
    note: 'Plan 9.11.2026: 39-2443 była wtedy niedostępna — dostępność i wysyłkę do PL sprawdź na bieżąco, ceny tu nie podajemy.',
    search: 'LMC Truck 39-2442 39-2443 dash pad',
  },
  {
    id: 'mata-dash', name: 'Mata na deskę (dash mat)', number: 'mata na deskę GMT400',
    fitment: 'pod generację deski i kształt nawiewów; nie zakrywaj modułu poduszki pasażera matą bez wycięcia',
    note: 'Najtańsze maskowanie i osłona przed słońcem — pęknięć nie naprawia.',
    search: 'dash mat cover GMT400 1995 1999',
  },
  {
    id: 'pokrowce', name: 'Pokrowce na fotele szyte na miarę', number: 'Coverking / CalTrend',
    fitment: 'pod typ fotela: kanapa, dzielona 60/40, kubełkowe, z podłokietnikami i zagłówkami; rok i nadwozie mają znaczenie',
    note: 'Marki z planu poradnika sekcja 8. Pokrowiec nie zastąpi zapadniętej pianki.',
    search: 'Coverking CalTrend seat covers GMT400 Tahoe Suburban',
  },
  {
    id: 'pianka-fotela', name: 'Pianka siedziska fotela', number: 'pianka fotela GMT400',
    fitment: 'strona kierowcy/pasażera i typ fotela (kubełkowy vs dzielona kanapa); porównaj kształt ze starą pianką',
    note: 'Manual: poszycie i pianka to osobne części, zdejmowane razem z fotela (tom 4, s. 8-1184).',
    search: 'GMT400 seat foam cushion replacement Tahoe Suburban',
  },
  {
    id: 'klipsy-paneli', name: 'Retainery / klipsy paneli drzwi', number: 'klipsy paneli drzwi GM',
    fitment: 'dobieraj po wzorze starego retainera — w panelu siedzą w gniazdach, w blasze w otworach',
    note: 'Manual każe wyjąć retainery z gniazd panelu i założyć nowe przed montażem (tom 4, s. 8-1068–8-1069). Kup zapas — stare pękają.',
    search: 'GM door panel retainer clips GMT400',
  },
  {
    id: 'folia-drzwi', name: 'Folia wodna drzwi + taśma butylowa', number: 'folia wodna / butyl',
    fitment: 'przytnij pod blachę drzwi swojego nadwozia; klej na obwodzie, przepusty wiązki uszczelnij',
    note: 'Manual: deflektor uszczelnia blachę wewnętrzną i chroni wnętrze przed wodą; mocowanie taśmą wodoodporną lub 3M 777 (tom 4, s. 8-1071).',
    search: 'door water deflector vapor barrier butyl tape',
  },
  {
    id: 'podsufitka-material', name: 'Materiał podsufitki z pianką + klej', number: 'materiał podsufitki',
    fitment: 'kolor wg kodu trim; klej wysokotemperaturowy do podsufitek, nie zwykły kontaktowy',
    note: 'Odpadająca tkanina to zwykle rozpadnięta pianka pod spodem — sam klej na starą piankę nie pomoże.',
    search: 'headliner fabric foam backed adhesive kit',
  },
  {
    id: 'dywan-zestaw', name: 'Zestaw dywanu formowanego', number: 'dywan GMT400',
    fitment: 'nadwozie (pickup/extended/crew/Suburban/Tahoe), napęd i konsola zmieniają wykrój; kolor wg SPID',
    note: 'Manual przewiduje osobne procedury dywanu dla pickupa, Suburbana i Utility (tom 4, s. 8-1287–8-1291).',
    search: 'molded carpet kit GMT400 Suburban Tahoe',
  },
  {
    id: 'mata-wygluszajaca', name: 'Mata wygłuszająca (butylowa)', number: 'mata wygłuszająca',
    fitment: 'podłoga, drzwi i dach pod podsufitką; nie zaklejaj odpływów i wiązek',
    note: 'Kładź na suchą, czystą blachę — mata na wilgotną podłogę zamknie wilgoć i przyspieszy korozję.',
    search: 'sound deadening mat butyl car',
  },
  {
    id: 'srodek-winyl', name: 'Środek do winylu i skóry', number: 'GM 1050214',
    fitment: 'winyl, skóra i plastiki deski/paneli; najpierw próba w niewidocznym miejscu',
    note: 'Numer z manuala: czyszczenie winylu ciepłą wodą z łagodnym mydłem, trudne plamy środkiem GM 1050214 lub odpowiednikiem (tom 4, s. 8-1326).',
    search: 'GM 1050214 vinyl leather cleaner',
  },
  {
    id: 'proszek-czyszczacy', name: 'Proszek czyszczący do tapicerki', number: 'GM 1050429',
    fitment: 'tkanina foteli, dywan, panele; nie zalewaj materiału, pracuj pianą',
    note: 'Numer z manuala do plam tłustych i czyszczenia całych paneli tkaniny (tom 4, s. 8-1326–8-1327).',
    search: 'GM 1050429 multi purpose powdered cleaner',
  },
];

export const WNETRZE_TOOLS: GuideTool[] = [
  { name: 'Narzędzie do paneli (odpowiednik J 38778)', search: 'trim panel remover tool set', note: 'Manual wymaga J 38778 do podważania retainerów panelu drzwi (tom 4, s. 8-1068); plastikowe łopatki chronią lakier i panel.' },
  { name: 'Zestaw nasadek i torxów 7 mm', search: '7mm socket torx set automotive', note: 'Śruby nawiewu odmrażania przy nakładce DashSkin 95–96 to 7 mm (instrukcja producenta nakładki).' },
  { name: 'Klucz dynamometryczny mały i średni', search: 'torque wrench 2-60 Nm', note: 'Zakres od 2 N·m (śruby górne deski, podłokietnik) do 55 N·m (fotele, pasy) wg tom 4.' },
  { name: 'Szczypce do pierścieni tapicerskich', search: 'hog ring pliers upholstery', note: 'Do poszyć foteli mocowanych pierścieniami; część poszyć GMT400 trzymają zaczepy i rzepy (tom 4, s. 8-1184).' },
  { name: 'Odkurzacz piorący / ekstraktor', search: 'upholstery extractor vacuum cleaner', note: 'Manual: nie zalewaj tkaniny, pracuj pianą i susz od razu, żeby nie było zacieków (tom 4, s. 8-1327).' },
  { name: 'Smar silikonowy do uszczelek', search: 'silicone grease weatherstrip', note: 'Cienka warstwa na uszczelki: wydłuża życie, poprawia szczelność i pomaga na skrzypienia (tom 4, s. 8-1328).' },
  { name: 'Multimetr i lampka próbna', search: 'digital multimeter automotive test light', note: 'Elektryka foteli: manual diagnozuje zasilanie i masę lampką próbną na złączu przełącznika (tom 4, s. 8-1167). Nie mierz obwodów SIR zwykłym miernikiem.' },
  { name: 'Osłona przeciwsłoneczna na szybę', search: 'windshield sun shade truck', note: 'Słońce i ciepło to główna przyczyna pękania desek — osłona spowalnia degradację plastiku.' },
];

export const WNETRZE_VALUES: GuideValue[] = [
  { label: 'Śruby górne deski do grodzi', value: '2 N·m (18 lb·in) — 3 śruby', source: 'GM 1999 tom 4, s. 8-685' },
  { label: 'Śruby obrotowe deski (pivot, L/P)', value: '20 N·m (15 lb·ft)', source: 'GM 1999 tom 4, s. 8-685' },
  { label: 'Śruby wspornika poduszki pasażera (PSIR)', value: '20 N·m (15 lb·ft)', source: 'GM 1999 tom 4, s. 8-685, 8-691' },
  { label: 'Nakrętki schowka deski', value: '10 N·m (89 lb·in) — 4 nakrętki', source: 'GM 1999 tom 4, s. 8-682' },
  { label: 'Wzmocnienie osłony kolan / wspornik deflektora', value: '7 N·m (62 lb·in) / 3 N·m (27 lb·in)', source: 'GM 1999 tom 4, s. 8-685' },
  { label: 'SIR: energia rezerwowa SDM', value: 'do 10 minut po odłączeniu zasilania — wyłącz SIR procedurą, nie samym odpięciem akumulatora', source: 'GM 1999 tom 4, s. 9-120' },
  { label: 'SIR: kontrolka AIR BAG po włączeniu', value: 'miga 7 razy i gaśnie; inaczej diagnostyka SIR', source: 'GM 1999 tom 4, s. 9-121, 9-153' },
  { label: 'Śruby fotela przedniego do podłogi', value: '55 N·m (41 lb·ft)', source: 'GM 1999 tom 4, s. 8-1135, 8-1175' },
  { label: 'Mechanizm pochylania / zawias oparcia', value: '30 N·m (22 lb·ft) / 35 N·m (26 lb·ft)', source: 'GM 1999 tom 4, s. 8-1135' },
  { label: 'Regulacja fotela: do fotela / nakrętki podstawy', value: '25 N·m (18 lb·ft) / 45 N·m (33 lb·ft)', source: 'GM 1999 tom 4, s. 8-1135' },
  { label: 'Fotel tylny: śruby / wsporniki', value: '17 N·m (13 lb·ft) / 55 N·m (41 lb·ft)', source: 'GM 1999 tom 4, s. 8-1135' },
  { label: 'Kotwy pasów bezpieczeństwa', value: 'zwykle 55 N·m (41 lb·ft); część klamer 42 N·m (31 lb·ft) wg pozycji', source: 'GM 1999 tom 4, s. 9-3' },
  { label: 'Śruba podłokietnika panelu drzwi', value: '2 N·m (18 lb·in)', source: 'GM 1999 tom 4, s. 8-1069' },
  { label: 'Nakładka deski: schnięcie silikonu', value: '6–8 godzin pod dociskiem, bez ruszania', source: 'instrukcje DashSkin 95–96 i Coverlay' },
  { label: 'Plamy nietłuste: roztwór sody', value: '5 ml (1 łyżeczka) sody na 250 ml letniej wody', source: 'GM 1999 tom 4, s. 8-1328' },
  { label: 'Kod koloru 52I', value: 'NIEPEWNE: źródła wtórne podają light neutral i medium neutral — rozstrzyga próbka/kod trim, nie sam kod', source: 'plan poradników sekcja 8; listy RPO wtórne' },
];

const GM4 = 'Manual serwisowy GM 1999 C/K Truck, tom 4 (Body and Accessories, Restraints)';
const PLAN = 'Plan poradników GMT400, sekcja 8 Wnętrze (numery LMC, marki, 52I do weryfikacji)';
const PISTONS = 'Pistons News, „Why Every OBS Dash Cracks” (przyczyny pękania, generacje desek, drabina opcji): https://pistonspr.com/news/story/why-every-obs-dash-cracks-the-gmt400-dashboard-problem';
const DASHSKIN = 'DashSkin, instrukcja nakładki 95–96 (kod trim w schowku, śruby 7 mm, silikon 6–8 h): https://dashskin.com/blogs/news/how-to-install-a-dashskin-on-your-95-96-chevy-and-gm-trucks-and-suvs';
const FORUM_DASH = 'Forum gmt400.com, wątek „Dash replacement” (opinie właścicieli, 95+ i różnica 97+ z poduszką): https://www.gmt400.com/threads/dash-replacement.17137/';
const L = {
  rpo: { href: '/narzedzia/rpo', label: 'Dekoder RPO' },
  modele: { href: '/modele', label: 'Modele GMT400' },
  kody: { href: '/kody-obd', label: 'Kody błędów (SIR: kody B)' },
  rozruch: { href: '/poradniki/rozruch-ladowanie', label: 'Przewodnik: rozruch i ładowanie' },
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  zamiennosc: { href: '/narzedzia/czy-ta-czesc-pasuje', label: 'Czy ta część pasuje (zamienność)' },
  usterki: { href: '/usterki', label: 'Baza usterek' },
  momenty: { href: '/momenty-dokrecania', label: 'Momenty dokręcania' },
};

export const WNETRZE_START = 'E0';

export const WNETRZE_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start',
    title: 'Wnętrze — co chcesz naprawić?',
    short: 'Deska, kolor ze SPID, fotele, panele, podsufitka, dywan, wilgoć i skrzypienia.',
    graphic: 'deska',
    sections: [
      {
        heading: 'Zasada: najpierw generacja i kolor, potem zakupy',
        body: [
          'Wnętrze GMT400 ma trzy generacje deski: 1988–94 (kanciasta), 1995–96 (nowa, poduszka tylko kierowcy) i 1997–99 (poduszka także pasażera, inna prawa strona deski). Części przez granicę 1994/95 nie pasują wprost, a nakładka czy deska 95–96 nie zastąpi wersji 97–99.',
          'Kolor dobieraj z kodu trim na naklejce SPID w schowku, nie ze zdjęcia w ogłoszeniu. Kod 52I jest niejednoznaczny w źródłach wtórnych (light vs medium neutral) — oznaczamy go jako niepewny i wymagamy próbki.',
        ],
        bullets: [
          'Praca przy desce i kolumnie w autach z poduszkami: najpierw procedura wyłączenia SIR (tom 4, s. 9-120).',
          'Momenty foteli i pasów to elementy bezpieczeństwa: 55 N·m, nie „na wyczucie”.',
          'Renowacja całości: podsufitka → deska → dywan/wygłuszenie → panele → fotele.',
        ],
      },
    ],
    links: [L.rpo, L.modele, L.diagnoza, L.zamiennosc],
    answers: [
      { label: 'Pęknięta deska rozdzielcza', next: 'A1' },
      { label: 'Jaki mam kolor wnętrza? (RPO/SPID)', next: 'A2' },
      { label: 'Fotele: pianka, poszycie, elektryka', next: 'A3' },
      { label: 'Panele drzwi, podsufitka, dywan', next: 'A4' },
      { label: 'Wilgoć, zapach, skrzypienia', next: 'A5' },
      { label: 'Czyszczenie i konserwacja', next: 'A6' },
    ],
    sources: [`${GM4}, s. 8-686–8-693 (deska), 9-120–9-121 (SIR)`, PISTONS, PLAN],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Pęknięta deska — nakładka, naprawa czy wymiana?',
    short: 'Cztery opcje z planu: nakładka, naprawa miejscowa, nowa LMC, używana.',
    graphic: 'deska',
    sections: [
      {
        heading: 'Dlaczego deski pękają',
        body: [
          'Deska dostaje najwięcej słońca i ciepła w kabinie. UV i temperatura degradują plastik i wypędzają plastyfikatory, materiał twardnieje i kurczy się, a codzienne cykle nagrzewania koncentrują naprężenia przy nawiewach odmrażania, śrubach, zaczepach i narożnikach. Dlatego pęknięcia powtarzają się w tych samych miejscach, a auto garażowane starzeje się wolniej niż stojące na słońcu.',
        ],
      },
      {
        heading: 'Drabina opcji',
        bullets: [
          'Mata: maskuje i osłania przed słońcem, nic nie naprawia.',
          'Nakładka formowana (DashSkin/Coverlay): klejona na starą deskę, wygląda blisko fabryki, gdy podstawa i mocowania są całe.',
          'Naprawa miejscowa: tylko małe pęknięcia na zdrowej, niekruszącej się desce.',
          'Nowa deska LMC 39-2442/39-2443 albo używana: pełna wymiana nośnika, najwięcej pracy, jedyna opcja przy połamanych mocowaniach.',
        ],
      },
    ],
    links: [L.rpo, L.zamiennosc, L.modele],
    answers: [
      { label: 'Którą generację deski mam?', next: 'T1' },
      { label: 'Oceń skalę uszkodzenia', next: 'T2' },
      { label: 'Demontaż deski krok po kroku', next: 'T3' },
    ],
    sources: [PISTONS, PLAN, FORUM_DASH],
  },
  A2: {
    id: 'A2', kind: 'question',
    title: 'Kolor wnętrza — kod trim ze SPID',
    short: 'Naklejka SPID w schowku podaje kody RPO, w tym kolor i materiał wnętrza.',
    sections: [
      {
        heading: 'Gdzie szukać i co odczytać',
        body: [
          'Naklejka SPID (Service Parts Identification) w GMT400 jest zwykle w schowku pasażera i listuje kody RPO wyposażenia fabrycznego. Instrukcja nakładki DashSkin każe przed zamówieniem znaleźć kod trim w schowku i porównać go z tabelą kolorów producenta.',
          'Kody wnętrza kończą się zwykle na I (kolor wykończenia) oraz C/D i pokrewne (kombinacja materiału i koloru). Znaczenie kodu zależy od rocznika i modelu — ten sam kod w innym roczniku może oznaczać inny odcień.',
        ],
        bullets: [
          '52I: NIEPEWNE — źródła wtórne podają light neutral i medium neutral; nie zamawiaj koloru z samego kodu.',
          'Zdjęcie SPID zrób przed demontażem deski/schowka — potem naklejka może zniknąć z autem dawcy.',
          'Próbkę koloru porównuj na elemencie mało nasłonecznionym (np. pod fotelem), nie na wyblakłej desce.',
        ],
      },
    ],
    links: [L.rpo, L.modele, L.zamiennosc],
    answers: [
      { label: 'Odczyt SPID krok po kroku', next: 'T4' },
      { label: 'Kolor znany — dobieram deskę/nakładkę', next: 'A1' },
      { label: 'Kolor znany — dobieram pokrowce/dywan', next: 'A3' },
    ],
    sources: [DASHSKIN, PLAN],
  },
  A3: {
    id: 'A3', kind: 'question',
    title: 'Fotele — pianka, poszycie, mechanizmy, elektryka',
    short: 'Zapadnięte siedzisko to pianka, przetarcie to poszycie, brak ruchu to elektryka/szyna.',
    graphic: 'fotel',
    sections: [
      {
        heading: 'Rozdziel trzy różne problemy',
        bullets: [
          'Siedzisz „w fotelu”, boczki nie trzymają: pianka straciła sprężystość albo rama/wsporniki są pęknięte.',
          'Przetarty boczek, pęknięte szwy, plamy: poszycie albo pokrowce na miarę.',
          'Fotel elektryczny nie jeździ / nie grzeje / lędźwie nie pompują: zasilanie, masa, przełącznik, silnik, kabel napędowy albo mata grzewcza.',
          'Luz i stukanie przy ruszaniu: szyna regulacji, jej mocowanie albo mechanizm pochylania.',
        ],
        body: [
          'Manual rozdziela fotel na ramę siedziska, poszycie z pianką, ramę oparcia, mechanizm pochylania, podstawę (riser) i regulator (adjuster) — każdą część wymienia się osobno (tom 4, s. 8-1173–8-1227).',
        ],
      },
    ],
    links: [L.momenty, L.diagnoza, L.zamiennosc],
    answers: [
      { label: 'Pianka, poszycie, pokrowce', next: 'T5' },
      { label: 'Mechanizm i elektryka fotela', next: 'T6' },
      { label: 'Wyjęcie fotela z auta', next: 'T5' },
    ],
    sources: [`${GM4}, s. 8-1135 (momenty), 8-1174–8-1185 (fotel i poszycie)`],
  },
  A4: {
    id: 'A4', kind: 'question',
    title: 'Panele drzwi, podsufitka i dywan',
    short: 'Panel na retainerach, podsufitka na listwach, dywan pod fotelami i progami.',
    graphic: 'panel',
    sections: [
      {
        heading: 'Kolejność i pułapki',
        bullets: [
          'Panel drzwi: retainery pękają — kup zapas przed demontażem, nie po.',
          'Podsufitka: opadająca tkanina oznacza rozpadniętą piankę; wymieniaj materiał z pianką, nie klej starej.',
          'Dywan: formowany pod nadwozie; przy okazji sprawdź podłogę, wygłuszenie i źródła wilgoci.',
          'Folia wodna w drzwiach po każdej interwencji musi wrócić szczelna, inaczej woda wejdzie do kabiny.',
        ],
      },
    ],
    links: [L.zamiennosc, L.usterki, L.modele],
    answers: [
      { label: 'Panel drzwi krok po kroku', next: 'T7' },
      { label: 'Podsufitka opada / jest brudna', next: 'T8' },
      { label: 'Dywan i wygłuszenie', next: 'T9' },
    ],
    sources: [`${GM4}, s. 8-1068–8-1072 (panel i folia), 8-1288–8-1296 (dywan, podsufitka)`],
  },
  A5: {
    id: 'A5', kind: 'question',
    title: 'Wilgoć, zapachy i skrzypienia',
    short: 'Najpierw źródło wody, potem suszenie i czyszczenie; skrzypienie lokalizuj naciskiem.',
    sections: [
      {
        heading: 'Zapach to objaw, nie przyczyna',
        body: [
          'Stęchlizna wraca, dopóki dywan i wygłuszenie są mokre. Typowe wejścia wody to nieszczelna folia wodna drzwi, uszczelki drzwi i szyb, odpływy oraz przecieki z nagrzewnicy. Folia wodna ma uszczelniać blachę wewnętrzną drzwi i chronić wnętrze przed wodą (tom 4, s. 8-1071).',
          'Skrzypienia biorą się z tarcia plastików i suchych uszczelek. Manual zaleca cienką warstwę smaru silikonowego na uszczelki: wydłuża ich życie, poprawia szczelność i pomaga usuwać skrzypienia (s. 8-1328), a dla tylnej klapy podaje osobną procedurę regulacji odbojników (s. 8-892).',
        ],
      },
    ],
    links: [L.diagnoza, L.usterki],
    answers: [
      { label: 'Szukam źródła wilgoci', next: 'T10' },
      { label: 'Lokalizuję skrzypienie/stukanie', next: 'T11' },
      { label: 'Czyszczenie po zalaniu', next: 'A6' },
    ],
    sources: [`${GM4}, s. 8-892 (skrzypienia), 8-1071 (folia wodna), 8-1328 (uszczelki)`],
  },
  A6: {
    id: 'A6', kind: 'question',
    title: 'Czyszczenie i konserwacja wnętrza',
    short: 'Winyl, tkanina, skóra i pasy czyszczą się inaczej — manual podaje środki i kolejność.',
    sections: [
      {
        heading: 'Zasady z manuala',
        bullets: [
          'Winyl: ciepła woda z łagodnym mydłem, namoczyć, trzeć czystą wilgotną szmatką; smoła/asfalt/pasta do butów od razu, środkiem GM 1050214 lub odpowiednikiem.',
          'Tkanina: nie zalewaj, pracuj pianą proszku GM 1050429, czyść cały panel, susz od razu, żeby nie było zacieków.',
          'Pasy: tylko łagodne mydło z wodą i miękka szczotka; nie wybielaj i nie farbuj taśmy.',
          'Uszczelki: cienki smar silikonowy czystą szmatką.',
        ],
      },
    ],
    links: [L.usterki, L.diagnoza],
    answers: [
      { label: 'Czyszczenie wg materiału krok po kroku', next: 'T12' },
      { label: 'Plamy tłuste i nietłuste', next: 'T12' },
      { label: 'Konserwacja deski przed słońcem', next: 'T2' },
    ],
    partIds: ['srodek-winyl', 'proszek-czyszczacy'],
    sources: [`${GM4}, s. 8-1326–8-1328 (czyszczenie, pasy, uszczelki)`],
  },

  T1: {
    id: 'T1', kind: 'check',
    title: 'Generacja deski: 88–94 vs 95–96 vs 97–99',
    short: 'Kanciasta bez poduszek, nowa z poduszką kierowcy, nowa z dwiema poduszkami.',
    graphic: 'deska',
    level: 'każdy',
    sections: [
      {
        heading: 'Rozpoznanie po wyglądzie i wyposażeniu',
        bullets: [
          '1988–94: kanciasta deska, przyciski klimy i radia, brak poduszki w kierownicy w większości wersji; części nie pasują do deski 95+.',
          '1995–96: zaokrąglona deska, pokrętła klimy, poduszka kierowcy, po prawej schowek/zagłębienie bez modułu pasażera. Nakładka DashSkin ma osobną wersję 95–96.',
          '1997–99: ta sama bryła, ale prawa strona kryje moduł poduszki pasażera; wg planu deska LMC 39-2443 to właśnie 97–99. W pickupach bywa wyłącznik poduszki pasażera kluczykiem.',
          'Ciężkie wersje o wyższym GVWR mogły mieć inną konfigurację poduszki pasażera — rozstrzyga wyposażenie konkretnego auta i VIN, nie sam rocznik z ogłoszenia.',
        ],
        body: [
          'Manual 1999 opisuje SIR z poduszką kierowcy w piaście kierownicy i poduszką pasażera po prawej stronie deski, współpracującą z pasami i osłonami kolan (tom 4, s. 9-151). Forumowa relacja z wymiany deski 95+ zaznacza, że 97+ różni się poduszką pasażera, choć idea demontażu jest ta sama.',
        ],
      },
    ],
    links: [L.modele, L.zamiennosc, L.kody],
    answers: [
      { label: 'Generacja znana — oceń uszkodzenie', next: 'T2' },
      { label: 'Kolor deski ze SPID', next: 'T4' },
    ],
    sources: [PISTONS, FORUM_DASH, `${GM4}, s. 9-151 (SIR)`, PLAN],
  },
  T2: {
    id: 'T2', kind: 'check',
    title: 'Ocena deski: pęknięcie, kruszenie czy mocowania?',
    short: 'Nakładka wymaga zdrowej podstawy; połamane mocowania wymagają wymiany deski.',
    level: 'każdy',
    sections: [
      {
        heading: 'Test w czterech miejscach',
        steps: [
          'Obejrzyj górę przy nawiewach odmrażania, narożniki i okolice śrub — tam pęknięcia zaczynają się najczęściej.',
          'Naciśnij lekko okolice pęknięć: zdrowy plastik jest sprężysty, zdegradowany kruszy się i łamie zaczepy przy demontażu listew.',
          'Sprawdź, czy deska rusza się względem grodzi i czy ramka zegarów trzyma się na zaczepach — luźna deska i wypadająca ramka wskazują połamane mocowania.',
          'Zdejmij tylko tyle listew, ile trzeba do oceny; kruche zaczepy łamią się przy podważaniu, więc pracuj plastikowymi łopatkami.',
        ],
        bullets: [
          'Małe pęknięcia, podstawa zdrowa → naprawa miejscowa albo nakładka.',
          'Duże pęknięcia, ubytki, ale obwód i mocowania całe → nakładka formowana.',
          'Kruszenie, brakujące fragmenty, połamane mocowania → nowa LMC albo używana deska tej samej generacji.',
        ],
      },
    ],
    links: [L.zamiennosc, L.usterki],
    answers: [
      { label: 'Podstawa zdrowa — nakładka', next: 'R1' },
      { label: 'Małe pęknięcia — naprawa miejscowa', next: 'R2' },
      { label: 'Kruszy się / mocowania połamane — wymiana', next: 'R3' },
    ],
    partIds: ['nakladka-dashskin', 'mata-dash'],
    sources: [PISTONS, PLAN],
  },
  T3: {
    id: 'T3', kind: 'check',
    title: 'Demontaż deski krok po kroku + bezpieczeństwo SIR',
    short: 'Akumulator, wyłączenie SIR, kolumna, złącza, śruby pivot i górne, deska na zewnątrz.',
    graphic: 'deska',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Bezpieczeństwo SIR — najpierw',
        body: [
          'Moduł SDM trzyma energię rezerwową do 10 minut po odłączeniu zasilania, więc samo odpięcie akumulatora nie wyłącza poduszek. Manual każe przy pracy przy SIR lub jego wiązce wyłączyć układ procedurą: koła prosto, zapłon OFF, kluczyk wyjęty, bezpiecznik AIR BAG wyjęty, żółte złącza kierowcy i pasażera u podstawy kolumny rozpięte po zdjęciu blokad CPA (tom 4, s. 9-120–9-121).',
          'Nie mierz obwodów poduszek zwykłym miernikiem i nie podawaj napięcia na moduły. Po montażu włącz SIR w odwrotnej kolejności, stań z dala od poduszek i sprawdź kontrolkę: miga 7 razy i gaśnie.',
        ],
      },
      {
        heading: 'Demontaż nośnika deski (95–99, skrót procedury GM)',
        steps: [
          'Odłącz ujemny kabel akumulatora i wyłącz SIR jak wyżej.',
          'Od strony komory silnika: śruby centrum przekaźników, złącze grodziowe i jego wiązki, zbiornik płynu chłodzącego, przewód anteny.',
          'W kabinie: osłona kolan, śruba zaciskowa wału kierownicy, przednie śruby progów, panele słupków A, uchwyt zwalniania hamulca postojowego.',
          'Zdejmij poprzeczkę rurową, wspornik deflektora kolan i kolumnę kierownicy po rozpięciu złączy i linki zmiany biegów.',
          'Dźwignie: gałka reduktora do góry (S4WD w 4-LO), dźwignia manualnej skrzyni, konsola podłogowa jeśli trzeba.',
          'Wykręć dolne śruby pivot deski L/P, drzwi schowka i schowek, dwie śruby deski przez otwór schowka, śrubę wspornika środkowego i trzy górne śruby do grodzi.',
          'Odsuń deskę od grodzi i rozepnij złącza: SDM, moduł HVAC, wiązkę silnika 22-pin, włącznik stopu, moduł VSS, przełączniki i linki HVAC — dopiero wtedy wyjmij deskę z auta.',
          'Przełóż na nową deskę: przełączniki, ramkę zegarów, zegary, radio, klimę, nawiewy, schowek, wiązkę i moduł poduszki pasażera z jego wspornikiem.',
        ],
        bullets: [
          'Montaż odwrotnie; momenty: górne śruby 2 N·m, pivot i wspornik poduszki 20 N·m, nakrętki schowka 10 N·m.',
          'Sama wymiana schowka lub prac z tyłu deski: manual pozwala obrócić deskę na śrubach pivot po zdjęciu kolumny, bez pełnego wyjmowania (s. 8-683–8-685).',
          'Fotografuj każde złącze i śrubę — większość drobnych części wraca na nową deskę.',
        ],
      },
    ],
    links: [L.kody, L.rozruch, L.momenty, L.diagnoza],
    answers: [
      { label: 'Deska zdjęta — finał wymiany', next: 'R3' },
      { label: 'Zamiast wymiany: nakładka', next: 'R1' },
    ],
    partIds: ['deska-lmc'],
    toolNames: ['Zestaw nasadek i torxów 7 mm', 'Klucz dynamometryczny mały i średni'],
    sources: [`${GM4}, s. 8-683–8-693 (obracanie i wymiana deski), 9-120–9-121 (SIR)`],
  },
  T4: {
    id: 'T4', kind: 'check',
    title: 'SPID i kod trim krok po kroku',
    short: 'Schowek, zdjęcie naklejki, kody na I/C/D, dekoder RPO i próbka koloru.',
    level: 'każdy',
    sections: [
      {
        heading: 'Procedura',
        steps: [
          'Otwórz schowek pasażera i znajdź białą naklejkę SPID z rzędami trzyznakowych kodów RPO; zrób ostre zdjęcie całości.',
          'Wypisz kody kończące się na I oraz kody kombinacji materiału (C/D i pokrewne) — to one opisują kolor i materiał wnętrza.',
          'Sprawdź kody w dekoderze RPO, pamiętając, że znaczenie zależy od rocznika i modelu.',
          'Porównaj odcień z próbką producenta nakładki/pokrowców na elemencie mało wyblakłym.',
          'Przy 52I traktuj wynik jako niepewny: źródła wtórne rozjeżdżają się między light neutral a medium neutral, więc rozstrzyga próbka, nie kod.',
        ],
        bullets: [
          'Brak naklejki: szukaj kodów w dokumentacji auta albo dobieraj kolor próbką z ukrytego elementu; VIN sam nie podaje koloru wnętrza wprost.',
          'Deska, panele i fotele mogły być wymieniane — SPID opisuje fabrykę, niekoniecznie obecny stan.',
        ],
      },
    ],
    links: [L.rpo, L.modele, L.zamiennosc],
    answers: [
      { label: 'Kolor potwierdzony próbką — finał', next: 'R4' },
      { label: 'Kod niepewny (np. 52I) — finał z próbką', next: 'R4' },
    ],
    sources: [DASHSKIN, PLAN],
  },
  T5: {
    id: 'T5', kind: 'check',
    title: 'Fotel: wyjęcie, pianka, poszycie i pokrowce',
    short: 'Śruby 55 N·m, złącza elektryki, poszycie na zaczepach i rzepach do pianki.',
    graphic: 'fotel',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Wyjęcie fotela przedniego (kubełkowego)',
        steps: [
          'Zdejmij osłonę podstawy fotela, wykręć śruby mocujące fotel do podłogi.',
          'Rozepnij złącza elektryczne po stronie kierowcy i pasażera, jeśli występują.',
          'Wyjmij fotel z auta; przy dzielonej kanapie pamiętaj o śrubach pasa do podłogi.',
          'Montaż: śruby fotela i pasa 55 N·m, osłona podstawy na końcu.',
        ],
      },
      {
        heading: 'Poszycie i pianka siedziska',
        steps: [
          'Na wyjętym fotelu podnieś dolną część poszycia oparcia, zdejmij przełącznik elektryki i rączkę pochylania, rozepnij złącza.',
          'Zwolnij zaczepy poszycia siedziska z ramy i zdejmij poszycie z pianki; paski rzepowe trzymają poszycie do pianki.',
          'Oceń piankę: zapadnięta, popękana albo nasiąknięta wymaga wymiany, samo nowe poszycie nie przywróci kształtu.',
          'Załóż poszycie na piankę, zapnij rzepy i zaczepy do ramy, wróć z rączką, przełącznikiem i fotelem do auta.',
        ],
        bullets: [
          'Pokrowce Coverking/CalTrend z planu to opcja bez rozbierania fotela, ale pod zapadniętą pianką dalej będziesz siedział nisko.',
          'Tapicer lokalny może przeszyć poszycie i odbudować piankę — w planie brak cen PL, wycenę bierz z próbką materiału i kodem trim.',
        ],
      },
    ],
    links: [L.momenty, L.rpo, L.zamiennosc],
    answers: [
      { label: 'Pianka/poszycie/pokrowce — finał', next: 'R5' },
      { label: 'Fotel nie jeździ elektrycznie', next: 'T6' },
    ],
    partIds: ['pianka-fotela', 'pokrowce'],
    toolNames: ['Szczypce do pierścieni tapicerskich', 'Klucz dynamometryczny mały i średni'],
    sources: [`${GM4}, s. 8-1174–8-1175 (fotel), 8-1184 (poszycie i pianka), 8-1135 (momenty)`, PLAN],
  },
  T6: {
    id: 'T6', kind: 'check',
    title: 'Fotel: mechanizmy i elektryka',
    short: 'System check kierunków, zasilanie i masa, silnik, kabel napędowy, mata grzewcza.',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Test funkcji jak w manualu',
        steps: [
          'Przełącznik regulacji w każdą pozycję: fotel ma jechać w zadanym kierunku; osobno przód–tył, pochylenie przodu i pochylenie tyłu.',
          'Lędźwie: pompuj i spuszczaj przełącznikiem; grzanie: LOW i HIGH przy zapłonie ON, po stronie pasażera z zapiętym pasem.',
          'Nic nie działa: lampką próbną sprawdź zasilanie i masę na złączu przełącznika regulacji; brak zasilania to przerwa od skrzynki bezpieczników, brak masy to przerwa do punktu masowego.',
          'Działa pochylanie, nie działa przód–tył (albo odwrotnie): podejrzany silnik, kabel napędowy albo przekładnia danego kierunku.',
          'Ciężki ruch i luzy: smar litowy na wózki i ślizgi regulatora; luźna lub zacinająca się przekładnia do dokręcenia albo wymiany, zużyte wózki dają luz poprzeczny.',
        ],
        bullets: [
          'Ręczna regulacja nie odblokowuje/nie blokuje: manual ma osobne procedury regulatora ręcznego — sprawdź cięgna i zapadki szyn.',
          'Momenty: regulator do fotela 25 N·m, nakrętki podstawy 45 N·m, mechanizm pochylania 30–35 N·m.',
          'Nie zwieraj przewodów na chybił trafił; manual używa zworek z bezpiecznikiem do testów silników.',
        ],
      },
    ],
    links: [L.diagnoza, L.rozruch, L.momenty, L.kody],
    answers: [
      { label: 'Elektryka/mechanizm — finał', next: 'R6' },
      { label: 'Problemem jest pianka/poszycie', next: 'T5' },
    ],
    toolNames: ['Multimetr i lampka próbna'],
    sources: [`${GM4}, s. 8-1159 (system check), 8-1166–8-1167 (regulator i elektryka), 8-1135 (momenty)`],
  },
  T7: {
    id: 'T7', kind: 'check',
    title: 'Panel drzwi krok po kroku',
    short: 'Akumulator, ramka klamki, przełączniki, śruba podłokietnika, retainery J 38778.',
    graphic: 'panel',
    level: 'każdy',
    sections: [
      {
        heading: 'Demontaż panelu przednich drzwi',
        steps: [
          'Odłącz ujemny kabel akumulatora.',
          'Zdejmij ramkę klamki wewnętrznej i korbkę szyby, jeśli występuje; rozepnij panel przełączników elektryki.',
          'Zdejmij górne przedłużenie panelu, podważ zaślepkę śruby podłokietnika i wykręć śrubę.',
          'Narzędziem J 38778 lub plastikową łopatką podważ retainery z gniazd na obwodzie panelu; rozepnij lampkę kurtuazyjną.',
          'Zdejmij panel, wyjmij retainery z gniazd panelu i wymień połamane na nowe.',
        ],
        bullets: [
          'Montaż odwrotnie: retainery najpierw w panel, potem docisk panelu do blachy; śruba podłokietnika tylko 2 N·m.',
          'Przy okazji sprawdź folię wodną: uszczelnia blachę wewnętrzną, mocowana taśmą wodoodporną lub 3M 777; porwaną wymień, nie zostawiaj.',
          'Przełączniki, klamka i głośnik testuj przed dociskiem panelu na gotowo.',
        ],
      },
    ],
    links: [L.rozruch, L.zamiennosc, L.usterki],
    answers: [
      { label: 'Panel i folia — finał', next: 'R7' },
      { label: 'Woda w kabinie po deszczu', next: 'T10' },
    ],
    partIds: ['klipsy-paneli', 'folia-drzwi'],
    toolNames: ['Narzędzie do paneli (odpowiednik J 38778)'],
    sources: [`${GM4}, s. 8-1068–8-1069 (panel), 8-1071 (folia wodna)`],
  },
  T8: {
    id: 'T8', kind: 'check',
    title: 'Podsufitka: demontaż i nowy materiał',
    short: 'Uchwyty, osłony, listwy słupków, konsola i lampki — potem płyta na zewnątrz.',
    graphic: 'sufit',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Demontaż (przykład Suburban)',
        steps: [
          'Zdejmij uchwyty pasażerów, osłony przeciwsłoneczne, listwy słupków przednich, haczyki na ubrania i lampki sufitowe.',
          'Zdejmij panel sterowania tylną klimą, górne listwy szyby, osłony górnych mocowań pasów i listwy słupków środkowych/tylnych.',
          'Zdejmij konsolę sufitową i dopiero wtedy opuść płytę podsufitki; w pickupie/extended/crew zakres listew jest mniejszy, idea ta sama.',
          'Montaż odwrotnie: konsola, listwy i osłony wracają przed uchwytami i osłonami.',
        ],
        bullets: [
          'Opadająca tkanina = rozpadnięta pianka pod materiałem; zedrzyj stary materiał i piankę do płyty, klej nowy materiał z pianką klejem do podsufitek.',
          'Kolor materiału dobieraj próbką do kodu trim; podsufitka zwykle jest jaśniejsza od foteli.',
          'Przy zdjętej podsufitce to najlepszy moment na matę wygłuszającą dachu i sprawdzenie przecieków.',
        ],
      },
    ],
    links: [L.rpo, L.zamiennosc],
    answers: [
      { label: 'Podsufitka i dywan — finał', next: 'R8' },
      { label: 'Plamy na podsufitce — czyszczenie', next: 'T12' },
    ],
    partIds: ['podsufitka-material', 'mata-wygluszajaca'],
    sources: [`${GM4}, s. 8-1294–8-1297 (podsufitki wg nadwozia)`],
  },
  T9: {
    id: 'T9', kind: 'check',
    title: 'Dywan i wygłuszenie podłogi',
    short: 'Fotele, progi, pasy i listwy na zewnątrz; podłoga do inspekcji przed nowym dywanem.',
    graphic: 'sufit',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Demontaż dywanu (przykład Suburban)',
        steps: [
          'Zdejmij zwijacze pasów przednich, listwy progów, konsolę/dźwignię reduktora, kanał ogrzewania i panele boczne nóg.',
          'Wykręć kotwy pasów środkowych, listwy szyn foteli i śruby foteli; wyjmij fotele przednie.',
          'Zdejmij listwy progów tylnych i wyjmij kanapę tylną po odkręceniu jej śrub i kotew pasów.',
          'Zdejmij uchwyty, górne mocowania pasów, listwy słupków B i C, kratki nawiewów podłogowych i wyjmij dywan.',
        ],
        bullets: [
          'Pickup i Utility mają krótsze procedury, ale zasada ta sama: dywan schodzi dopiero po fotelach, progach i pasach (s. 8-1287–8-1291).',
          'Na gołej podłodze szukaj korozji, mokrego wygłuszenia i śladów wody; mata wygłuszająca tylko na suchą blachę.',
          'Nowy dywan formowany dopasuj wykrojem do nadwozia i konsoli; stare wygłuszenie nasiąknięte wodą wymień, nie susz na siłę.',
          'Śruby foteli i kotew pasów po montażu 55 N·m.',
        ],
      },
    ],
    links: [L.momenty, L.rpo, L.zamiennosc],
    answers: [
      { label: 'Dywan/wygłuszenie — finał', next: 'R8' },
      { label: 'Dywan mokry — źródło wilgoci', next: 'T10' },
    ],
    partIds: ['dywan-zestaw', 'mata-wygluszajaca'],
    sources: [`${GM4}, s. 8-1287–8-1291 (dywany wg nadwozia), 8-1135 i 9-3 (momenty)`],
  },
  T10: {
    id: 'T10', kind: 'check',
    title: 'Wilgoć i zapach: znajdź wejście wody',
    short: 'Folia drzwi, uszczelki, szyby, nagrzewnica; suszenie dywanu i wygłuszenia.',
    level: 'każdy',
    sections: [
      {
        heading: 'Kolejność poszukiwań',
        steps: [
          'Ustal, gdzie jest mokro: dywan kierowcy, pasażera, tył, bagażnik — miejsce zawęża źródło.',
          'Po deszczu lub myjni sprawdź progi i panele drzwi; woda za panelem wskazuje porwaną folię wodną albo zatkane odpływy drzwi.',
          'Obejrzyj uszczelki drzwi i szyb; suche i popękane uszczelki smaruj silikonem, uszkodzone wymieniaj.',
          'Słodki zapach i tłusta szyba od środka kierują do nagrzewnicy, nie do uszczelek.',
          'Wysusz dywan i wygłuszenie poza autem; mokre wygłuszenie pod dywanem trzyma zapach tygodniami.',
        ],
        bullets: [
          'Folia wodna po naprawie drzwi musi być szczelna na obwodzie, z uszczelnionymi przepustami wiązki.',
          'Ozonowanie i perfumy bez usunięcia źródła i suszenia tylko maskują zapach.',
          'Po zalaniu sprawdź złącza pod dywanem i masę — korozja złączy wraca jako losowe usterki elektryki.',
        ],
      },
    ],
    links: [L.diagnoza, L.usterki, L.rozruch],
    answers: [
      { label: 'Źródło usunięte — finał wilgoci', next: 'R9' },
      { label: 'Panel drzwi do zdjęcia (folia)', next: 'T7' },
      { label: 'Dywan do zdjęcia i suszenia', next: 'T9' },
    ],
    partIds: ['folia-drzwi'],
    sources: [`${GM4}, s. 8-1071 (folia wodna), 8-1328 (uszczelki)`],
  },
  T11: {
    id: 'T11', kind: 'check',
    title: 'Skrzypienia i stukania wnętrza',
    short: 'Lokalizuj naciskiem i jazdą próbną; uszczelki, panele, konsola, klapa tylna.',
    level: 'każdy',
    sections: [
      {
        heading: 'Metoda lokalizacji',
        steps: [
          'Na postoju naciskaj kolejno: ramkę zegarów, konsolę, panele drzwi, listwy słupków i podsufitkę — skrzypienie pod naciskiem wskazuje styk plastików.',
          'W jeździe próbnej pasażer dociska podejrzany element; zniknięcie dźwięku potwierdza miejsce.',
          'Uszczelki drzwi i szyb posmaruj cienko smarem silikonowym — manual wprost wiąże to z usuwaniem skrzypień.',
          'Luźny panel zdejmij i wymień połamane retainery; stykające się plastiki rozdziel taśmą filcową/welurową, nie pianką budowlaną.',
          'Stukanie tylnej klapy: manual każe obrócić gumowy odbójnik klapy o 180 stopni najpierw po jednej stronie i ocenić efekt przed drugą.',
        ],
        bullets: [
          'Pęknięta deska trzeszczy przy skrajnych temperaturach — nakładka lub wymiana usuwa przyczynę, smarowanie styków tylko objaw.',
          'Nie dokręcaj śrub plastików ponad moment z manuala (często 2 N·m) — pęknięte gniazdo skrzypi bardziej.',
        ],
      },
    ],
    links: [L.diagnoza, L.usterki],
    answers: [
      { label: 'Skrzypienie usunięte — finał', next: 'R9' },
      { label: 'Panel do zdjęcia', next: 'T7' },
    ],
    partIds: ['klipsy-paneli'],
    toolNames: ['Smar silikonowy do uszczelek'],
    sources: [`${GM4}, s. 8-892 (klapa tylna), 8-1328 (uszczelki)`],
  },
  T12: {
    id: 'T12', kind: 'check',
    title: 'Czyszczenie wg materiału krok po kroku',
    short: 'Winyl mydłem, tkanina pianą, plamy od zewnątrz do środka, pasy tylko mydłem.',
    level: 'każdy',
    sections: [
      {
        heading: 'Winyl, skóra i plastiki',
        steps: [
          'Ciepła woda z łagodnym mydłem, mała ilość roztworu, kilka minut namaczania.',
          'Trzyj czystą wilgotną szmatką, powtarzaj do usunięcia brudu i resztek mydła.',
          'Smołę, asfalt i pastę do butów zdejmuj od razu środkiem GM 1050214 lub odpowiednikiem.',
        ],
      },
      {
        heading: 'Tkanina i plamy',
        steps: [
          'Usuwaj plamę od razu, czystą szmatką/gąbką, miękką szczotką przy uporczywych; środki rozpuszczalnikowe tylko w wietrzonym miejscu.',
          'Nie zalewaj miejsca; pracuj pianą proszku GM 1050429, czyść cały panel, resztki zbierz lekko wilgotnym ręcznikiem i susz od razu.',
          'Plamę czyść od zewnątrz do środka, czystymi fragmentami szmatki, małą ilością środka i lekkim naciskiem; zaciek usuń ponownym czyszczeniem większego obszaru.',
          'Plamy tłuste: zeskrob nadmiar tępym nożem, potem proszek GM 1050429. Nietłuste: zimna woda, proszek, ewentualnie roztwór 5 ml sody na 250 ml letniej wody.',
          'Pasy: łagodne mydło z wodą i miękka szczotka; bez wybielania i farbowania.',
        ],
        bullets: [
          'Szminka, tusz i smar mogą nie zejść całkowicie — nie powiększaj plamy agresywnym tarciem.',
          'Kolorowy denim i sztruks na mokrej jasnej tapicerce potrafią trwale przebarwić materiał.',
        ],
      },
    ],
    links: [L.usterki],
    answers: [
      { label: 'Czyszczenie i konserwacja — finał', next: 'R10' },
      { label: 'Zapach wraca — wilgoć', next: 'T10' },
    ],
    partIds: ['srodek-winyl', 'proszek-czyszczacy'],
    toolNames: ['Odkurzacz piorący / ekstraktor', 'Osłona przeciwsłoneczna na szybę'],
    sources: [`${GM4}, s. 8-1326–8-1328`],
  },
  R1: {
    id: 'R1', kind: 'solution',
    title: 'Finał: nakładka formowana na deskę',
    short: 'Przymiarka na sucho, czyszczenie, silikon na krawędzie i nawiewy, 6–8 h docisku.',
    graphic: 'deska',
    sections: [
      {
        heading: 'Montaż nakładki (DashSkin/Coverlay)',
        steps: [
          'Potwierdź generację deski i kolor z kodu trim w schowku przed zamówieniem.',
          'W wersji 95–96 zdejmij wkład uchwytu na kubki, pokrywę skrzynki bezpieczników, odchyl ramkę zegarów i wykręć trzy śruby nawiewu odmrażania (7 mm).',
          'Przymierz nakładkę na sucho; ma leżeć ciasno bez siły, drobne korekty krawędzi papierem ściernym lub nożem.',
          'Wyrównaj podniesione krawędzie pęknięć starej deski, odtłuść deskę i spód nakładki.',
          'Silikon z zestawu kładź na spód nakładki przy krawędziach i nawiewach, nie na środek; przy poduszce pasażera tylko wersja z właściwym wycięciem i bez klejenia modułu.',
          'Osadź nakładkę, wróć ze śrubami nawiewu i wkładem kubków, dociśnij ciężarkami i klinami przy szybie na 6–8 godzin.',
        ],
        bullets: [
          'Nakładka nie naprawia połamanych mocowań ani kruszącej się podstawy — wtedy wymiana deski.',
          'Po montażu chroń deskę osłoną przeciwsłoneczną; UV dalej degraduje plastik pod nakładką.',
        ],
      },
    ],
    links: [L.rpo, L.zamiennosc],
    answers: [],
    partIds: ['nakladka-dashskin', 'mata-dash'],
    toolNames: ['Zestaw nasadek i torxów 7 mm', 'Osłona przeciwsłoneczna na szybę'],
    sources: [DASHSKIN, PISTONS, PLAN],
  },
  R2: {
    id: 'R2', kind: 'solution',
    title: 'Finał: naprawa miejscowa małych pęknięć',
    short: 'Tylko na zdrowej desce: wypełniacz elastyczny, faktura i kolor, osłona przed słońcem.',
    sections: [
      {
        heading: 'Zakres i granice naprawy',
        body: [
          'Małe pęknięcia na desce, która jeszcze się nie kruszy, można naprawić w miejscu elastycznym wypełniaczem z odtworzeniem faktury i koloru. Na desce zdegradowanej słońcem naprawa pęka obok, bo przyczyna — twardy, skurczony plastik — zostaje.',
        ],
        bullets: [
          'Czyść i odtłuszczaj okolice pęknięcia, pracuj cienkimi warstwami, kolor dobieraj próbką do kodu trim.',
          'Nie szpachluj okolicy modułu poduszki pasażera ani linii rozrywania pokrywy poduszki.',
          'Po naprawie mata lub osłona przeciwsłoneczna; bez tego pęknięcia wrócą w kolejnym sezonie.',
          'Gdy pęknięć przybywa albo zaczepy łamią się przy demontażu listew, przejdź do nakładki albo wymiany.',
        ],
      },
    ],
    links: [L.rpo, L.zamiennosc],
    answers: [],
    partIds: ['mata-dash', 'srodek-winyl'],
    toolNames: ['Osłona przeciwsłoneczna na szybę'],
    sources: [PISTONS, PLAN],
  },
  R3: {
    id: 'R3', kind: 'solution',
    title: 'Finał: nowa deska LMC albo używana',
    short: 'Ta sama generacja i kolor, przełożenie osprzętu, momenty GM, kontrolka SIR 7 mignięć.',
    graphic: 'deska',
    sections: [
      {
        heading: 'Wybór deski',
        bullets: [
          'Nowa LMC 39-2442/39-2443: kompletny nośnik z powłoką o poprawionej odporności cieplnej wg opisów producenta/prasy; wg planu 39-2443 to 97–99 i 9.11.2026 była niedostępna — sprawdź dostępność i numer dla rocznika przed zakupem.',
          'Używana: tylko ta sama generacja (88–94 / 95–96 / 97–99), obejrzyj mocowania, narożniki i okolice nawiewów; deska z auta garażowanego ma większą szansę niż z południa USA.',
          'Kolor z kodu trim SPID; malowanie deski farbą do plastików to opcja, ale faktura i odcień muszą pasować do paneli.',
        ],
      },
      {
        heading: 'Montaż końcowy',
        steps: [
          'Przełóż osprzęt i wiązkę ze starej deski, moduł poduszki pasażera z wspornikiem dokręć 20 N·m.',
          'Osadź deskę na sworzniach pivot, podepnij złącza, dokręć śruby górne 2 N·m, pivot 20 N·m, schowek 10 N·m.',
          'Wróć z kolumną, poprzeczką, osłonami kolan i listwami słupków.',
          'Włącz SIR procedurą GM, stań z dala od poduszek, zapłon ON: kontrolka AIR BAG miga 7 razy i gaśnie; inaczej diagnostyka kodów B, nie jazda „na próbę”.',
        ],
      },
    ],
    links: [L.kody, L.rpo, L.zamiennosc, L.momenty],
    answers: [],
    partIds: ['deska-lmc', 'nakladka-dashskin'],
    toolNames: ['Klucz dynamometryczny mały i średni'],
    sources: [`${GM4}, s. 8-686–8-693, 9-121`, PISTONS, FORUM_DASH, PLAN],
  },
  R4: {
    id: 'R4', kind: 'solution',
    title: 'Finał: kolor wnętrza dobrany ze SPID i próbki',
    short: 'Kod trim + próbka na mało wyblakłym elemencie; 52I tylko z próbką.',
    sections: [
      {
        heading: 'Zamówienie bez pomyłki',
        bullets: [
          'Zamawiaj nakładkę, pokrowce, dywan i materiał podsufitki pod kod trim, generację i nadwozie, nie pod nazwę koloru z ogłoszenia.',
          '52I oznaczamy jako niepewne (light vs medium neutral w źródłach wtórnych) — bez próbki nie zamawiaj.',
          'Porównaj próbkę w świetle dziennym z elementem mało nasłonecznionym; wyblakła deska zawsze będzie jaśniejsza od nowego materiału.',
          'Zachowaj zdjęcie SPID z dokumentacją auta — przyda się przy każdej kolejnej części wnętrza.',
        ],
      },
    ],
    links: [L.rpo, L.modele, L.zamiennosc],
    answers: [],
    partIds: ['nakladka-dashskin', 'pokrowce', 'dywan-zestaw'],
    sources: [DASHSKIN, PLAN],
  },
  R5: {
    id: 'R5', kind: 'solution',
    title: 'Finał: fotel — pianka, poszycie albo pokrowce',
    short: 'Zapadnięta pianka do wymiany, poszycie na zaczepach/rzepach, śruby 55 N·m.',
    graphic: 'fotel',
    sections: [
      {
        heading: 'Decyzja końcowa',
        bullets: [
          'Siedzisz nisko i boczki nie trzymają: nowa pianka siedziska, poszycie przełóż albo wymień razem z nią.',
          'Pianka zdrowa, poszycie przetarte: nowe poszycie albo pokrowce szyte na miarę (Coverking/CalTrend z planu) pod typ fotela.',
          'Rama pęknięta lub mechanizm luźny: naprawa ramy/mechanizmu przed tapicerką, inaczej poszycie znów się przetrze.',
        ],
        steps: [
          'Poszycie na piankę, rzepy i zaczepy do ramy, rączka pochylania i przełącznik na miejsce.',
          'Fotel do auta, złącza elektryki, śruby fotela i pasa 55 N·m, osłona podstawy.',
          'Test regulacji we wszystkich kierunkach i grzania/lędźwi, jeśli występują.',
        ],
      },
    ],
    links: [L.momenty, L.rpo],
    answers: [],
    partIds: ['pianka-fotela', 'pokrowce'],
    toolNames: ['Szczypce do pierścieni tapicerskich', 'Klucz dynamometryczny mały i średni'],
    sources: [`${GM4}, s. 8-1174–8-1185, 8-1135`, PLAN],
  },
  R6: {
    id: 'R6', kind: 'solution',
    title: 'Finał: elektryka i mechanizm fotela naprawione',
    short: 'Zasilanie i masa potwierdzone, silnik/kabel/przełącznik wymieniony, test kierunków.',
    sections: [
      {
        heading: 'Zamknięcie naprawy',
        bullets: [
          'Brak zasilania na przełączniku: napraw przerwę od skrzynki bezpieczników; brak masy: przerwę do punktu masowego.',
          'Zasilanie i masa dobre, fotel martwy: przełącznik regulacji; jeden kierunek martwy: silnik, kabel napędowy albo przekładnia tego kierunku.',
          'Ciężki ruch: smar litowy na wózki i ślizgi; luz poprzeczny: zużyte wózki/przekładnia do wymiany.',
          'Grzanie: mata, moduł i przełącznik wg diagnostyki manuala; po stronie pasażera test z zapiętym pasem.',
        ],
        steps: [
          'Momenty po montażu: regulator 25 N·m, podstawa 45 N·m, pochylanie 30–35 N·m, fotel do podłogi 55 N·m.',
          'Pełny test: przód–tył, pochylenie przodu i tyłu, lędźwie, grzanie LOW/HIGH.',
        ],
      },
    ],
    links: [L.diagnoza, L.rozruch, L.momenty],
    answers: [],
    partIds: ['pianka-fotela'],
    toolNames: ['Multimetr i lampka próbna', 'Klucz dynamometryczny mały i średni'],
    sources: [`${GM4}, s. 8-1159–8-1167, 8-1135`],
  },
  R7: {
    id: 'R7', kind: 'solution',
    title: 'Finał: panel drzwi i folia wodna szczelne',
    short: 'Nowe retainery, folia na obwodzie, śruba podłokietnika 2 N·m, test przełączników.',
    graphic: 'panel',
    sections: [
      {
        heading: 'Montaż końcowy',
        steps: [
          'Folię wodną przyklej taśmą wodoodporną lub 3M 777 na obwodzie blachy, przepusty wiązki uszczelnij.',
          'Retainery włóż w gniazda panelu, wyrównaj z otworami blachy i dociśnij panel równomiernie.',
          'Śruba podłokietnika 2 N·m i zaślepka, górne przedłużenie, ramka klamki, panel przełączników, korbka jeśli występuje.',
          'Podepnij akumulator i przetestuj szyby, zamki, lusterka i lampkę przed zamknięciem drzwi na gotowo.',
        ],
      },
    ],
    links: [L.rozruch, L.usterki],
    answers: [],
    partIds: ['klipsy-paneli', 'folia-drzwi'],
    toolNames: ['Narzędzie do paneli (odpowiednik J 38778)'],
    sources: [`${GM4}, s. 8-1068–8-1072`],
  },
  R8: {
    id: 'R8', kind: 'solution',
    title: 'Finał: podsufitka i dywan odnowione',
    short: 'Nowy materiał z pianką, dywan formowany, wygłuszenie na suchej blasze, fotele 55 N·m.',
    graphic: 'sufit',
    sections: [
      {
        heading: 'Kolejność wykończenia',
        steps: [
          'Podsufitka najpierw: materiał z pianką na płytę, konsola, listwy słupków, uchwyty i osłony.',
          'Podłoga sucha i czysta, mata wygłuszająca bez zaklejania odpływów, dywan formowany pod nadwozie.',
          'Listwy progów, panele słupków, kanapa i fotele; śruby foteli i kotew pasów 55 N·m.',
          'Test pasów, regulacji foteli i nawiewów podłogowych przed oddaniem auta do jazdy.',
        ],
      },
    ],
    links: [L.rpo, L.momenty, L.zamiennosc],
    answers: [],
    partIds: ['podsufitka-material', 'dywan-zestaw', 'mata-wygluszajaca'],
    sources: [`${GM4}, s. 8-1287–8-1297, 8-1135, 9-3`],
  },
  R9: {
    id: 'R9', kind: 'solution',
    title: 'Finał: wilgoć, zapach i skrzypienia usunięte',
    short: 'Źródło wody zamknięte, dywan suchy, uszczelki nasmarowane, panele na nowych retainerach.',
    sections: [
      {
        heading: 'Potwierdzenie naprawy',
        bullets: [
          'Po deszczu lub myjni dywan i progi suche; folia drzwi szczelna, odpływy drożne.',
          'Zapach nie wraca po kilku dniach zamkniętego auta — jeśli wraca, wygłuszenie dalej trzyma wilgoć.',
          'Skrzypienie nie wraca na nierównościach; uszczelki cienko nasmarowane silikonem, luźne panele na nowych retainerach.',
          'Klapę tylną reguluj odbójnikami po jednej stronie, z oceną efektu przed drugą.',
        ],
      },
    ],
    links: [L.diagnoza, L.usterki],
    answers: [],
    partIds: ['folia-drzwi', 'klipsy-paneli'],
    toolNames: ['Smar silikonowy do uszczelek', 'Odkurzacz piorący / ekstraktor'],
    sources: [`${GM4}, s. 8-892, 8-1071, 8-1328`],
  },
  R10: {
    id: 'R10', kind: 'solution',
    title: 'Finał: wnętrze czyste i zakonserwowane',
    short: 'Winyl, tkanina, pasy i uszczelki wg manuala; deska chroniona przed słońcem.',
    sections: [
      {
        heading: 'Konserwacja po czyszczeniu',
        bullets: [
          'Winyl i plastiki: łagodne mydło, trudne plamy GM 1050214; unikaj grubych, błyszczących dressingów na desce — nie przywracają plastyfikatorów.',
          'Tkanina: piana GM 1050429, cały panel, szybkie suszenie; pasy tylko mydłem, bez wybielania.',
          'Uszczelki: cienki smar silikonowy; szyba: osłona przeciwsłoneczna i parkowanie w cieniu, gdy się da.',
          'Części wnętrza dobieraj dalej z kodu trim SPID i generacji deski/foteli, z linkami przy numerach w tym przewodniku.',
        ],
      },
    ],
    links: [L.rpo, L.usterki, L.diagnoza],
    answers: [],
    partIds: ['srodek-winyl', 'proszek-czyszczacy', 'mata-dash'],
    toolNames: ['Odkurzacz piorący / ekstraktor', 'Osłona przeciwsłoneczna na szybę', 'Smar silikonowy do uszczelek'],
    sources: [`${GM4}, s. 8-1326–8-1328`, PISTONS],
  },
};
