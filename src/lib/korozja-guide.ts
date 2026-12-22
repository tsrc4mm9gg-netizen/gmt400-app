import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik korozji progów i narożników kabiny GMT400 — drzewko decyzyjne.
 * Treść własnymi słowami. Zabezpieczenie antykorozyjne, dreny, uszczelnienia
 * i test wodny z manuala GM 1999 C/K Truck tom 4, rozdział 8: s. 8-885–8-887
 * (Waterleaks) i s. 8-1420–8-1422 (Anti-Corrosion Treatment and Repair).
 * Forum gmt400.com tylko jako doświadczenie właścicieli (gnicie od środka,
 * klej wygłuszenia, dreny, inhibitory, wariant bez spawania) — streszczone,
 * z linkami, bez kopiowania tekstu i zdjęć.
 * Numery paneli z katalogów wtórnych otwartych 22.12.2026 (OER, Sherman,
 * Classic Parts). Bez wymyślonych ASIN i cen — linki do wyszukiwania Amazon.
 * Kosztów napraw w złotówkach nie podajemy: nie zweryfikowano ich w sesji.
 */

export const KOROZJA_GRAPHICS: Record<string, GuideGraphic> = {
  mapa: {
    id: 'mapa',
    src: '/korozja-illustrations/mapa-inspekcji.svg',
    alt: 'Ilustracja techniczna boku pickupa GMT400 extended cab: zaznaczone pomarańczowo miejsca inspekcji korozji — próg pod drzwiami, narożnik kabiny za drzwiami, dolna krawędź błotnika przedniego',
    plate: 'MAPA INSPEKCJI',
    view: 'Bok nadwozia',
    caption: 'Progi i narożniki kabiny gniją zwykle od środka profilu, więc oględziny z zewnątrz to za mało: sprawdzaj też od spodu, wzdłuż zgrzewanej krawędzi i kamerą inspekcyjną przez otwory drenażowe. Bąbel pod lakierem oznacza zwykle większy ubytek wewnątrz (doświadczenie właścicieli).',
    legend: ['Próg zewnętrzny pod drzwiami', 'Narożnik kabiny za drzwiami', 'Krawędź zgrzewana i dreny od spodu', 'Dolny błotnik przedni (kontrola przy okazji)'],
  },
  prog: {
    id: 'prog',
    src: '/korozja-illustrations/przekroj-progu.svg',
    alt: 'Ilustracja techniczna przekroju progu GMT400: podłoga kabiny, próg wewnętrzny, próg zewnętrzny, zamknięta komora profilu i otwory drenażowe w dolnej krawędzi zgrzewanej',
    plate: 'PRZEKRÓJ PROGU',
    view: 'Przekrój poprzeczny',
    caption: 'Próg to zamknięty profil: blacha zewnętrzna, wewnętrzna i podłoga. Woda i sól z polskich dróg wchodzą drenami i nieszczelnościami, a wilgoć zostaje w środku. GM zalicza progi do elementów z blachy cynkowanej, ale po latach i naprawach powłoka bywa zniszczona (tom 4, s. 8-1421). Dreny muszą zostać drożne także po zabezpieczeniu (s. 8-1420, 8-1422).',
    legend: ['Próg zewnętrzny (panel naprawczy)', 'Podłoga i próg wewnętrzny', 'Otwory drenażowe — nie zaklejać', 'Drzwi i uszczelka nad progiem'],
  },
  naroznik: {
    id: 'naroznik',
    src: '/korozja-illustrations/przekroj-naroznika.svg',
    alt: 'Ilustracja techniczna przekroju narożnika kabiny GMT400: tylna ściana kabiny, pas kleju/wygłuszenia przy linii nadwozia, ognisko korozji od środka i dren w dole narożnika',
    plate: 'NAROŻNIK KABINY',
    view: 'Przekrój poglądowy',
    caption: 'Narożnik potrafi gnić wysoko, przy linii nadwozia, mimo drożnego drenu w dole: właściciele wskazują pas kleju/wygłuszenia trzymający wilgoć przy blasze oraz wodę z nieszczelnych szyb i szwów. Dlatego sam dren nie wystarcza — trzeba znaleźć źródło wody i zabezpieczyć wnętrze.',
    legend: ['Pas kleju/wygłuszenia przy linii nadwozia', 'Korozja od środka profilu', 'Dren w dole narożnika', 'Tylna ściana kabiny i szyba'],
  },
  warstwy: {
    id: 'warstwy',
    src: '/korozja-illustrations/warstwy-zabezpieczenia.svg',
    alt: 'Ilustracja techniczna warstw zabezpieczenia blachy po naprawie: lakier wierzchni, podkład, masa uszczelniająca na zgrzewach, zabezpieczenie wnętrza profilu i goła blacha po czyszczeniu',
    plate: 'WARSTWY ZABEZPIECZENIA',
    view: 'Kolejność prac',
    caption: 'Kolejność wg GM: gołą blachę oczyść i zagruntuj podkładem antykorozyjnym, potem uszczelnij złącza masą elastyczną i malowalną, a na końcu zaaplikuj środek penetrujący do wnętrza profili i zgrzewów (tom 4, s. 8-1421–8-1422). Sam podkład jest porowaty i nie chroni przed wilgocią.',
    legend: ['Lakier wierzchni (baza + bezbarwny)', 'Podkład antykorozyjny na gołej blasze', 'Masa uszczelniająca złącza i zgrzewy', 'Wosk/środek penetrujący w profilu'],
  },
};

export const KOROZJA_PARTS: GuidePart[] = [
  {
    id: 'prog-zewnetrzny', name: 'Próg zewnętrzny typ fabryczny (factory style)', number: 'Sherman 900-03L / 900-03R',
    fitment: 'katalogi wtórne: pickup 1988–1998, pod przednimi drzwiami; L = lewy (kierowcy), R = prawy. Crew cab, extended cab z trzecimi drzwiami i SUV mają inne długości i sekcje — potwierdź wariant nadwozia przed zamówieniem',
    note: 'Typ fabryczny ma więcej blachy niż nakładka slip-on i odtwarza kształt progu; nakładka na zgniły profil tylko maskuje problem.',
    search: 'Sherman 900-03L 900-03R rocker panel GMT400 1988 1998',
  },
  {
    id: 'prog-slipon', name: 'Nakładka progu slip-on', number: 'Sherman 900-02L / 900-02R',
    fitment: 'katalogi wtórne: 1988–2000 C/K, Blazer, Suburban; płaska nakładka naprawcza, nie pełny próg',
    note: 'Ma sens tylko na zdrowy lub lokalnie naprawiony profil. Zakładanie jej na perforację zamyka wilgoć w środku i przyspiesza gnicie.',
    search: 'Sherman 900-02L slip on rocker panel GMT400 Suburban',
  },
  {
    id: 'prog-wewnetrzny', name: 'Próg wewnętrzny (inner rocker)', number: 'Classic Parts 44-4651 / 44-4652 (przykład)',
    fitment: 'przykład z katalogu wtórnego dla 1988–1998; strona lewa/prawa — potwierdź długość i wariant nadwozia',
    note: 'Jeśli wewnętrzna blacha jest perforowana, sam próg zewnętrzny nie przywróci sztywności. Ocenę konstrukcyjną zostaw blacharzowi.',
    search: 'GMT400 inner rocker panel 1988 1998 repair',
  },
  {
    id: 'naroznik-regcab', name: 'Narożnik kabiny regular cab', number: 'OER T70204 (L) / T70203 (R)',
    fitment: 'OER: dolny tylny narożnik kabiny standardowej 1988–1998 (katalog podaje zakres do 2002 dla wersji classic); blacha tłoczona, montaż przez spawanie',
    note: 'Lewa i prawa strona to osobne numery. Extended cab ma inne narożniki — nie zamawiaj z samego rocznika.',
    search: 'OER T70203 T70204 cab corner regular cab GMT400',
  },
  {
    id: 'naroznik-extcab', name: 'Narożnik kabiny extended cab', number: 'OER T70625 (L) / T70626 (R)',
    fitment: 'OER: dolny tylny narożnik extended cab 1988–2000; wersja z trzecimi drzwiami po prawej stronie ma osobny panel',
    note: 'Przy trzecich drzwiach prawa strona różni się kształtem — patrz osobny numer T70770.',
    search: 'OER T70625 T70626 extended cab corner GMT400',
  },
  {
    id: 'naroznik-3drzwi', name: 'Narożnik extended cab z trzecimi drzwiami (prawy)', number: 'OER T70770',
    fitment: 'OER: zewnętrzny narożnik extended cab z trzecimi drzwiami, strona prawa (pasażera), 1988–1998',
    note: 'To najczęstsza pomyłka przy zamawianiu: zwykły narożnik extended cab nie pasuje pod trzecie drzwi.',
    search: 'OER T70770 cab corner third door GMT400',
  },
  {
    id: 'naroznik-wewnetrzny', name: 'Wewnętrzny panel narożnika kabiny', number: 'OER T70824 (L) / T70825 (R)',
    fitment: 'OER: wewnętrzny narożnik 1988–1998, strona lewa/prawa',
    note: 'Potrzebny, gdy po wycięciu zewnętrznej blachy okaże się, że środek też jest perforowany. Zamów po inspekcji kamerą, nie w ciemno.',
    search: 'OER T70824 T70825 inner cab corner GMT400',
  },
  {
    id: 'mocowanie-kabiny', name: 'Panel naprawczy mocowania kabiny', number: 'OER T71127 / T71128 (tył), T71125 / T71126 (przód)',
    fitment: 'OER: mocowania kabiny 1988–1998, przód i tył, lewa/prawa strona',
    note: 'Korozja mocowań i podłogi wokół nich to temat konstrukcyjny — naprawa warsztatowa, nie nakładka.',
    search: 'OER T71127 cab mount repair panel GMT400',
  },
  {
    id: 'masa-uszczelniajaca', name: 'Masa uszczelniająca złącza (seam sealer)', number: 'seam sealer malowalny',
    fitment: 'GM wymaga masy zachowującej elastyczność po utwardzeniu i malowalnej; na złącza zakładkowe i zgrzewane (tom 4, s. 8-1421)',
    note: 'Nie zastępuj jej silikonem sanitarnym ani pianką montażową: pianka w profilu trzyma wilgoć przy blasze.',
    search: 'automotive seam sealer paintable cartridge',
  },
  {
    id: 'podklad-spawalniczy', name: 'Podkład spawalniczy / cynkowy (weld-thru primer)', number: 'weld thru primer cynkowy',
    fitment: 'na zakładki i krawędzie przed spawaniem punktowym oraz gołą blachę po czyszczeniu; GM każe gruntować goły metal podkładem antykorozyjnym przed masami i woskami (s. 8-1421)',
    note: 'Właściciele ostrzegają, że podkład spawalniczy źle znosi grube warstwy — nakładaj cienko, wg producenta.',
    search: 'weld thru primer zinc automotive',
  },
  {
    id: 'wosk-profile', name: 'Wosk / środek penetrujący do profili zamkniętych', number: 'cavity wax / Fluid Film (przykład)',
    fitment: 'GM opisuje lekkie środki penetrujące w zgrzewy i zakładki, np. GM 12346225 lub odpowiednik (s. 8-1422); olejowe inhibitory właściciele stosują też jako zabezpieczenie sezonowe',
    note: 'Aplikuj sondą przez dreny i otwory technologiczne po lakierowaniu. Po aplikacji sprawdź, czy dreny są drożne.',
    search: 'cavity wax rust proofing spray wand Fluid Film',
  },
  {
    id: 'konwerter-rdzy', name: 'Konwerter / inhibitor rdzy (np. Ospho, POR-15)', number: 'Ospho / POR-15 (przykłady z forum)',
    fitment: 'produkty wymieniane przez właścicieli GMT400 do wnętrza narożników po usunięciu luźnej rdzy; stosuj wg karty producenta, z ochroną oczu i skóry',
    note: 'Konwerter nie zastępuje wycięcia perforowanej blachy. POR-15 wymaga przygotowania podłoża i jest wrażliwy na UV — nie jest lakierem wierzchnim.',
    search: 'Ospho rust converter POR-15 rust preventive coating',
  },
];

export const KOROZJA_TOOLS: GuideTool[] = [
  { name: 'Kamera inspekcyjna (endoskop)', search: 'inspection camera endoscope automotive', note: 'Oględziny wnętrza progu i narożnika przez dreny, zanim cokolwiek wytniesz. Właściciele tak oceniają, czy bąbel to tylko powierzchnia.' },
  { name: 'Miernik grubości lakieru i magnes', search: 'paint thickness gauge automotive magnet', note: 'Gruba warstwa szpachli pod lakierem na progu to sygnał dawnej naprawy; magnes słabo trzyma na szpachli.' },
  { name: 'Spawarka MIG i drut 0,6 mm (0.023")', search: 'MIG welder 0.023 wire sheet metal', note: 'Cienki drut i spawanie punktowe krótkimi seriami ograniczają paczenie blachy (doświadczenie właścicieli).' },
  { name: 'Szlifierka kątowa, tarcze do cięcia i listkowe', search: 'angle grinder cutting disc flap disc metal', note: 'Cięcie zgniłej blachy i czyszczenie do zdrowego metalu. Osłona, okulary i rękawice obowiązkowo.' },
  { name: 'Wiertło do zgrzewów punktowych', search: 'spot weld drill bit cutter', note: 'Rozwiercanie zgrzewów przy wymianie całego progu zamiast rwanie blachy przecinakiem.' },
  { name: 'Szczotka druciana i włóknina ścierna', search: 'wire wheel brush rust removal drill', note: 'Usuwanie luźnej rdzy przed konwerterem i podkładem; GM dopuszcza też piaskowanie i skrobanie (s. 8-1422).' },
  { name: 'Pistolet/sonda do wosku w profilach', search: 'cavity wax spray gun wand rustproofing', note: 'Długa sonda z dyszą 360° dociera w głąb progu i narożnika przez dreny.' },
  { name: 'Maska spawalnicza, rękawice, gaśnica', search: 'welding helmet gloves fire extinguisher garage', note: 'Przy spawaniu kabiny: wnętrze i wygłuszenie po drugiej stronie blachy potrafią się zapalić. Gaśnica w zasięgu ręki, druga osoba do pilnowania.' },
];

export const KOROZJA_VALUES: GuideValue[] = [
  { label: 'Pianka wygłuszająca a ogień', value: 'usuń piankę co najmniej 152,4 mm (6 cali) od miejsca spawania/cięcia płomieniem', source: 'GM 1999 tom 4, s. 8-1420' },
  { label: 'Dreny po zabezpieczeniu', value: 'po aplikacji środków antykorozyjnych i konserwacji podwozia wszystkie otwory drenażowe nadwozia muszą być otwarte', source: 'GM 1999 tom 4, s. 8-1420, 8-1422' },
  { label: 'Blacha cynkowana fabrycznie', value: 'm.in. błotniki, drzwi, ćwiartki, progi, pokrywy, podłogi i nadkola; po naprawie/spawaniu powłokę trzeba odtworzyć', source: 'GM 1999 tom 4, s. 8-1421' },
  { label: 'Goła blacha po naprawie', value: 'oczyść i zagruntuj podkładem antykorozyjnym (GM: chromian cynku) przed masami, woskami i konserwacją', source: 'GM 1999 tom 4, s. 8-1421' },
  { label: 'Masa na złącza', value: 'elastyczna po utwardzeniu i malowalna; uszkodzone fabryczne uszczelnienia odtwórz, nowe panele uszczelnij na złączach', source: 'GM 1999 tom 4, s. 8-1421' },
  { label: 'Środek penetrujący w zgrzewy', value: 'lekki, wnika między blachy zgrzewów i zakładek; przykład GM 12346225 lub odpowiednik', source: 'GM 1999 tom 4, s. 8-1422' },
  { label: 'Czyszczenie po spawaniu', value: 'usuń resztki spalonej powłoki: piaskowanie najskuteczniejsze, dopuszczalne skrobanie i sprężone powietrze', source: 'GM 1999 tom 4, s. 8-1422' },
  { label: 'Test wodny nieszczelności', value: 'ok. 14 l/min przy 155 kPa na dyszy przez min. 4 min; druga osoba w kabinie szuka przecieku', source: 'GM 1999 tom 4, s. 8-886' },
  { label: 'Drut do blachy (forum)', value: '0.023" (ok. 0,6 mm), spawanie punktowe seriami, żeby nie pokrzywić panelu', source: 'forum gmt400.com, doświadczenie właścicieli' },
  { label: 'Koszt naprawy w Polsce', value: 'NIEPEWNE: nie zweryfikowano w sesji — wycenę bierz od blacharza po inspekcji, nie z internetu', source: 'sesja 22.12.2026' },
];

const GM4 = 'Manual serwisowy GM 1999 C/K Truck, tom 4, rozdział 8 Body and Accessories';
const FORUM_CORNERS = 'Forum gmt400.com, wątek o narożnikach kabiny (bąble, klej/wygłuszenie, dreny, Ospho, kamera): https://www.gmt400.com/threads/cab-corners-fu3k.53276/';
const FORUM_ROCKERS = 'Forum gmt400.com, wątek o narożnikach i progach (gnicie od środka, inhibitory, Fluid Film, szwy dachu): https://www.gmt400.com/threads/cadb-corners-and-rockers.59989/';
const FORUM_COST = 'Forum gmt400.com, wątek o koszcie naprawy narożnika (wariant bez spawania, spawanie powoli przeciw paczeniu): https://www.gmt400.com/threads/cost-to-fix.5795/page-2';
const KATALOGI = 'Katalogi wtórne otwarte 22.12.2026: OER (narożniki T70203/T70204, T70625/T70626, T70770, T70824/T70825, mocowania T71125–T71128), Sherman (progi 900-03L/R, 900-02L/R), Classic Parts (próg wewnętrzny 44-4651/44-4652)';
const L = {
  kupujacy: { href: '/poradnik-kupujacego', label: 'Poradnik kupującego GMT400' },
  wnetrze: { href: '/poradniki/wnetrze', label: 'Przewodnik: wnętrze i deska' },
  gdzieKupic: { href: '/poradniki/gdzie-kupic', label: 'Przewodnik: gdzie kupić części' },
  zamiennosc: { href: '/poradniki/zamiennosc', label: 'Przewodnik: zamienność części' },
  diagnoza: { href: '/diagnoza', label: 'Diagnoza objawów' },
  usterki: { href: '/usterki', label: 'Baza usterek' },
  modele: { href: '/modele', label: 'Modele GMT400' },
  vin: { href: '/vin', label: 'Dekoder VIN i RPO' },
};

export const KOROZJA_START = 'E0';

export const KOROZJA_NODES: Record<string, GuideNode> = {
  E0: {
    id: 'E0', kind: 'start',
    title: 'Korozja progów i narożników — co widzisz?',
    short: 'Bąble pod lakierem, dziura w progu, miękki narożnik, woda w kabinie, ocena przed zakupem albo zabezpieczenie na zimę.',
    graphic: 'mapa',
    sections: [
      {
        heading: 'Dlaczego GMT400 gnije właśnie tu',
        body: [
          'Próg i narożnik kabiny to zamknięte profile blaszane. Fabrycznie blacha była cynkowana, złącza uszczelnione masą, a wnętrza zabezpieczone woskami (GM 1999 tom 4, s. 8-1421), ale po 25–35 latach, polskich zimach i soli powłoki pękają, a wilgoć zostaje w środku profilu. Dlatego korozja idzie zwykle od środka na zewnątrz: pierwszy widoczny bąbel pod lakierem oznacza, że wewnątrz ubytek jest większy.',
          'Najpierw oceń skalę i znajdź źródło wody, dopiero potem tnij. Nakładka na zgniły profil i pianka montażowa w progu pogarszają sprawę, bo zamykają wilgoć przy blasze.',
        ],
        bullets: [
          'Spawanie kabiny to praca z ogniem przy wygłuszeniu i wnętrzu — najpierw węzeł bezpieczeństwa.',
          'Perforacja progu wewnętrznego, podłogi lub mocowań kabiny to temat konstrukcyjny dla blacharza.',
          'Po każdej naprawie odtwórz zabezpieczenie: podkład, masa na złącza, wosk w profil, drożne dreny.',
        ],
      },
    ],
    links: [L.kupujacy, L.diagnoza, L.usterki, L.modele],
    answers: [
      { label: 'Bąble / pęcherze pod lakierem', next: 'A1' },
      { label: 'Dziura albo miękki próg', next: 'A2' },
      { label: 'Miękki narożnik kabiny', next: 'A3' },
      { label: 'Woda / wilgoć w kabinie', next: 'A4' },
      { label: 'Oceniam auto przed zakupem', next: 'A5' },
      { label: 'Zabezpieczyć zdrowy egzemplarz na zimę', next: 'A6' },
    ],
    sources: [`${GM4}, s. 8-1420–8-1422 (zabezpieczenie antykorozyjne)`, FORUM_CORNERS, FORUM_ROCKERS],
  },
  A1: {
    id: 'A1', kind: 'question',
    title: 'Bąble pod lakierem na progu lub narożniku',
    short: 'Pęcherz lakieru to zwykle korozja od środka profilu; rozmiar bąbla nie pokazuje rozmiaru ubytku.',
    graphic: 'mapa',
    sections: [
      {
        heading: 'Co oznacza bąbel',
        body: [
          'Właściciele GMT400 opisują ten sam scenariusz: kilka małych bąbli na narożniku, a po ich otwarciu dziury w blasze i rdza wewnątrz profilu. Bąbel powstaje, gdy korozja od środka wypycha lakier — powierzchnia, która wygląda na zdrową dookoła, też może być cienka.',
          'Nie szpachluj bąbla bez otwarcia. Najpierw inspekcja: kamera przez dren, opukiwanie i delikatny nacisk śrubokrętem w miejscu bąbla (za zgodą właściciela przy cudzym aucie).',
        ],
        bullets: [
          'Bąble wysoko na narożniku, przy linii nadwozia: podejrzewaj klej/wygłuszenie trzymające wilgoć i wodę z góry.',
          'Bąble wzdłuż dolnej krawędzi progu: sól i woda z drogi, zapchane dreny.',
          'Świeży lakier tylko na progach + gruba szpachla (miernik) = dawna naprawa do zweryfikowania.',
        ],
      },
    ],
    links: [L.kupujacy, L.usterki],
    answers: [
      { label: 'Jak sprawdzić skalę bez cięcia?', next: 'T1' },
      { label: 'Po otwarciu jest tylko rdza powierzchniowa', next: 'R1' },
      { label: 'Po otwarciu są dziury', next: 'T2' },
    ],
    sources: [FORUM_CORNERS, FORUM_ROCKERS],
  },
  A2: {
    id: 'A2', kind: 'question',
    title: 'Dziura albo miękki próg pod drzwiami',
    short: 'Perforacja progu zewnętrznego: oceń próg wewnętrzny i podłogę, zanim zamówisz panel.',
    graphic: 'prog',
    sections: [
      {
        heading: 'Próg zewnętrzny to tylko połowa profilu',
        body: [
          'Widoczna dziura dotyczy blachy zewnętrznej. O sztywności decyduje cały profil: próg wewnętrzny, podłoga i mocowania kabiny. Jeśli środek jest zdrowy, wymiana zewnętrznego panelu jest standardową naprawą blacharską. Jeśli wewnętrzna blacha też jest perforowana, zakres rośnie i wchodzi ocena konstrukcyjna.',
          'W SUV-ach (Tahoe, Suburban, Yukon) i crew cab progi są dłuższe i mają inne sekcje niż w regular cab — panel dobieraj do nadwozia, nie tylko rocznika.',
        ],
        bullets: [
          'Nie podnoś auta za zgniły próg ani za krawędź zgrzewaną — użyj punktów podnoszenia z manuala i podpór.',
          'Sprawdź obie strony: korozja progów rzadko jest jednostronna.',
          'Zajrzyj też pod listwy i nakładki progowe, jeśli auto je ma — ukrywają ubytki.',
        ],
      },
    ],
    links: [L.modele, L.gdzieKupic, L.zamiennosc],
    answers: [
      { label: 'Inspekcja: co sprawdzić przed cięciem?', next: 'T1' },
      { label: 'Czy to jeszcze naprawa, czy konstrukcja?', next: 'T3' },
      { label: 'Środek zdrowy — wymiana progu zewnętrznego', next: 'R3' },
      { label: 'Będę spawał — bezpieczeństwo najpierw', next: 'T5' },
    ],
    sources: [`${GM4}, s. 8-1421 (progi z blachy cynkowanej)`, KATALOGI],
  },
  A3: {
    id: 'A3', kind: 'question',
    title: 'Miękki narożnik kabiny za drzwiami',
    short: 'Narożnik gnije od środka, czasem wysoko przy linii nadwozia, mimo drożnego drenu.',
    graphic: 'naroznik',
    sections: [
      {
        heading: 'Typowy obraz',
        body: [
          'Miękkie miejsce wielkości monety potrafi po ruszeniu odsłonić kolejne ogniska. Właściciele znajdują rdzę także wysoko, tuż pod linią nadwozia, przy pasie kleju łączącego panel z podłogą kabiny — wilgoć trzyma się tam jak mokra szmata na gołej blasze, nawet gdy dren w dole jest drożny.',
          'Woda dostaje się m.in. przez nieszczelne szyby boczne i tylną, zużyte uszczelki trzecich drzwi oraz szwy dachu, których masa uszczelniająca kurczy się z wiekiem.',
        ],
        bullets: [
          'Regular cab, extended cab i extended cab z trzecimi drzwiami mają różne panele narożnika.',
          'Małe, pojedyncze dziury da się czasem naprawić wstawkami; rozległa miękkość = cały panel.',
          'Bez usunięcia źródła wody nowy narożnik zgnije tak samo.',
        ],
      },
    ],
    links: [L.wnetrze, L.gdzieKupic],
    answers: [
      { label: 'Inspekcja kamerą i ocena skali', next: 'T1' },
      { label: 'Skąd bierze się woda w narożniku?', next: 'T4' },
      { label: 'Wymiana panelu narożnika krok po kroku', next: 'R4' },
    ],
    sources: [FORUM_CORNERS, FORUM_ROCKERS, KATALOGI],
  },
  A4: {
    id: 'A4', kind: 'question',
    title: 'Woda lub wilgoć w kabinie',
    short: 'Mokry dywan i zaparowane szyby karmią korozję progów i podłogi; najpierw znajdź przeciek.',
    graphic: 'naroznik',
    sections: [
      {
        heading: 'Woda w środku = korozja w profilach',
        body: [
          'Wygłuszenie i dywan trzymają wodę przy podłodze i progach tygodniami. Zanim naprawisz blachę, znajdź drogę wody: uszczelki drzwi i szyb bocznych, tylna szyba, szwy dachu, przelotki w grodzi, zapchane dreny.',
          'GM opisuje test wodny: obfity strumień wody na nadwozie i druga osoba w kabinie obserwująca, gdzie pojawia się przeciek; dokładne miejsce zawężasz wężem od dołu ku górze (tom 4, s. 8-886–8-887).',
        ],
        bullets: [
          'Mokro przy słupku i narożniku: szyba boczna/tylna i szew dachu w pierwszej kolejności.',
          'Mokro pod deską: grodź, uszczelka szyby przedniej, odpływ klimatyzacji (inny przewodnik HVAC).',
          'Po usunięciu przecieku wysusz wnętrze i dopiero wtedy oceniaj blachę.',
        ],
      },
    ],
    links: [L.wnetrze, { href: '/poradniki/hvac', label: 'Przewodnik: HVAC (odpływ kondensatu)' }],
    answers: [
      { label: 'Test wodny i szukanie przecieku', next: 'T4' },
      { label: 'Przeciek znaleziony — naprawa uszczelnień', next: 'R8' },
      { label: 'Blacha już ucierpiała — ocena skali', next: 'T2' },
    ],
    sources: [`${GM4}, s. 8-885–8-887 (Waterleaks)`, FORUM_ROCKERS],
  },
  A5: {
    id: 'A5', kind: 'question',
    title: 'Ocena korozji przed zakupem GMT400',
    short: 'Progi, narożniki, podłoga i mocowania kabiny decydują, czy auto jest do jazdy, do remontu, czy do odpuszczenia.',
    graphic: 'mapa',
    sections: [
      {
        heading: 'Co sprawdzić na oględzinach',
        body: [
          'Z latarką i lusterkiem obejrzyj progi od spodu i od wewnątrz (po otwarciu drzwi), narożniki za drzwiami, dolne krawędzie drzwi, nadkola, podłogę pod dywanem w narożnikach oraz mocowania kabiny. Miernik lakieru i magnes wykryją grubą szpachlę na progach.',
          'Świeża konserwacja podwozia nałożona tuż przed sprzedażą może maskować ubytki — pytaj, co było pod nią, i szukaj miękkich miejsc pod powłoką.',
        ],
        bullets: [
          'Bąble na narożniku = licz się z naprawą panelu, nie z polerką.',
          'Perforacja progu wewnętrznego/podłogi/mocowań = duży remont blacharski.',
          'Kosztu naprawy w Polsce nie zgaduj z internetu: wycena u blacharza po inspekcji.',
        ],
      },
    ],
    links: [L.kupujacy, L.vin, L.modele],
    answers: [
      { label: 'Checklista inspekcji krok po kroku', next: 'T12' },
      { label: 'Jak odróżnić powierzchnię od perforacji?', next: 'T2' },
      { label: 'Kiedy odpuścić egzemplarz?', next: 'R10' },
    ],
    sources: [FORUM_CORNERS, FORUM_ROCKERS, `${GM4}, s. 8-1420–8-1422`],
  },
  A6: {
    id: 'A6', kind: 'question',
    title: 'Zabezpieczenie zdrowego egzemplarza na polską zimę',
    short: 'Sól drogowa + zamknięte profile: mycie podwozia, drożne dreny i środek penetrujący w profilach.',
    graphic: 'warstwy',
    sections: [
      {
        heading: 'Profilaktyka, która ma sens',
        body: [
          'Najtańsza naprawa to ta, której nie trzeba robić. Przed zimą umyj podwozie i nadkola, udrożnij dreny progów i narożników, sprawdź uszczelnienia złączy i zaaplikuj środek penetrujący/wosk do wnętrza profili sondą. GM podkreśla, że po konserwacji dreny muszą zostać otwarte, inaczej środek sam zatrzyma wodę w profilu (s. 8-1420, 8-1422).',
          'Olejowe inhibitory (typu Fluid Film) właściciele stosują sezonowo także na istniejącą rdzę powierzchniową, żeby spowolnić ją do czasu naprawy; warstwę trzeba odnawiać.',
        ],
        bullets: [
          'Nie zalewaj profili pianką montażową — trzyma wilgoć przy blasze.',
          'Gruba, twarda konserwacja na brudną/rdzawą blachę zamyka korozję pod spodem.',
          'Po zimie powtórz mycie podwozia i kontrolę drenów.',
        ],
      },
    ],
    links: [L.usterki, L.gdzieKupic],
    answers: [
      { label: 'Plan konserwacji zimowej krok po kroku', next: 'T11' },
      { label: 'Jak aplikować wosk do profili?', next: 'T10' },
      { label: 'Jest już rdza powierzchniowa — zatrzymać ją', next: 'R7' },
    ],
    sources: [`${GM4}, s. 8-1420–8-1422`, FORUM_ROCKERS],
  },
  T1: {
    id: 'T1', kind: 'check',
    title: 'Inspekcja: kamera, opukiwanie, miernik lakieru',
    short: 'Oceń wnętrze profilu przez dreny, zanim cokolwiek wytniesz lub zamówisz.',
    graphic: 'mapa',
    level: 'każdy',
    sections: [
      {
        heading: 'Kolejność inspekcji',
        body: ['Pracuj na czystym, suchym aucie, z latarką. Zdjęcia każdego ogniska pomogą blacharzowi wycenić naprawę bez zgadywania.'],
        steps: [
          'Obejrzyj próg i narożnik z zewnątrz, od spodu i od strony wnętrza po otwarciu drzwi; zaznacz bąble taśmą.',
          'Włóż kamerę inspekcyjną przez otwory drenażowe i obejrzyj wnętrze profilu: łuszcząca się rdza i płatki blachy = perforacja w drodze.',
          'Opukaj panel kostką palca i delikatnie dociśnij śrubokrętem w bąblu: zdrowa blacha jest twarda, zgniła ustępuje i chrupie.',
          'Zmierz lakier miernikiem i sprawdź magnesem: gruba szpachla na progu to ślad dawnej naprawy.',
          'Sprawdź dreny: woda wlana od góry profilu ma wypływać dołem, nie stać w środku.',
        ],
      },
    ],
    toolNames: ['Kamera inspekcyjna (endoskop)', 'Miernik grubości lakieru i magnes'],
    links: [L.kupujacy],
    answers: [
      { label: 'Tylko rdza powierzchniowa, blacha twarda', next: 'R1' },
      { label: 'Miękko / dziury / płatki w profilu', next: 'T2' },
      { label: 'Nie mam dostępu do wnętrza profilu', next: 'T12' },
    ],
    sources: [FORUM_CORNERS, FORUM_ROCKERS],
  },
  T2: {
    id: 'T2', kind: 'check',
    title: 'Skala uszkodzenia: powierzchnia, wstawka czy panel?',
    short: 'Decyzja zależy od tego, ile zdrowej blachy zostało dookoła ogniska.',
    graphic: 'prog',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Trzy poziomy',
        body: [
          'Rdza powierzchniowa na twardej blasze: czyszczenie, konwerter/inhibitor, podkład i lakier. Pojedyncze małe dziury w zdrowym otoczeniu: wycięcie do zdrowego metalu i wstawka spawana. Rozległa miękkość, kilka ognisk albo perforacja wzdłuż krawędzi zgrzewanej: wymiana całego panelu (próg/narożnik), bo wstawki nie będą miały się czego trzymać.',
          'Zasada właścicieli po otwarciu bąbli: tnij tak długo, aż dookoła zostanie jasna, zdrowa blacha o pełnej grubości. Zostawienie cienkiej, skorodowanej otoczki kończy się powrotem rdzy spod lakieru.',
        ],
        bullets: [
          'Konwerter rdzy nie odbudowuje grubości blachy.',
          'Szpachla na dziurę bez wstawki to maskowanie, nie naprawa.',
          'Jeśli po wycięciu okaże się perforacja wewnętrznej blachy — przejdź do oceny konstrukcyjnej.',
        ],
      },
    ],
    links: [L.usterki],
    answers: [
      { label: 'Powierzchnia — czyszczenie i zabezpieczenie', next: 'R1' },
      { label: 'Małe dziury — wstawka spawana', next: 'R2' },
      { label: 'Rozlegle — cały panel progu/narożnika', next: 'T6' },
      { label: 'Perforacja środka profilu / podłogi', next: 'T3' },
      { label: 'Nie mam spawarki — opcje i granice', next: 'T8' },
    ],
    sources: [FORUM_CORNERS, FORUM_ROCKERS, FORUM_COST],
  },
  T3: {
    id: 'T3', kind: 'check',
    title: 'Ocena konstrukcyjna: próg wewnętrzny, podłoga, mocowania',
    short: 'Gdy gnije środek profilu lub mocowania kabiny, naprawa przestaje być kosmetyką.',
    graphic: 'prog',
    level: 'warsztat',
    sections: [
      {
        heading: 'Czerwone flagi',
        body: [
          'Próg współpracuje z podłogą i słupkami w sztywności kabiny, a mocowania trzymają kabinę na ramie. Perforacja progu wewnętrznego, podłogi przy progu, dolnych partii słupków albo paneli mocowań kabiny wymaga naprawy blacharskiej z odtworzeniem kształtu i zgrzewów — nie nakładki slip-on i nie szpachli.',
          'Ten przewodnik nie zastępuje oceny blacharza. Jeśli nie masz doświadczenia w spawaniu konstrukcyjnym, oddaj ten zakres warsztatowi i ustal, co dokładnie zostanie wycięte i czym zastąpione.',
        ],
        bullets: [
          'Drzwi opadają / szczeliny się rozjeżdżają + zgniły próg: najpierw konstrukcja, potem regulacja drzwi.',
          'Mocowania kabiny: panele naprawcze istnieją (OER T71125–T71128), ale montaż to praca warsztatowa.',
          'Auto z perforacją konstrukcji nie powinno przechodzić przeglądu „na szpachlę”.',
        ],
      },
    ],
    partIds: ['prog-wewnetrzny', 'mocowanie-kabiny'],
    links: [L.kupujacy, L.modele],
    answers: [
      { label: 'Konstrukcja naruszona — warsztat blacharski', next: 'R10' },
      { label: 'Środek zdrowy — wracam do panelu zewnętrznego', next: 'T6' },
      { label: 'Duży remont: próg + narożnik + środek', next: 'R5' },
    ],
    sources: [KATALOGI, `${GM4}, s. 8-1421–8-1422`],
  },
  T4: {
    id: 'T4', kind: 'check',
    title: 'Źródło wody: test wodny, uszczelki, szwy, dreny',
    short: 'Bez usunięcia przecieku naprawiona blacha zgnije ponownie od środka.',
    graphic: 'naroznik',
    level: 'każdy',
    sections: [
      {
        heading: 'Jak szukać przecieku',
        body: ['GM zaleca test z obfitym strumieniem wody i obserwatorem w kabinie, a dokładny punkt wejścia wody zawęża się wężem, idąc od dołu ku górze, oraz roztworem mydła i sprężonym powietrzem na uszczelnieniach (tom 4, s. 8-886–8-887).'],
        steps: [
          'Osusz wnętrze i zdejmij dywan/wygłuszenie w badanym narożniku, żeby widzieć blachę.',
          'Polewaj wodą kolejne strefy od dołu: próg, drzwi, szyba boczna, tylna szyba, szew dachu. Druga osoba w środku zgłasza, kiedy pojawia się woda.',
          'Sprawdź masę uszczelniającą szwów dachu i słupków: popękana, skurczona masa przepuszcza wodę do profili.',
          'Sprawdź uszczelki szyb bocznych extended cab i trzecich drzwi oraz stan drenów progów i narożników.',
          'Zaznacz znalezione punkty i napraw je przed lakierowaniem blachy.',
        ],
      },
    ],
    links: [L.wnetrze],
    answers: [
      { label: 'Przeciek znaleziony — naprawa uszczelnień', next: 'R8' },
      { label: 'Wody brak, korozja z soli drogowej', next: 'T11' },
      { label: 'Blacha już perforowana', next: 'T2' },
    ],
    sources: [`${GM4}, s. 8-885–8-887 (Waterleaks)`, FORUM_ROCKERS, FORUM_CORNERS],
  },
  T5: {
    id: 'T5', kind: 'check',
    title: 'Bezpieczeństwo spawania i cięcia kabiny',
    short: 'Ogień przy wygłuszeniu, opary powłok, elektronika i paliwo: przygotowanie przed pierwszym cięciem.',
    graphic: 'warstwy',
    level: 'warsztat',
    sections: [
      {
        heading: 'Zasady przed spawaniem',
        body: [
          'GM nakazuje usunąć piankowe wygłuszenie co najmniej 152,4 mm od miejsca pracy z płomieniem i ostrzega przed wdychaniem oparów przy jego ponownym montażu (s. 8-1420). Po drugiej stronie blachy progu i narożnika są dywan, wygłuszenie, wiązki i czasem przewody — zdejmij lub odsuń je i osłoń kocem spawalniczym.',
        ],
        bullets: [
          'Odłącz akumulator przed spawaniem; masę spawarki zapnij blisko miejsca spawania, na czystej blasze.',
          'Gaśnica i druga osoba pilnująca wnętrza podczas spawania; po pracy sprawdź, czy nic się nie tli.',
          'Nie spawaj przy zbiorniku i przewodach paliwowych bez zabezpieczenia; opary cynku z blachy cynkowanej i podkładów są szkodliwe — wentylacja i maska.',
          'Szlifierka: osłona, okulary, rękawice, ochrona słuchu; iskry z dala od szyb i lakieru.',
          'Auto na podporach na równym podłożu, nigdy tylko na podnośniku; nie podnoś za zgniły próg.',
        ],
      },
    ],
    values: [{ label: 'Pianka wygłuszająca a ogień', value: 'usuń co najmniej 152,4 mm (6 cali) od miejsca spawania', source: 'GM 1999 tom 4, s. 8-1420' }],
    toolNames: ['Maska spawalnicza, rękawice, gaśnica'],
    links: [L.wnetrze],
    answers: [
      { label: 'Przygotowane — cięcie i dopasowanie panelu', next: 'T6' },
      { label: 'Nie mam warunków do spawania', next: 'T8' },
      { label: 'Zakres konstrukcyjny — warsztat', next: 'R10' },
    ],
    sources: [`${GM4}, s. 8-1420 (ostrzeżenia przy materiałach antykorozyjnych i piance)`],
  },
  T6: {
    id: 'T6', kind: 'check',
    title: 'Cięcie zgniłej blachy i dopasowanie panelu',
    short: 'Tnij do zdrowej blachy, panel przymierz przed cięciem, zachowaj linie i szczeliny drzwi.',
    graphic: 'prog',
    level: 'warsztat',
    sections: [
      {
        heading: 'Kolejność',
        body: ['Panel naprawczy jest zwykle większy niż ubytek — wykorzystaj tylko tyle, ile trzeba, i tnij w miejscu, gdzie blacha auta jest zdrowa i dostępna do spawania oraz późniejszego zabezpieczenia od środka.'],
        steps: [
          'Zaznacz linię cięcia na zdrowej blasze; przymierz panel i sprawdź szczelinę drzwi oraz linię nadwozia.',
          'Zdejmij listwy, nakładki i wnętrze przy miejscu pracy; zabezpiecz szyby i lakier przed iskrami.',
          'Wytnij zgniłą blachę tarczą do cięcia; zgrzewy krawędzi rozwierć wiertłem do zgrzewów.',
          'Oczyść wnętrze profilu z luźnej rdzy (szczotka, sprężone powietrze; GM dopuszcza piaskowanie, s. 8-1422) i oceń blachę wewnętrzną.',
          'Dopasuj panel na styk lub z zakładką wg metody spawania; krawędzie zakładek pokryj podkładem spawalniczym.',
          'Zepnij panel szczypcami/kleszczami i jeszcze raz sprawdź drzwi i linie przed spawaniem.',
        ],
      },
    ],
    toolNames: ['Szlifierka kątowa, tarcze do cięcia i listkowe', 'Wiertło do zgrzewów punktowych', 'Szczotka druciana i włóknina ścierna'],
    partIds: ['podklad-spawalniczy'],
    links: [L.zamiennosc, L.gdzieKupic],
    answers: [
      { label: 'Panel dopasowany — spawanie punktowe', next: 'T7' },
      { label: 'Środek profilu też perforowany', next: 'T3' },
      { label: 'Mała wstawka zamiast całego panelu', next: 'R2' },
    ],
    sources: [`${GM4}, s. 8-1422 (czyszczenie po spawaniu)`, FORUM_COST, KATALOGI],
  },
  T7: {
    id: 'T7', kind: 'check',
    title: 'Spawanie MIG blachy: punktowo, bez paczenia',
    short: 'Cienki drut, krótkie serie, chłodzenie między punktami i kontrola linii panelu.',
    graphic: 'warstwy',
    level: 'warsztat',
    sections: [
      {
        heading: 'Technika właścicieli i blacharzy',
        body: [
          'Do cienkiej blachy nadwozia właściciele GMT400 używają drutu 0.023" (ok. 0,6 mm) i spawają punktowo, przeskakując po obwodzie, żeby ciepło nie pokrzywiło panelu. Długi ciągły spaw na progu/narożniku kończy się falą blachy i dużą ilością szpachli.',
        ],
        steps: [
          'Ustaw spawarkę na próbce blachy o podobnej grubości; za duży prąd przepala, za mały nie wtapia.',
          'Punktuj panel co kilka centymetrów, sprawdzając linię i szczelinę drzwi.',
          'Spawaj krótkimi seriami w różnych miejscach obwodu, pozwalając blasze stygnąć; nie schładzaj wodą gorącego spawu.',
          'Zgrzewy krawędzi odtwórz spawaniem punktowym przez otwory w zakładce (plug weld).',
          'Po ostygnięciu zeszlifuj spawy równo z blachą, nie przegrzewając panelu tarczą.',
          'Oczyść resztki spalonej powłoki z obu stron i przejdź do podkładu oraz masy.',
        ],
      },
    ],
    toolNames: ['Spawarka MIG i drut 0,6 mm (0.023")', 'Maska spawalnicza, rękawice, gaśnica'],
    links: [L.wnetrze],
    answers: [
      { label: 'Spawane — wykończenie i lakier', next: 'T9' },
      { label: 'Panel się pokrzywił / przepala', next: 'R10' },
      { label: 'Zabezpieczenie wnętrza profilu', next: 'T10' },
    ],
    sources: [FORUM_COST, FORUM_CORNERS, `${GM4}, s. 8-1422`],
  },
  T8: {
    id: 'T8', kind: 'check',
    title: 'Naprawa bez spawarki: klej/śruby i jej granice',
    short: 'Wariant budżetowy z forum istnieje, ale nie zastępuje spawania konstrukcji ani zdrowego profilu.',
    graphic: 'naroznik',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Co opisują właściciele',
        body: [
          'Na forum opisano budżetową wymianę narożnika extended cab bez spawania: wycięcie rdzy, zabezpieczenie krawędzi, panel przykręcony krótkimi wkrętami samowiercącymi z masą uszczelniającą na zakładce, szew ukryty pod listwą. Autorzy sami zaznaczają, że spawanie jest metodą właściwą, a wariant śrubowy to oszczędność, nie remont na lata.',
          'Klej do blachy (panel bonding) to osobna, profesjonalna metoda, ale wymaga przygotowania powierzchni i kleju konstrukcyjnego wg producenta — nie silikonu ani kleju montażowego z marketu.',
        ],
        bullets: [
          'Nigdy w ten sposób nie naprawiaj progu wewnętrznego, podłogi ani mocowań kabiny.',
          'Zakładka bez zabezpieczenia krawędzi gnije szybciej niż oryginał.',
          'Wkręty w profilu to dodatkowe punkty korozji; po montażu zabezpiecz wnętrze woskiem.',
          'Przy sprzedaży auta ujawnij taką naprawę kupującemu.',
        ],
      },
    ],
    partIds: ['masa-uszczelniajaca', 'wosk-profile'],
    links: [L.kupujacy],
    answers: [
      { label: 'Rozumiem ograniczenia — wariant budżetowy', next: 'R6' },
      { label: 'Wolę spawanie — bezpieczeństwo i cięcie', next: 'T5' },
      { label: 'Oddam to blacharzowi', next: 'R10' },
    ],
    sources: [FORUM_COST],
  },
  T9: {
    id: 'T9', kind: 'check',
    title: 'Wykończenie: podkład, masa, szpachla, lakier',
    short: 'Kolejność warstw decyduje, czy rdza wróci spod lakieru po jednej zimie.',
    graphic: 'warstwy',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Kolejność wg GM i praktyki',
        body: [
          'GM: gołą blachę oczyść i zagruntuj podkładem antykorozyjnym przed masami, woskami i konserwacją; złącza uszczelnij masą elastyczną i malowalną; uszkodzone fabryczne uszczelnienia odtwórz (s. 8-1421). Sam podkład jest porowaty — bez lakieru wierzchniego przepuszcza wilgoć, więc auto nie może jeździć „w podkładzie” przez zimę.',
        ],
        steps: [
          'Zeszlifuj spawy, oczyść blachę i odtłuść; usuń resztki spalonej powłoki także od środka.',
          'Nałóż podkład antykorozyjny/epoksydowy na gołą blachę wg producenta.',
          'Wyrównaj drobne nierówności cienką szpachlą, nie buduj kształtu progu ze szpachli.',
          'Uszczelnij złącza i krawędzie zgrzewane masą malowalną.',
          'Lakieruj bazą i bezbarwnym do linii nadwozia/listwy; kod lakieru znajdziesz na tabliczce SPID.',
          'Po utwardzeniu lakieru zabezpiecz wnętrze profilu woskiem i udrożnij dreny.',
        ],
      },
    ],
    partIds: ['podklad-spawalniczy', 'masa-uszczelniajaca'],
    links: [L.wnetrze, L.vin],
    answers: [
      { label: 'Lakier gotowy — wosk do profili', next: 'T10' },
      { label: 'Pełne zabezpieczenie po naprawie', next: 'R9' },
    ],
    sources: [`${GM4}, s. 8-1421–8-1422`, FORUM_CORNERS],
  },
  T10: {
    id: 'T10', kind: 'check',
    title: 'Zabezpieczenie wnętrza profili: wosk i środki penetrujące',
    short: 'Sonda przez dreny, środek w zgrzewy i zakładki, potem kontrola drożności drenów.',
    graphic: 'warstwy',
    level: 'każdy',
    sections: [
      {
        heading: 'Jak aplikować',
        body: [
          'GM opisuje lekkie środki antykorozyjne, które wnikają między blachy zgrzewów, zakładek i miejsc niedostępnych do malowania (s. 8-1422). W praktyce to wosk do profili zamkniętych albo olejowy inhibitor aplikowany długą sondą przez dreny i otwory technologiczne, po zakończeniu lakierowania.',
        ],
        steps: [
          'Wysusz profil: sprężone powietrze przez dreny, auto w suchym miejscu.',
          'Wprowadź sondę w głąb progu/narożnika i aplikuj, powoli ją wycofując, obracając dyszę.',
          'Powtórz z drugiej strony i przez każdy dostępny otwór; nadmiar ma wypłynąć drenami.',
          'Po aplikacji udrożnij dreny cienkim drutem — GM wymaga otwartych drenów po konserwacji (s. 8-1420).',
          'Nie aplikuj na gorącą blachę ani przed spawaniem: środek jest palny i zanieczyszcza spaw.',
        ],
      },
    ],
    toolNames: ['Pistolet/sonda do wosku w profilach'],
    partIds: ['wosk-profile'],
    links: [L.gdzieKupic],
    answers: [
      { label: 'Profile zabezpieczone — plan na zimę', next: 'T11' },
      { label: 'Gotowe: pełne zabezpieczenie po naprawie', next: 'R9' },
    ],
    sources: [`${GM4}, s. 8-1420, 8-1422`, FORUM_CORNERS, FORUM_ROCKERS],
  },
  T11: {
    id: 'T11', kind: 'check',
    title: 'Konserwacja na polską zimę i sól drogową',
    short: 'Mycie podwozia, dreny, uszczelnienia i odnawianie inhibitora zamiast grubej powłoki na brud.',
    graphic: 'mapa',
    level: 'każdy',
    sections: [
      {
        heading: 'Sezonowy plan',
        body: [
          'Sól drogowa przyspiesza korozję zwłaszcza w profilach, do których dostaje się słona woda i nie ma jak wyschnąć. Skuteczna konserwacja to czysta, sucha blacha + środek penetrujący w profilach + drożne dreny, a nie gruba warstwa twardej masy nałożona na brud i rdzę.',
        ],
        steps: [
          'Przed zimą: umyj podwozie, nadkola i progi od spodu; usuń błoto zza listew i nakładek.',
          'Udrożnij dreny progów, narożników i drzwi; sprawdź masę uszczelniającą złączy.',
          'Zaaplikuj/odnów wosk lub olejowy inhibitor w profilach i na zgrzewach.',
          'Zimą myj podwozie po okresach intensywnego solenia, gdy temperatura pozwala.',
          'Wiosną: inspekcja bąbli i krawędzi, mycie podwozia, uzupełnienie zabezpieczenia.',
        ],
      },
    ],
    partIds: ['wosk-profile'],
    links: [L.usterki],
    answers: [
      { label: 'Plan wdrożony — zabezpieczenie sezonowe', next: 'R7' },
      { label: 'Wyszły bąble — ocena skali', next: 'A1' },
    ],
    sources: [`${GM4}, s. 8-1420–8-1422`, FORUM_ROCKERS],
  },
  T12: {
    id: 'T12', kind: 'check',
    title: 'Checklista oględzin korozji (zakup / wycena)',
    short: 'Te same punkty dla kupującego i do zdjęć dla blacharza przed wyceną.',
    graphic: 'mapa',
    level: 'każdy',
    sections: [
      {
        heading: 'Punkty kontroli',
        body: ['Przejdź obie strony auta w tej samej kolejności i fotografuj każde ognisko z miarką lub monetą dla skali.'],
        steps: [
          'Progi zewnętrzne: bąble, dziury, szpachla (miernik/magnes), stan od spodu i krawędzi zgrzewanej.',
          'Narożniki kabiny: miękkie miejsca, bąble przy linii nadwozia, stan przy trzecich drzwiach.',
          'Wnętrze profili kamerą przez dreny, jeśli sprzedający się zgadza.',
          'Podłoga kabiny w narożnikach pod dywanem, dolne słupki, mocowania kabiny od spodu.',
          'Dolne krawędzie drzwi, nadkola, dolne błotniki, rama przy mocowaniach (osobny temat, ale wpływa na decyzję).',
          'Ślady wody w kabinie: zapach stęchlizny, mokre wygłuszenie, zacieki na słupkach.',
        ],
      },
    ],
    toolNames: ['Kamera inspekcyjna (endoskop)', 'Miernik grubości lakieru i magnes'],
    links: [L.kupujacy, L.vin, L.modele],
    answers: [
      { label: 'Tylko powierzchnia / pojedyncze bąble', next: 'T2' },
      { label: 'Perforacja progów lub narożników', next: 'T3' },
      { label: 'Konstrukcja/podłoga/mocowania zgniłe', next: 'R10' },
    ],
    sources: [FORUM_CORNERS, FORUM_ROCKERS, `${GM4}, s. 8-1420–8-1422`],
  },
  R1: {
    id: 'R1', kind: 'solution',
    title: 'Rozwiązanie: rdza powierzchniowa — czyszczenie i zabezpieczenie',
    short: 'Blacha twarda i pełnej grubości: usuń rdzę, zagruntuj, polakieruj i zabezpiecz profil od środka.',
    graphic: 'warstwy',
    level: 'każdy',
    sections: [
      {
        heading: 'Procedura',
        body: ['To jedyny przypadek, w którym konwerter/inhibitor ma sens jako główne narzędzie: po usunięciu luźnej rdzy do twardej blachy.'],
        steps: [
          'Zeszlifuj ognisko do jasnej blachy z zapasem dookoła; usuń luźną rdzę szczotką.',
          'Odtłuść i zastosuj konwerter/inhibitor wg producenta albo od razu podkład antykorozyjny na czystą blachę.',
          'Podkład, ewentualnie cienka szpachla wyrównująca, baza i bezbarwny.',
          'Zabezpiecz wnętrze profilu woskiem i udrożnij dreny, żeby ognisko nie wróciło od środka.',
          'Kontroluj miejsce po zimie: powrót bąbla oznacza korozję od środka i konieczność otwarcia.',
        ],
      },
    ],
    partIds: ['konwerter-rdzy', 'podklad-spawalniczy', 'wosk-profile'],
    toolNames: ['Szczotka druciana i włóknina ścierna'],
    links: [L.usterki],
    answers: [{ label: 'Wróć do startu przewodnika', next: 'E0' }],
    sources: [FORUM_ROCKERS, `${GM4}, s. 8-1421–8-1422`],
  },
  R2: {
    id: 'R2', kind: 'solution',
    title: 'Rozwiązanie: mała wstawka spawana',
    short: 'Pojedyncze dziury w zdrowym otoczeniu: wytnij do zdrowej blachy i wspawaj łatkę punktowo.',
    graphic: 'naroznik',
    level: 'warsztat',
    sections: [
      {
        heading: 'Procedura',
        body: ['Właściciele naprawiają tak małe ogniska narożnika bez wymiany całego panelu i bez zdejmowania skrzyni ładunkowej, o ile dookoła jest zdrowa blacha, a wnętrze profilu da się oczyścić i zabezpieczyć.'],
        steps: [
          'Przygotuj bezpieczeństwo spawania (węzeł T5) i dostęp od środka, jeśli to możliwe.',
          'Wytnij ognisko do zdrowej blachy; oczyść wnętrze profilu i zabezpiecz je inhibitorem po spawaniu.',
          'Dopasuj łatkę z blachy o podobnej grubości na styk; punktuj i spawaj seriami drutem 0,6 mm.',
          'Zeszlifuj, zagruntuj, uszczelnij złącze, polakieruj.',
          'Zaaplikuj wosk/inhibitor do wnętrza przez dren lub otwór technologiczny i udrożnij dren.',
        ],
      },
    ],
    partIds: ['konwerter-rdzy', 'wosk-profile'],
    toolNames: ['Spawarka MIG i drut 0,6 mm (0.023")'],
    links: [L.wnetrze],
    answers: [{ label: 'Wróć do startu przewodnika', next: 'E0' }],
    sources: [FORUM_CORNERS, FORUM_ROCKERS],
  },
  R3: {
    id: 'R3', kind: 'solution',
    title: 'Rozwiązanie: wymiana progu zewnętrznego',
    short: 'Profil wewnętrzny zdrowy: panel typ fabryczny dobrany do nadwozia, spawany i zabezpieczony.',
    graphic: 'prog',
    level: 'warsztat',
    sections: [
      {
        heading: 'Procedura w skrócie',
        body: ['Wybierz panel typ fabryczny (Sherman 900-03L/R dla pickupa 1988–1998; inne warianty dla extended/crew/SUV potwierdź w katalogu), a nie nakładkę slip-on na zgniły profil.'],
        steps: [
          'Bezpieczeństwo (T5), demontaż listew i wnętrza przy progu, zdjęcia szczelin drzwi.',
          'Wycięcie zgniłego progu do zdrowej blachy, rozwiercenie zgrzewów krawędzi (T6).',
          'Czyszczenie i zabezpieczenie wnętrza profilu oraz progu wewnętrznego przed zamknięciem.',
          'Dopasowanie panelu, punktowanie, spawanie seriami i odtworzenie zgrzewów krawędzi (T7).',
          'Podkład, masa na złącza, lakier (T9), potem wosk w profil i drożne dreny (T10).',
        ],
      },
    ],
    partIds: ['prog-zewnetrzny', 'prog-slipon', 'masa-uszczelniajaca', 'wosk-profile'],
    links: [L.gdzieKupic, L.zamiennosc],
    answers: [{ label: 'Wróć do startu przewodnika', next: 'E0' }],
    sources: [KATALOGI, `${GM4}, s. 8-1421–8-1422`],
  },
  R4: {
    id: 'R4', kind: 'solution',
    title: 'Rozwiązanie: wymiana narożnika kabiny',
    short: 'Panel dobrany do kabiny (regular/extended/trzecie drzwi), źródło wody usunięte, wnętrze zabezpieczone.',
    graphic: 'naroznik',
    level: 'warsztat',
    sections: [
      {
        heading: 'Procedura w skrócie',
        body: ['Numery przykładowe z katalogów: regular cab OER T70204/T70203, extended cab T70625/T70626, extended z trzecimi drzwiami prawy T70770; panel wewnętrzny T70824/T70825, gdy środek też jest perforowany.'],
        steps: [
          'Znajdź i usuń źródło wody (T4): szyby, uszczelki, szwy dachu.',
          'Bezpieczeństwo spawania (T5); przy pickupie rozważ odsunięcie skrzyni ładunkowej dla dostępu.',
          'Wytnij narożnik do zdrowej blachy, usuń mokre wygłuszenie/klej z ogniska, oczyść wnętrze.',
          'Dopasuj i wspawaj panel punktowo (T6–T7), odtwórz uszczelnienia złączy.',
          'Podkład, masa, lakier (T9); wosk/inhibitor do wnętrza i drożny dren (T10).',
        ],
      },
    ],
    partIds: ['naroznik-regcab', 'naroznik-extcab', 'naroznik-3drzwi', 'naroznik-wewnetrzny', 'wosk-profile'],
    links: [L.gdzieKupic, L.wnetrze],
    answers: [{ label: 'Wróć do startu przewodnika', next: 'E0' }],
    sources: [KATALOGI, FORUM_CORNERS, FORUM_ROCKERS],
  },
  R5: {
    id: 'R5', kind: 'solution',
    title: 'Rozwiązanie: duży remont — próg, narożnik i środek profilu',
    short: 'Perforacja kilku warstw blachy: zakres warsztatowy z odtworzeniem konstrukcji i zabezpieczeń.',
    graphic: 'prog',
    level: 'warsztat',
    sections: [
      {
        heading: 'Jak podejść do zakresu',
        body: [
          'Gdy razem gniją próg zewnętrzny, wewnętrzny, narożnik i podłoga, naprawa wymaga kolejności: najpierw konstrukcja (próg wewnętrzny, podłoga, mocowania), potem panele zewnętrzne, na końcu lakier i zabezpieczenie profili. Ustal z blacharzem na piśmie, które elementy będą wymieniane, a które łatane, i poproś o zdjęcia wnętrza profili przed zamknięciem.',
        ],
        bullets: [
          'Panele wewnętrzne i mocowań istnieją w katalogach (Classic Parts 44-4651/44-4652, OER T71125–T71128) — dobór do nadwozia.',
          'Nie zamykaj profilu bez czyszczenia i zabezpieczenia środka.',
          'Budżet i termin bierz z wyceny po inspekcji, nie z forów.',
        ],
      },
    ],
    partIds: ['prog-wewnetrzny', 'mocowanie-kabiny', 'prog-zewnetrzny', 'naroznik-wewnetrzny'],
    links: [L.kupujacy, L.gdzieKupic],
    answers: [{ label: 'Wróć do startu przewodnika', next: 'E0' }],
    sources: [KATALOGI, `${GM4}, s. 8-1421–8-1422`],
  },
  R6: {
    id: 'R6', kind: 'solution',
    title: 'Rozwiązanie budżetowe bez spawarki (z ograniczeniami)',
    short: 'Panel na wkręty i masę tylko na zewnętrzną blachę, po wycięciu rdzy i z zabezpieczeniem krawędzi.',
    graphic: 'naroznik',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Warunki brzegowe',
        body: [
          'Wariant opisany przez właścicieli dla narożnika extended cab: szew ukryty pod listwą, panel trzymany krótkimi wkrętami i masą uszczelniającą. Traktuj go jako naprawę czasową/budżetową, nie równoważną spawaniu, i nigdy nie stosuj na konstrukcji.',
        ],
        steps: [
          'Wytnij całą perforowaną blachę do zdrowego metalu; oczyść i zabezpiecz wnętrze inhibitorem.',
          'Przytnij panel tak, by zakładka leżała na zdrowej blasze; krawędzie zabezpiecz podkładem.',
          'Nałóż masę uszczelniającą na zakładkę, przykręć panel wkrętami samowiercącymi w ukrytych miejscach.',
          'Wygładź masę, polakieruj, załóż listwę; wnętrze profilu zabezpiecz woskiem, udrożnij dren.',
          'Zaplanuj docelową naprawę spawaną i ujawnij wariant przy sprzedaży auta.',
        ],
      },
    ],
    partIds: ['masa-uszczelniajaca', 'wosk-profile', 'naroznik-extcab'],
    links: [L.kupujacy],
    answers: [{ label: 'Wróć do startu przewodnika', next: 'E0' }],
    sources: [FORUM_COST],
  },
  R7: {
    id: 'R7', kind: 'solution',
    title: 'Rozwiązanie: zatrzymanie korozji na zimę / do naprawy',
    short: 'Usuń luźną rdzę, zaaplikuj olejowy inhibitor i trzymaj auto suche; to pauza, nie naprawa.',
    graphic: 'warstwy',
    level: 'każdy',
    sections: [
      {
        heading: 'Procedura',
        body: [
          'Właściciele radzą: zamiast zostawiać miękkie ognisko na zimę, usuń luźną, perforowaną blachę, oczyść wnętrze i zabezpiecz je inhibitorem, a auto przechowuj czyste i suche. Niewidoczna, nieleczona rdza w profilu będzie postępować mimo garażu, jeśli w środku jest wilgoć.',
          'Olejowe inhibitory typu Fluid Film spowalniają rdzę powierzchniową i łatwo je odnowić; konwertery wymagają przygotowania i nie zastępują wycięcia perforacji.',
        ],
        bullets: [
          'Sam podkład na ognisko nie chroni: jest porowaty i przepuszcza wilgoć.',
          'Pianka montażowa w profilu to błąd: trzyma wodę przy blasze i blokuje dren.',
          'Ustal termin docelowej naprawy blacharskiej przed kolejną zimą.',
        ],
      },
    ],
    partIds: ['wosk-profile', 'konwerter-rdzy'],
    links: [L.usterki],
    answers: [{ label: 'Wróć do startu przewodnika', next: 'E0' }],
    sources: [FORUM_ROCKERS, FORUM_CORNERS],
  },
  R8: {
    id: 'R8', kind: 'solution',
    title: 'Rozwiązanie: usunięcie źródła wody i odtworzenie uszczelnień',
    short: 'Masa szwów, uszczelki szyb i drzwi, drożne dreny — potem dopiero blacha i lakier.',
    graphic: 'naroznik',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Procedura',
        body: ['GM: uszkodzone fabryczne uszczelnienia złączy należy odtworzyć, a złącza nowych paneli uszczelnić masą elastyczną i malowalną (s. 8-1421).'],
        steps: [
          'Usuń popękaną masę szwów dachu/słupków do zdrowej blachy, zagruntuj i nałóż nową masę malowalną.',
          'Wymień lub doszczelnij uszczelki szyb bocznych i trzecich drzwi; sprawdź osadzenie tylnej szyby.',
          'Udrożnij dreny progów, narożników i drzwi; usuń błoto i liście z nadkoli.',
          'Powtórz test wodny (T4) i potwierdź suche wnętrze.',
          'Wysusz dywan i wygłuszenie; mokre wygłuszenie przy podłodze wymień, nie susz na blasze.',
        ],
      },
    ],
    partIds: ['masa-uszczelniajaca'],
    links: [L.wnetrze],
    answers: [{ label: 'Wróć do startu przewodnika', next: 'E0' }],
    sources: [`${GM4}, s. 8-885–8-887, 8-1421`, FORUM_ROCKERS],
  },
  R9: {
    id: 'R9', kind: 'solution',
    title: 'Rozwiązanie: pełne zabezpieczenie po naprawie blacharskiej',
    short: 'Podkład na gołą blachę, masa na złącza, lakier, wosk w profile i drożne dreny — w tej kolejności.',
    graphic: 'warstwy',
    level: 'z narzędziami',
    sections: [
      {
        heading: 'Checklista odbioru naprawy',
        body: ['Niezależnie od tego, czy naprawiałeś sam, czy warsztat, odbierz te punkty przed pierwszą zimą.'],
        bullets: [
          'Goła blacha zagruntowana podkładem antykorozyjnym przed masami i woskami (GM s. 8-1421).',
          'Złącza i krawędzie zgrzewane uszczelnione masą elastyczną, malowalną.',
          'Lakier wierzchni kompletny — auto nie jeździ w samym podkładzie.',
          'Wnętrza profili zabezpieczone środkiem penetrującym/woskiem sondą (GM s. 8-1422).',
          'Wszystkie dreny drożne po konserwacji (GM s. 8-1420).',
          'Zdjęcia wnętrza profili przed zamknięciem zachowane do dokumentacji auta.',
        ],
      },
    ],
    partIds: ['podklad-spawalniczy', 'masa-uszczelniajaca', 'wosk-profile'],
    toolNames: ['Pistolet/sonda do wosku w profilach'],
    links: [L.usterki, L.gdzieKupic],
    answers: [{ label: 'Wróć do startu przewodnika', next: 'E0' }],
    sources: [`${GM4}, s. 8-1420–8-1422`],
  },
  R10: {
    id: 'R10', kind: 'solution',
    title: 'Rozwiązanie: warsztat blacharski albo odpuść egzemplarz',
    short: 'Konstrukcja, podłoga lub mocowania zgniłe: wycena po inspekcji decyduje, czy remont ma sens.',
    graphic: 'mapa',
    level: 'warsztat',
    sections: [
      {
        heading: 'Decyzja',
        body: [
          'Jeśli perforacja obejmuje próg wewnętrzny, podłogę, słupki lub mocowania kabiny, a do tego dochodzi korozja ramy, koszt i zakres remontu potrafią przekroczyć wartość auta. Nie ma uczciwej wyceny bez inspekcji kamerą i zdjęć — kwoty z forów i ogłoszeń nie są źródłem.',
          'Przy zakupie taki egzemplarz kupuj tylko świadomie, jako projekt z budżetem na blacharkę, albo odpuść i szukaj zdrowszego. Przy własnym aucie ustal z warsztatem zakres na piśmie i dokumentację zdjęciową wnętrza profili.',
        ],
        bullets: [
          'Nie maskuj konstrukcji szpachlą ani nakładkami przed przeglądem.',
          'Pytaj warsztat o zabezpieczenie wnętrza profili i drożność drenów, nie tylko o lakier.',
          'Porównaj koszt remontu z ceną zdrowszego egzemplarza.',
        ],
      },
    ],
    links: [L.kupujacy, L.modele, L.vin],
    answers: [{ label: 'Wróć do startu przewodnika', next: 'E0' }],
    sources: [KATALOGI, FORUM_COST, `${GM4}, s. 8-1421–8-1422`],
  },
};
