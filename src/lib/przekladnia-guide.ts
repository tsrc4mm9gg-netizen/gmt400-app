import type { GuideGraphic, GuideNode, GuidePart, GuideTool, GuideValue } from './guide-tree';

/**
 * Przewodnik: przekładnia kierownicza i wspomaganie GMT400 — drzewko decyzyjne.
 * Zakres: hydraulika wspomagania (pompa łopatkowa, zbiornik, przewody,
 * chłodnica, płyn GM 9985010 / 1050017), przekładnia śrubowa z kulkami
 * obiegowymi (Saginaw 700/708), EVO/VES, hydroboost, test ciśnienia,
 * odpowietrzanie i płukanie, regulacja preloadów na stole.
 * Granica: luz mechaniczny układu (pitman/idler, drążki, sworznie,
 * rag joint, geometria) jest w /poradniki/kierownica-zawieszenie —
 * tu tylko luz wewnętrzny przekładni i hydraulika, z linkami zamiast
 * dublowania.
 * Fakty: manual GM 1999 C/K tom 1 otwarty w sesji 25.12.2026 (Power
 * Steering System s. 2-7–2-67, Variable Effort Steering s. 2-244–2-276,
 * płyn 1052884/1050017 w Maintenance), karta RAVENOL PSF-Y otwarta
 * w sesji (deklaruje GM 9985010, 1050017, 89020661), forum gmt400.com
 * streszczone własnymi słowami. Części: wyłącznie wyszukiwanie Amazon
 * przez centralny helper affiliate (tag tylko dla rynku, dla którego go ustawiono), bez ASIN i bez cen.
 */

export const PRZEKLADNIA_GRAPHICS: Record<string, GuideGraphic> = {
  'uklad-hydrauliczny': {
    id: 'uklad-hydrauliczny', src: '/przekladnia-illustrations/uklad-hydrauliczny.svg',
    alt: 'Schemat blueprint układu wspomagania GMT400: pompa łopatkowa ze zbiornikiem na silniku, przewód ciśnieniowy do przekładni na ramie, przewód powrotny z chłodnicą, wałek kierowniczy i ramię pitmana',
    plate: 'Plansza 1', view: 'Układ: pompa, zbiornik, przekładnia, przewody',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). Pompa łopatkowa pracuje zanurzona w płynie zbiornika; ciśnienie idzie przewodem wysokiego ciśnienia do zaworu przekładni, a powrót — czasem przez chłodnicę — wraca do zbiornika. W hydroboost w obwodzie jest jeszcze wzmacniacz hamulca.',
    legend: ['Pompa łopatkowa + zbiornik: poziom na bagnecie FULL COLD / FULL HOT', 'Przewód ciśnieniowy: pompa → przekładnia (w hydroboost przez booster)', 'Powrót: przekładnia → chłodnica (jeśli jest) → zbiornik', 'Przekładnia na ramie: śruby 135 N·m, ramię pitmana na wielowypuście'],
  },
  'przekladnia-wnetrze': {
    id: 'przekladnia-wnetrze', src: '/przekladnia-illustrations/przekladnia-wnetrze.svg',
    alt: 'Schemat blueprint wnętrza przekładni Saginaw: wałek wejściowy z zaworem, śruba z kulkami obiegowymi, tłok-rack, sektor wału pitmana i dwie regulacje preloadu',
    plate: 'Plansza 2', view: 'Wnętrze przekładni: kulki obiegowe i sektor',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). Śruba i tłok-rack łączy „toczny gwint” z kulek obiegowych; zawór na wałku wejściowym kieruje płyn na jedną albo drugą stronę tłoka, a zęby tłoka obracają sektor wału pitmana. Dwie regulacje: preload łożyska śruby i over-center sektora.',
    legend: ['Zawór skrętny na wejściu: decyduje, dokąd płynie ciśnienie', 'Kulki obiegowe między śrubą a tłokiem-rackiem', 'Sektor wału pitmana zazębia się z tłokiem tylko w środku zakresu najciaśniej', 'Regulacje robi się na stole, w kolejności: łożysko śruby, potem over-center'],
  },
  'test-cisnienia': {
    id: 'test-cisnienia', src: '/przekladnia-illustrations/test-cisnienia.svg',
    alt: 'Schemat blueprint testu ciśnienia wspomagania: manometr z zaworem wpięty w przewód ciśnieniowy między pompą a przekładnią, termometr w zbiorniku',
    plate: 'Plansza 3', view: 'Test ciśnienia: manometr i zawór',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). Manometr z zaworem wpina się w przewód ciśnieniowy. Płyn rozgrzewa się do 65–77 °C, ciśnienie wstępne na jałowym to 550–860 kPa, a maksymalne pompy 1350–1450 psi (C3500HD 1465–1515 psi). Zaworu nie trzymaj zamkniętego dłużej niż 5 sekund.',
    legend: ['Płyn do testu: 65–77 °C (150–170 °F), poziom uzupełniony, układ odpowietrzony', 'Jałowy, zawór otwarty: 550–860 kPa (80–125 psi); powyżej 1380 kPa szukaj zwężenia', 'Pompa maks.: 9308–9998 kPa (1350–1450 psi), powtarzalność w 345 kPa (50 psi)', 'Na skręcie do oporu ciśnienie ma dojść do maks. pompy — inaczej przekładnia cieknie wewnątrz'],
  },
  'odpowietrzanie': {
    id: 'odpowietrzanie', src: '/przekladnia-illustrations/odpowietrzanie.svg',
    alt: 'Schemat blueprint odpowietrzania wspomagania: pompa próżniowa z adapterem na szyjce zbiornika, kierownica obracana o 180–360 stopni, piana w zbiorniku',
    plate: 'Plansza 4', view: 'Odpowietrzanie: próżnia i ruchy kierownicą',
    caption: 'Schemat poglądowy (ilustracja techniczna, nie zdjęcie). Manual każe odpowietrzać próżnią do 68 kPa (20 in Hg) przez 5 minut, potem pracą silnika i ruchami kierownicy 180–360° po 5 razy w obie strony, bez dochodzenia do oporu. Piana i mleczny płyn to powietrze — najpierw usuń nieszczelność.',
    legend: ['Próżnia maks. 68 kPa (20 in Hg), 5 minut; typowy spadek 7–10 kPa', 'Silnik na jałowym, kierownica 180–360° × 5 w obie strony, nie do oporu', 'Luźne złącze może nie cieknąć, a zasysać powietrze', 'Na końcu: ok. 16 km jazdy i kontrola — cicho, bez piany, poziom stabilny'],
  },
};

export const PRZEKLADNIA_PARTS: GuidePart[] = [
  { id: 'plyn-psf', name: 'Płyn wspomagania o specyfikacji GM 9985010 (np. RAVENOL PSF-Y 1211123)', number: 'GM 9985010 / 1050017', gmNumber: '1050017', fitment: 'specyfikacja z manuala; RAVENOL PSF-Y deklaruje GM 9985010, 1050017 i 89020661 na karcie producenta', search: 'RAVENOL PSF-Y power steering fluid GM 9985010', note: 'Nie ATF „bo podobny”: manual ostrzega, że zły płyn niszczy węże i uszczelki. Deklarację producenta płynu sprawdź na jego karcie, nie w katalogu sklepu.' },
  { id: 'pompa-wspomagania', name: 'Pompa wspomagania (power steering pump)', number: 'power steering pump GMT400', fitment: 'wg silnika, rocznika, EVO i hydroboost — warianty nie są zamienne „na oko”', search: 'power steering pump 1997 Silverado Suburban 5.7 GMT400', note: 'Nowa pompa zwykle bez koła pasowego i bez EVO — przekładasz swoje; forum ostrzega przed regenerowanymi egzemplarzami z zaworem zacinającym się na jałowym.' },
  { id: 'przekladnia', name: 'Przekładnia kierownicza (steering gear box)', number: 'steering gear box GMT400', fitment: '2WD/4WD, 1500/2500/3500 i rocznik; potwierdź po VIN i starym numerze', search: 'steering gear box 1997 Chevy K1500 Suburban GMT400', note: 'Regenerowana przekładnia bywa loterią (opinia forum z przewodnika luzu): kupuj z prawem zwrotu i sprawdź luz oraz centrowanie przed montażem.' },
  { id: 'zestaw-uszczelnien-przekladni', name: 'Zestaw uszczelnień przekładni (steering gear seal kit)', number: 'steering gear seal kit Saginaw', fitment: 'model 700 albo 708 — zestaw dobierz do swojej przekładni', search: 'Saginaw steering gear seal kit GM truck 700 708', note: 'Uszczelnienie wału pitmana i wejścia to praca na stole z regulacją preloadów po złożeniu, nie wymiana „z wierzchu”.' },
  { id: 'zestaw-uszczelnien-pompy', name: 'Zestaw uszczelnień pompy i zbiornika (pump seal kit)', number: 'power steering pump seal kit', fitment: 'wariant regular albo hydroboost — inne zbiorniki i złącza', search: 'power steering pump seal kit GM truck Saginaw', note: 'Manual: przy składaniu zawsze nowe o-ringi, smarowane płynem wspomagania; magnes w zbiorniku wyczyść.' },
  { id: 'przewod-cisnieniowy', name: 'Przewód wysokiego ciśnienia (pressure hose)', number: 'power steering pressure hose GMT400', fitment: 'wg silnika, EVO i hydroboost; trasa i złącza muszą się zgadzać', search: 'power steering pressure hose 1997 Silverado 5.7', note: 'Forum: dziura w przewodzie ciśnieniowym udawała awarię pompy. Po montażu pilnuj, by przewód niczego nie dotykał — kontakt to hałas i przetarcie.' },
  { id: 'przewod-powrotny', name: 'Przewód powrotny (return hose) z opaskami', number: 'power steering return hose', fitment: 'średnica i długość wg starego przewodu; opaski nowe', search: 'power steering return hose GM truck', note: 'Luźna opaska powrotu może zasysać powietrze bez widocznego wycieku — manual wymienia ją przy diagnozie piany.' },
  { id: 'chlodnica-wspomagania', name: 'Chłodnica wspomagania (power steering cooler)', number: 'power steering cooler GMT400', fitment: 'montaż na ramie albo typ fin — wg wyposażenia auta', search: 'power steering cooler GM truck GMT400', note: 'Nie każde GMT400 ją ma; dokładka ma sens przy dużych kołach i ciężkiej pracy, ale najpierw sprawny układ i świeży płyn.' },
  { id: 'zbiornik-pompy', name: 'Zbiornik pompy wspomagania (reservoir)', number: 'power steering reservoir GMT400', fitment: 'regular albo hydroboost; czasem zdalny zbiornik w dieslu/heavy duty', search: 'power steering pump reservoir GM truck GMT400', note: 'Pęknięty zbiornik i o-ring zbiornik–pompa to częste źródło „znikającego” płynu; wymiana wg manuala wymaga zdjęcia pompy.' },
  { id: 'evo-bypass', name: 'Zestaw obejścia EVO (EVO bypass / elimination kit)', number: 'GM 19168825 (forum)', fitment: 'auta z EVO ok. 1997+; numer z wątku forum — potwierdź przed zakupem', search: 'GM 19168825 EVO bypass kit power steering', note: 'NIEPEWNOŚĆ: numer i dostępność podaje forum, nie manual 1999. Alternatywa z forum: przewód ciśnieniowy sprzed EVO (np. 1996) do pompy bez EVO.' },
  { id: 'czujnik-evo', name: 'Czujnik prędkości kierownicy EVO (handwheel speed sensor)', number: 'EVO steering wheel speed sensor', fitment: 'w dolnym łożysku kolumny; dostępność nowych sztuk niepewna', search: 'GM EVO handwheel speed sensor steering column', note: 'Forum: to on najczęściej pada w EVO; NOS bywa na aukcjach. Diagnozę potwierdź skanerem, nie wymianą w ciemno.' },
  { id: 'kolo-pasowe-pompy', name: 'Koło pasowe pompy wspomagania (pulley)', number: 'power steering pump pulley GMT400', fitment: 'średnica i offset wg silnika; zdejmowane ściągaczem J 25034-C', search: 'power steering pump pulley GM truck 5.7 Vortec', note: 'Manual zabrania wciskania koła prasą — uszkodzisz pompę. Koło ma siedzieć równo z końcem wałka, z luzem 0,5 mm.' },
];

export const PRZEKLADNIA_TOOLS: GuideTool[] = [
  { name: 'Zestaw do kół pasowych pompy (ściągacz + instalator)', search: 'power steering pump pulley puller installer kit', note: 'Odpowiednik J 25034-C / J 25033-C z manuala; bez niego pompa i koło zwykle kończą źle.' },
  { name: 'Manometr wspomagania z zaworem (pressure tester)', search: 'power steering pressure tester gauge valve', note: 'Odpowiednik J 5176-E/J 25323-A; zakres musi obejmować ponad 10 MPa (1500 psi).' },
  { name: 'Pompa próżniowa ręczna + adapter zbiornika', search: 'hand vacuum pump power steering bleeder adapter', note: 'Odpowiednik J 35555 + J 43485: odpowietrzanie próżnią do 68 kPa wg manuala.' },
  { name: 'Klucz dynamometryczny 5–60 N·m', search: 'torque wrench 5-60 Nm 3/8', note: 'Przewody 27–33 N·m, pompa 50 N·m, pokrywa przekładni 60 N·m — bez zgadywania.' },
  { name: 'Klucz dynamometryczny 40–200 N·m', search: 'torque wrench 40-200 Nm 1/2', note: 'Śruby przekładni do ramy 135 N·m; nakrętka pitmana wg tabeli manuala 285 N·m wymaga większego zakresu — patrz wartości.' },
  { name: 'Klucz do pomiaru preloadu w N·m / lb-in (belkowy)', search: 'beam torque wrench inch pound 1/4', note: 'Preload łożyska śruby 0,7–1,7 N·m i over-center +0,7–1,1 N·m mierzy się na stole, nie „na czucie”.' },
  { name: 'Ściągacz ramienia pitmana (pitman arm puller)', search: 'pitman arm puller GM truck', note: 'Do wymiany przekładni; młotek i widelec niszczą uszczelnienie wału.' },
  { name: 'Skaner z obsługą modułu EVO/Passlock', search: 'OBD2 scanner GM enhanced EVO Passlock', note: 'EVO diagnozuje się skanerem: komunikacja z modułem, DTC, sygnał czujnika 0,2–4,9 V. Dobór: przewodnik skanera.' },
  { name: 'Strzykawka / odsysarka do płynu + pojemnik', search: 'fluid extractor syringe power steering', note: 'Opróżnienie zbiornika przed pracą i wymiana płynu „po trochu” bez rozpinania układu.' },
  { name: 'Latarka inspekcyjna + lusterko + preparat do mycia', search: 'inspection mirror LED flashlight brake cleaner', note: 'Lokalizacja wycieku zaczyna się od umycia i osuszenia wszystkiego, jak każe manual.' },
];

export const PRZEKLADNIA_VALUES: GuideValue[] = [
  { label: 'Płyn wspomagania', value: 'GM 1052884 (pint) / 1050017 (quart) lub odpowiednik; specyfikacja GM 9985010', source: 'Manual GM 1999 tom 1, Maintenance — Fluid and Lubricant Recommendations (otwarte w sesji); 9985010 z zadania i karty RAVENOL PSF-Y' },
  { label: 'RAVENOL PSF-Y', value: 'producent deklaruje m.in. GM 9985010, GM 1050017, GM 89020661 (nr art. 1211123)', source: 'Karta produktu ravenol.de otwarta w sesji 25.12.2026 — deklaracja producenta płynu, nie GM' },
  { label: 'Poziom płynu', value: 'zimny: między dołem znaku COLD/FULL a końcem bagnetu; gorący (ok. 80 °C): między HOT/FULL a COLD/FULL', source: 'Manual GM 1999 tom 1, Checking and Adding Power Steering Fluid s. 2-30' },
  { label: 'Ciśnienie maks. pompy', value: '9308–9998 kPa (1350–1450 psi); C3500HD 10 101–10 446 kPa (1465–1515 psi); powtarzalność w 345 kPa (50 psi)', source: 'Manual GM 1999 tom 1, specyfikacje s. 2-7 i test s. 2-12–2-13' },
  { label: 'Ciśnienie wstępne na jałowym', value: '550–860 kPa (80–125 psi) przy zaworze otwartym; powyżej 1380 kPa (200 psi) szukaj zwężenia przewodów', source: 'Manual GM 1999 tom 1, Power Steering System Test Procedure s. 2-13' },
  { label: 'Warunki testu ciśnienia', value: 'płyn 65–77 °C (150–170 °F); zawór w pełni zamknięty maks. 5 sekund, inaczej uszkodzisz pompę', source: 'Manual GM 1999 tom 1, s. 2-12–2-13' },
  { label: 'Odpowietrzanie', value: 'próżnia maks. 68 kPa (20 in Hg) przez 5 min (typowy spadek 7–10 kPa), potem silnik i kierownica 180–360° × 5, nie do oporu', source: 'Manual GM 1999 tom 1, Bleeding Power Steering System s. 2-31–2-35' },
  { label: 'Śruby przekładni do ramy', value: '135 N·m (100 lb ft)', source: 'Manual GM 1999 tom 1, tabela s. 2-7 i wymiana przekładni s. 2-49' },
  { label: 'Nakrętka wału pitmana', value: '285 N·m (215 lb ft) wg tabeli s. 2-7 — NIEPEWNOŚĆ: przewodnik luzu podaje 250 N·m z innego miejsca manuala; zweryfikuj dla rocznika', source: 'Manual GM 1999 tom 1 s. 2-7 (otwarte w sesji); rozbieżność oznaczona wprost' },
  { label: 'Pompa: śruby przód / nakrętki tył', value: '50 N·m (37 lb ft) i 50 N·m (37 lb ft); koło pasowe równo z końcem wałka, luz 0,5 mm, bez prasy', source: 'Manual GM 1999 tom 1, wymiana pompy 5.0/5.7 s. 2-19–2-20' },
  { label: 'Przewody ciśnieniowe', value: 'tabela: przy przekładni 33 N·m, przy pompie 28 N·m; procedury podają 27–28 N·m — NIEPEWNOŚĆ w manualu, nie dokręcaj „na siłę”', source: 'Manual GM 1999 tom 1, tabela s. 2-7 oraz s. 2-36–2-49 (otwarte w sesji)' },
  { label: 'Preload łożyska śruby (worm thrust)', value: 'nakrętka regulacyjna 28–31 N·m, cofnąć 15–25° (13 mm na obwodzie); moment obrotu przy środku 0,7–1,7 N·m (6–15 lb in)', source: 'Manual GM 1999 tom 1, regulacje przekładni 708 s. 2-50–2-53' },
  { label: 'Over-center sektora pitmana', value: 'dodać 0,7–1,1 N·m (6–10 lb in) do zmierzonego preloadu łożyska; przeciwnakrętka 49 N·m (36 lb ft)', source: 'Manual GM 1999 tom 1, Pitman Shaft Over-Center Preload s. 2-52–2-53' },
  { label: 'Pokrywa boczna przekładni', value: 'śruby 60 N·m (45 lb ft wg tabeli; procedura 44 lb ft)', source: 'Manual GM 1999 tom 1, tabela s. 2-7 i s. 2-54' },
  { label: 'EVO: bezpieczniki i czujnik', value: 'Fuse 21 SECURITY/STRG i Fuse 4 GAUGES; sygnał czujnika prędkości kierownicy 0,2–4,9 V na skanerze', source: 'Manual GM 1999 tom 1, Variable Effort Steering System Check s. 2-249–2-250' },
  { label: 'Zimny płyn', value: 'przy −12 °C i niżej gęsty płyn utrudnia skręt; manual każe spuścić, przepłukać i zalać płynem low-temperature lub odpowiednikiem', source: 'Manual GM 1999 tom 1, diagnostyka ciężkiego skrętu s. 2-16' },
];

const M = 'Manual GM 1999 C/K tom 1 (otwarty w sesji 25.12.2026)';
const F = 'Forum gmt400.com — streszczone własnymi słowami, opinie oznaczone jako opinie';

export const PRZEKLADNIA_START = 'A';

export const PRZEKLADNIA_NODES: Record<string, GuideNode> = {
  A: {
    id: 'A', kind: 'start', title: 'Przekładnia i wspomaganie: wybierz objaw',
    short: 'Ciężko, hałas, wyciek, piana, ściąganie albo luz w samej przekładni. Luz mechaniczny układu ma osobny przewodnik.',
    level: 'każdy', graphic: 'uklad-hydrauliczny',
    sections: [
      { heading: 'Zanim zaczniesz — bezpieczeństwo', bullets: [
        '⚠️ Brak wspomagania nie znaczy brak kierowania: manual mówi, że przy utracie ciśnienia auto da się prowadzić ręcznie, ale siła na kierownicy rośnie wielokrotnie, zwłaszcza na postoju. Nie jeździj normalnie z wyciekiem ani pustym zbiornikiem.',
        'Pompa pracująca na sucho niszczy się szybko, a opiłki idą w cały układ. Poziom płynu sprawdź przed każdą dalszą jazdą.',
        'Nie trzymaj kierownicy dociśniętej do oporu — manual ostrzega przed uszkodzeniem pompy; przy teście ciśnienia zawór zamknięty maks. 5 sekund.',
        'Gorący płyn i pasek napędowy: pracuj na zimnym albo ostrożnie, ręce z dala od paska przy pracującym silniku.',
      ] },
      { heading: 'Granica tego przewodnika', body: [
        'Tu diagnozujemy hydraulikę i wnętrze przekładni: pompę, zbiornik, przewody, chłodnicę, płyn, EVO, hydroboost i regulacje przekładni. Luz na drążkach, pitmanie/idlerze, sworzniach, rag joincie i geometrię opisuje przewodnik „Kierownica i zawieszenie” — jeśli kierownica ma martwy ruch, a wspomaganie działa cicho i równo, zacznij tam.',
      ] },
    ],
    links: [
      { href: '/poradniki/kierownica-zawieszenie', label: 'Luz mechaniczny: kierownica i zawieszenie' },
      { href: '/diagnoza', label: 'Diagnoza objawów' },
      { href: '/pojemnosci', label: 'Pojemności i płyny' },
    ],
    answers: [
      { label: 'Ciężko się kręci / brak wspomagania', next: 'A1' },
      { label: 'Wycie, jęk, syk albo stukanie', next: 'A2' },
      { label: 'Wyciek, ubywa płynu, piana w zbiorniku', next: 'A3' },
      { label: 'Ściąga, nie wraca, szarpie przy skręcie', next: 'A4' },
      { label: 'Luz w samej przekładni / regulacja', next: 'A5' },
      { label: 'Budowa układu, płyn i dobór części', next: 'A6' },
    ],
    sources: [`${M}: opis układu s. 2-66, diagnostyka s. 2-12–2-18`],
  },
  A1: {
    id: 'A1', kind: 'question', title: 'Ciężko się kręci albo wspomaganie zniknęło',
    short: 'Najpierw poziom płynu i pasek, potem EVO, na końcu test ciśnienia: pompa kontra przekładnia.',
    level: 'każdy',
    sections: [
      { heading: 'Kolejność, która oszczędza pieniądze', bullets: [
        'Poziom i stan płynu — niski poziom to najczęstsza przyczyna ciężkiego skrętu i hałasu jednocześnie.',
        'Pasek napędowy: ślizgający się pasek daje szarpanie i ciężki skręt, zwłaszcza na zimno i przy oporze.',
        'Czy ciężko w obie strony, czy tylko w jedną? Obie strony = ciśnienie/przepływ (pompa, EVO, zwężenie). Jedna strona albo „ciągnie samo” = zawór przekładni.',
        'Czy pomaga podniesienie obrotów? Tak = pompa nie daje ciśnienia/przepływu na jałowym (zużycie albo zacinający się zawór przepływu — forum opisuje takie regenerowane pompy).',
        'Czy auto ma EVO (ok. 1997+, złącze elektryczne na pompie)? Uszkodzony EVO potrafi zostawić ciężki skręt na postoju albo przeciwnie — za lekki w trasie.',
        'Hydroboost: ciężka kierownica razem z twardym pedałem hamulca wskazuje wspólne źródło — pompę i jej zasilanie.',
      ] },
    ],
    links: [{ href: '/poradniki/hamulce-abs', label: 'Hamulce i ABS (hydroboost)' }],
    answers: [
      { label: 'Sprawdź poziom i stan płynu', next: 'C1' },
      { label: 'Sprawdź pasek i koło pompy', next: 'C2' },
      { label: 'Auto ma EVO — sprawdź je', next: 'C6' },
      { label: 'Test ciśnienia: pompa czy przekładnia', next: 'C5' },
      { label: 'Hydroboost: ciężka kierownica i twardy pedał', next: 'C7' },
    ],
    sources: [`${M}: diagnostyka ciężkiego skrętu s. 2-14–2-16`, F],
  },
  A2: {
    id: 'A2', kind: 'question', title: 'Hałas: wycie, jęk, syk, stukanie',
    short: 'Syk przy oporze bywa normalny. Wycie i jęk to zwykle powietrze, niski poziom albo pompa.',
    level: 'każdy',
    sections: [
      { heading: 'Rozpoznaj dźwięk', bullets: [
        'Syk (hiss) przy skręcie na postoju i przy oporze: manual mówi wprost — pewien syk ma każdy zawór wspomagania i nie ma związku ze sprawnością. Wymiana zaworu zwykle nie pomaga, chyba że syk jest skrajny.',
        'Jęk/groan rosnący przy skręcie: niski poziom albo powietrze w płynie (nieszczelne złącze ciśnieniowe). Najpierw poziom, potem odpowietrzenie.',
        'Wycie (whine) zależne od obrotów: pompa, powietrze, zwężenie powrotu albo za gęsty/zimny płyn.',
        'Pisk/chirp i squeal: pasek ślizga się na kole pompy — sprawdź pasek, napinacz i ustawienie kół.',
        'Grzechot/stukanie (rattle/chuckle) w przekładni: luźne mocowanie przekładni, luźny pitman, przewód dotykający nadwozia, zła regulacja over-center. Lekkie stukanie poza środkiem zakresu manual uznaje za normalne — nie kasuj go regulacją poniżej limitu.',
        'Stukanie z pompy: luźna nakrętka koła, zacinające się łopatki, przewód dotykający innych części.',
      ] },
    ],
    answers: [
      { label: 'Poziom i stan płynu', next: 'C1' },
      { label: 'Pasek i koło pompy', next: 'C2' },
      { label: 'Odpowietrzenie i płukanie', next: 'C4' },
      { label: 'Regulacja przekładni — czy to ona stuka', next: 'C8' },
    ],
    sources: [`${M}: Objectionable Hiss s. 2-13, hałasy pompy i przekładni s. 2-14–2-18`],
  },
  A3: {
    id: 'A3', kind: 'question', title: 'Wyciek, ubytek płynu, piana',
    short: 'Umyj, osusz, skręcaj z pomocnikiem i znajdź dokładne miejsce. Piana to powietrze, nie „zły płyn”.',
    level: 'każdy', graphic: 'odpowietrzanie',
    sections: [
      { heading: 'Zasada manuala', body: [
        'Nie wymieniaj części po mokrej plamie. Manual każe umyć i osuszyć wszystkie elementy i złącza, uzupełnić płyn, odpowietrzyć, jeśli zbiornik był pusty, a potem z pomocnikiem skręcać od oporu do oporu (bez trzymania na oporze) i obserwować, skąd dokładnie cieknie.',
      ] },
      { heading: 'Typowe miejsca', bullets: [
        'Złącza przewodów przy pompie i przekładni (o-ringi), zagnioty i przetarcia przewodu ciśnieniowego.',
        'Uszczelnienie wału pitmana (dół przekładni) i wejścia wałka (góra, przy rag joincie).',
        'O-ring zbiornik–pompa, pęknięty zbiornik, korek i szyjka zbiornika przy przepełnieniu.',
        'Chłodnica wspomagania i jej opaski; w hydroboost także złącza boostera.',
        'Piana/mleczny płyn i niski poziom: powietrze zasysane przez nieszczelność powrotu, opaski albo uszczelnienie pompy. Bardzo zimny płyn przy niskim poziomie też się napowietrza.',
      ] },
    ],
    answers: [
      { label: 'Lokalizacja wycieku krok po kroku', next: 'C3' },
      { label: 'Piana: odpowietrzenie i szukanie zasysania', next: 'C4' },
      { label: 'Poziom i dobór płynu', next: 'C1' },
      { label: 'Przewody, chłodnica i zbiornik', next: 'C9' },
    ],
    sources: [`${M}: External Leakage Check s. 2-13, piana s. 2-16`],
  },
  A4: {
    id: 'A4', kind: 'question', title: 'Ściąga, nie wraca do środka, szarpie',
    short: 'Najpierw opony, geometria i mechanika; zawór przekładni dopiero po wykluczeniu prostych przyczyn.',
    level: 'każdy',
    sections: [
      { heading: 'Co mówi manual', bullets: [
        'Auto „prowadzi” w jedną stronę: najpierw równa, płaska droga w obie strony, potem geometria kół; dopiero potem niezrównoważony zawór przekładni i ocierający wałek kolumny.',
        'Kierownica nie wraca: za niskie ciśnienie w oponach, ocieranie kołnierza sprzęgła o korek regulacyjny, ciasne łożyska wałka, niecentryczne sworznie drążków, brak smarowania, zacinający się zawór, za ciasna regulacja przekładni, zagięty przewód powrotny, geometria.',
        'Szarpanie/surge przy skręcie: niski poziom, ślizgający się pasek, zacinający się zawór przepływu/EVO, za niskie ciśnienie pompy, zawór bezpieczeństwa przekładni.',
        'Kopanie kierownicy (kickback) i luźny układ: powietrze, luźne mocowanie przekładni, zużyte połączenia, łożyska kół, zużyta przekładnia.',
      ] },
    ],
    links: [
      { href: '/poradniki/kierownica-zawieszenie', label: 'Geometria i luz mechaniczny' },
      { href: '/poradniki/zawieszenie-geometria', label: 'Zawieszenie i geometria' },
      { href: '/poradniki/felgi-opony', label: 'Felgi i opony' },
    ],
    answers: [
      { label: 'Poziom płynu i powietrze w układzie', next: 'C1' },
      { label: 'EVO: za lekko w trasie / za ciężko na postoju', next: 'C6' },
      { label: 'Test ciśnienia i zawór przekładni', next: 'C5' },
      { label: 'Regulacja przekładni (za ciasna?)', next: 'C8' },
    ],
    sources: [`${M}: Poor Return, Surges, Leads to One Side s. 2-15–2-16`],
  },
  A5: {
    id: 'A5', kind: 'question', title: 'Luz w samej przekładni i jej regulacja',
    short: 'Najpierw wyklucz rag joint i drążki. Regulacje przekładni manual każe robić na stole, nie na aucie.',
    level: 'z narzędziami', graphic: 'przekladnia-wnetrze',
    sections: [
      { heading: 'Granica z przewodnikiem luzu', body: [
        'Jeśli wałek wejściowy przekładni obraca się w zakresie luzu, a ramię pitmana stoi — luz jest w przekładni. Jeśli wałek wejściowy stoi, a kierownica się rusza — luz jest wyżej (rag joint, wałek, kolumna). Cały test dry park i limity połączeń są w przewodniku „Kierownica i zawieszenie”.',
      ] },
      { heading: 'Dwie regulacje, jedna kolejność', bullets: [
        'Preload łożyska śruby (worm thrust bearing) — nakrętka regulacyjna na wejściu przekładni.',
        'Over-center sektora pitmana — śruba na pokrywie bocznej, regulowana tylko w środku zakresu.',
        'Manual: regulacja to korekta, nie okresowa obsługa; przekładnię zdejmuje się z auta, spuszcza płyn i mierzy moment obrotu. Najpierw łożysko śruby, potem over-center.',
        'Forum (opinie): kręcenie śrubą over-center na aucie o 1/8–1/4 obrotu czasem pomaga, ale równie często robi ciasny środek i brak powrotu kierownicy. Traktuj to jako ostateczność z zaznaczeniem pozycji wyjściowej, nie jako procedurę.',
      ] },
    ],
    links: [{ href: '/poradniki/kierownica-zawieszenie', label: 'Test dry park i luz mechaniczny' }],
    answers: [
      { label: 'Regulacja na stole krok po kroku', next: 'C8' },
      { label: 'Plan: regulacja przekładni na stole', next: 'R8' },
      { label: 'Plan: wymiana przekładni', next: 'R3' },
    ],
    sources: [`${M}: regulacje s. 2-50–2-53`, F],
  },
  A6: {
    id: 'A6', kind: 'question', title: 'Budowa układu, płyn i dobór części',
    short: 'Jak działa pompa i przekładnia, jaki płyn (GM 9985010), czym różnią się EVO i hydroboost.',
    level: 'każdy',
    sections: [
      { heading: 'W skrócie', bullets: [
        'Pompa łopatkowa zanurzona w zbiorniku tłoczy płyn przez zawór przepływu/EVO do przekładni; zawór bezpieczeństwa ogranicza ciśnienie maks.',
        'Przekładnia Saginaw: śruba + kulki obiegowe + tłok-rack + sektor pitmana; zawór na wejściu kieruje płyn na strony tłoka.',
        'EVO (ok. 1997+): elektroniczny zawór na pompie ogranicza przepływ ze wzrostem prędkości — lekko na postoju, sztywniej w trasie.',
        'Hydroboost (głównie heavy duty i diesel): ta sama pompa zasila też wzmacniacz hamulca — awaria pompy to ciężka kierownica i twardy pedał.',
      ] },
    ],
    answers: [
      { label: 'Budowa: pompa, przekładnia, EVO, hydroboost', next: 'I1' },
      { label: 'Jaki płyn: GM 9985010 i Ravenol PSF-Y', next: 'I2' },
      { label: 'Dobór części i warianty', next: 'I3' },
      { label: 'Bezpieczeństwo: czego nie robić', next: 'I4' },
    ],
    sources: [`${M}: Description and Operation s. 2-66, EVO s. 2-274–2-276`],
  },
  C1: {
    id: 'C1', kind: 'check', title: 'Poziom, stan i rodzaj płynu',
    short: 'Bagnet FULL COLD/FULL HOT, kolor i zapach, piana. Ubytek zawsze ma przyczynę — znajdź ją.',
    level: 'każdy', graphic: 'uklad-hydrauliczny',
    sections: [
      { heading: 'Pomiar wg manuala', steps: [
        'Zimny układ: poziom między dołem znaku COLD/FULL a końcem bagnetu.',
        'Gorący: silnik do ok. 80 °C płynu, wyłącz, poziom między HOT/FULL a COLD/FULL.',
        'Dolewaj tylko płyn o właściwej specyfikacji (GM 9985010 / 1050017 lub odpowiednik deklarujący tę specyfikację), małymi porcjami.',
        'Po każdej pracy przy układzie odpowietrz — inaczej odczyt poziomu kłamie, a powietrze hałasuje i niszczy pompę.',
      ] },
      { heading: 'Stan płynu', bullets: [
        'Ciemny, mętny, pachnący spalenizną: płyn przepracowany albo przegrzany — płukanie i szukanie przyczyny (zwężenie, ciężka praca, chłodnica).',
        'Piana/bąbelki: powietrze — nieszczelność zasysająca albo za niski poziom.',
        'Opiłki metalu: zużycie pompy/przekładni; samo dolanie nie wystarczy, układ trzeba przepłukać, a źródło opiłków usunąć.',
        'Manual: brudny układ płuczesz; wyjątkowo brudny rozbierasz (pompa i przekładnia) przed dalszą jazdą.',
      ] },
    ],
    partIds: ['plyn-psf'],
    links: [{ href: '/pojemnosci', label: 'Pojemności i płyny' }],
    answers: [
      { label: 'Niski poziom / dolewka i odpowietrzenie', next: 'R1' },
      { label: 'Ubywa — lokalizuj wyciek', next: 'C3' },
      { label: 'Piana — odpowietrzanie i zasysanie powietrza', next: 'C4' },
      { label: 'Jaki płyn kupić', next: 'I2' },
    ],
    sources: [`${M}: Checking and Adding s. 2-30, płyn w Maintenance`],
  },
  C2: {
    id: 'C2', kind: 'check', title: 'Pasek napędowy i koło pompy',
    short: 'Ślizgający się pasek udaje słabą pompę: pisk, szarpanie, ciężki skręt na zimno.',
    level: 'każdy',
    sections: [
      { heading: 'Kontrola', bullets: [
        'Stan paska: pęknięcia, zeszklenie, olej/płyn na pasku, prawidłowe prowadzenie na kołach.',
        'Napinacz i ustawienie kół w jednej płaszczyźnie; koło pompy dokręcone i bez bicia.',
        'Manual wiąże chirp/squeal i szarpanie przy skręcie wprost ze ślizgającym się paskiem pompy.',
        'Koło pompy zdejmuje i zakłada się ściągaczem/instalatorem (J 25034-C/J 25033-C), nigdy prasą ani młotkiem; po montażu koło równo z końcem wałka, luz 0,5 mm.',
      ] },
    ],
    partIds: ['kolo-pasowe-pompy'],
    toolNames: ['Zestaw do kół pasowych pompy (ściągacz + instalator)'],
    links: [{ href: '/poradniki/rozruch-ladowanie', label: 'Rozruch i ładowanie (pasek i osprzęt)' }],
    answers: [
      { label: 'Pasek OK — test ciśnienia', next: 'C5' },
      { label: 'Poziom płynu też sprawdź', next: 'C1' },
      { label: 'Plan: wymiana pompy', next: 'R2' },
    ],
    sources: [`${M}: Belt Squeal/Chirp s. 2-17, wymiana pompy s. 2-19–2-20`],
  },
  C3: {
    id: 'C3', kind: 'check', title: 'Lokalizacja wycieku',
    short: 'Umyj i osusz wszystko, uzupełnij, skręcaj z pomocnikiem bez trzymania oporu, obserwuj.',
    level: 'każdy',
    sections: [
      { heading: 'Procedura z manuala własnymi słowami', steps: [
        'Silnik wyłączony. Umyj i osusz wszystkie elementy i złącza układu.',
        'Sprawdź zbiornik, uzupełnij płyn do poziomu; jeśli zbiornik był pusty — odpowietrz układ.',
        'Uruchom silnik. Pomocnik skręca kierownicą od oporu do oporu kilka razy, bez trzymania na oporze.',
        'Latarką i lusterkiem znajdź dokładne miejsce wycieku: złącze, zagniot, uszczelnienie wału, zbiornik, chłodnica, booster.',
        'Napraw przyczynę, nie objaw: o-ring, przewód, uszczelnienie albo element. Potem odpowietrz i sprawdź poziom po jeździe ok. 16 km.',
      ] },
      { heading: 'Uwagi', bullets: [
        'Przewody nie mogą dotykać ramy, nadwozia ani silnika — kontakt to hałas i przetarcie; nie wyginaj rurek ręką.',
        'Złącza dokręcaj momentem (tabela: 33 N·m przy przekładni, 28 N·m przy pompie; procedury 27–28 N·m — rozbieżność manuala oznaczona w wartościach).',
        'Nie odpalaj silnika z odpiętymi przewodami; otwarte króćce zaślepiaj, żeby nie wpuścić brudu.',
      ] },
    ],
    toolNames: ['Latarka inspekcyjna + lusterko + preparat do mycia', 'Klucz dynamometryczny 5–60 N·m'],
    answers: [
      { label: 'Cieknie przewód / złącze', next: 'R5' },
      { label: 'Cieknie przekładnia (wał pitmana/wejście)', next: 'R4' },
      { label: 'Cieknie pompa / zbiornik', next: 'R9' },
      { label: 'Nie widać wycieku, a ubywa', next: 'C4' },
    ],
    sources: [`${M}: External Leakage Check s. 2-13, przewody s. 2-36–2-48`],
  },
  C4: {
    id: 'C4', kind: 'check', title: 'Odpowietrzanie i płukanie układu',
    short: 'Próżnia 68 kPa, potem silnik i ruchy kierownicy. Płukanie: powrót do pojemnika, świeży płyn, bez ponownego użycia starego.',
    level: 'z narzędziami', graphic: 'odpowietrzanie',
    sections: [
      { heading: 'Odpowietrzanie wg manuala', steps: [
        'Zbiornik do FULL COLD. Adapter próżniowy na szyjkę, próżnia maks. 68 kPa (20 in Hg), odczekaj 5 minut (typowy spadek 7–10 kPa).',
        'Zdejmij adapter, korek na miejsce, silnik na jałowym, wyłącz, sprawdź poziom — powtarzaj, aż poziom się ustabilizuje.',
        'Silnik na jałowym: kierownica 180–360° w obie strony po 5 razy, nie do oporu.',
        'Wyłącz, sprawdź poziom i powtórz próżnię. Płyn ma być bez piany, bąbelków i przebarwień.',
        'Jazda ok. 16 km: gładkie wspomaganie, cicho, poziom stabilny, brak wycieków i piany.',
      ] },
      { heading: 'Gdy próżnia ucieka', bullets: [
        'Manual każe zaślepić króćce pompy i powtórzyć próbę: ucieka nadal = pompa; trzyma = szukaj dalej w układzie.',
        'Podejrzane: opaski i o-ringi powrotu, o-ringi ciśnienia, o-ringi przewodów przekładni, o-ring zbiornik–pompa. Luźne złącze może nie cieknąć, a zasysać powietrze.',
      ] },
      { heading: 'Płukanie', steps: [
        'Przód auta uniesiony, koła swobodne. Powrót odpięty przy pompie, króciec pompy zaślepiony, powrót do dużego pojemnika.',
        'Silnik na jałowym, pomocnik dolewa świeży płyn do zbiornika, kierownica od oporu do oporu bez trzymania na oporze.',
        'Podłącz wszystko, uzupełnij i odpowietrz. Po ok. 15 minutach pracy sprawdź spływany płyn: nadal brudny = wymień przewody, rozbierz i wyczyść albo wymień elementy.',
        'Spuszczonego płynu nigdy nie używaj ponownie.',
      ] },
    ],
    partIds: ['plyn-psf', 'przewod-powrotny'],
    toolNames: ['Pompa próżniowa ręczna + adapter zbiornika', 'Strzykawka / odsysarka do płynu + pojemnik'],
    answers: [
      { label: 'Plan: płyn, odpowietrzenie, kontrola', next: 'R1' },
      { label: 'Powietrze wraca — lokalizuj nieszczelność', next: 'C3' },
      { label: 'Nadal ciężko/hałasuje — test ciśnienia', next: 'C5' },
    ],
    sources: [`${M}: Bleeding s. 2-31–2-35, Flushing s. 2-35`],
  },
  C5: {
    id: 'C5', kind: 'check', title: 'Test ciśnienia: pompa kontra przekładnia',
    short: 'Manometr z zaworem, płyn 65–77 °C. Pompa 1350–1450 psi; na skręcie ma dojść do maks., inaczej przekładnia cieknie wewnątrz.',
    level: 'warsztat', graphic: 'test-cisnienia',
    sections: [
      { heading: 'Przygotowanie', bullets: [
        'Najpierw poziom, odpowietrzenie, pasek i brak zwężeń — test na zapowietrzonym układzie kłamie.',
        'Rozgrzej płyn skrętami do 65–77 °C (150–170 °F); nie skręcaj w miejscu więcej niż 5 razy bez przetoczenia auta (płaskie miejsca na oponach).',
        'Manometr z zaworem (J 5176-E/J 25323-A lub odpowiednik) wpięty w przewód ciśnieniowy.',
      ] },
      { heading: 'Odczyty i wnioski', bullets: [
        'Jałowy, zawór otwarty: 550–860 kPa (80–125 psi). Powyżej 1380 kPa (200 psi): zwężenie przewodów albo źle złożony zawór poppet.',
        'Zawór zamykasz w pełni 3 razy, maks. 5 sekund za każdym razem. Pompa sprawna: 9308–9998 kPa (1350–1450 psi), C3500HD 10 101–10 446 kPa, rozrzut w 345 kPa (50 psi).',
        'Wysokie, ale niepowtarzalne ciśnienia: zacinający się zawór przepływu — wyjmij, wyczyść, usuń zadziory, przepłucz układ.',
        'Stałe ciśnienie między 690 kPa a 9308 kPa: wymień zawór przepływu i sprawdź ponownie; nadal niskie — zespół wirujący pompy/pompa.',
        'Zawór otwarty, skręt do obu oporów: ciśnienie ma dojść do maks. pompy przynajmniej z jednej strony. Nie dochodzi = wewnętrzny wyciek przekładni (uszczelnienia tłoka/zaworu) — naprawa albo wymiana przekładni.',
      ] },
    ],
    toolNames: ['Manometr wspomagania z zaworem (pressure tester)'],
    answers: [
      { label: 'Pompa nie daje ciśnienia', next: 'R2' },
      { label: 'Przekładnia cieknie wewnątrz', next: 'R3' },
      { label: 'Ciśnienia dobre — sprawdź EVO', next: 'C6' },
      { label: 'Ciśnienia dobre — mechanika i geometria', next: 'A4' },
    ],
    sources: [`${M}: Power Steering System Test Procedure s. 2-12–2-13`],
  },
  C6: {
    id: 'C6', kind: 'check', title: 'EVO / VES: zmienna siła wspomagania',
    short: 'Za ciężko na postoju albo za lekko w trasie. Diagnoza skanerem: moduł, bezpieczniki, czujnik kolumny.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Jak to działa', body: [
        'Solenoid EVO na wylocie pompy ogranicza przepływ ze wzrostem prędkości: pełne wspomaganie na postoju, sztywniejsza kierownica w trasie. Moduł EVO/Passlock pod deską bierze sygnał prędkości auta i czujnika prędkości kierownicy w dolnym łożysku kolumny. Przy wykrytej usterce moduł wyłącza EVO i zostaje maksymalne wspomaganie do wyłączenia zapłonu.',
      ] },
      { heading: 'Diagnoza wg manuala', steps: [
        'Skaner: czy łączy się z modułem EVO/Passlock? Odczytaj DTC (nie ma kodów błyskowych; kasowanie tylko skanerem).',
        'Zasilanie: Fuse 21 SECURITY/STRG i Fuse 4 GAUGES, masy i złącza modułu.',
        'Na skanerze obserwuj czujnik prędkości kierownicy i solenoid: przy obrocie kierownicy sygnał ma się zmieniać (0,2–4,9 V).',
        'Forum (opinie): najczęściej pada czujnik w kolumnie; objawy to ciężki skręt na postoju albo nagłe „lodowisko” — za lekkie wspomaganie przy małym ruchu kierownicy.',
      ] },
      { heading: 'Opcje naprawy', bullets: [
        'Naprawa EVO: czujnik kolumny (dostępność niepewna, bywa NOS), moduł, wiązka, solenoid na pompie.',
        'Obejście EVO: zestaw GM 19168825 podawany przez forum (NIEPEWNOŚĆ co do dostępności) albo pompa/przewód sprzed EVO; po obejściu wspomaganie jest stałe, jak w starszych rocznikach.',
        'Samo odpięcie wtyczki to nie naprawa: forum jest podzielone co do odczuć, a manual przewiduje przy usterce maksymalne wspomaganie — w trasie może być za lekko.',
      ] },
    ],
    partIds: ['evo-bypass', 'czujnik-evo'],
    toolNames: ['Skaner z obsługą modułu EVO/Passlock'],
    links: [
      { href: '/poradniki/passlock-rke-bcm', label: 'Passlock + RKE/BCM (wspólny moduł)' },
      { href: '/poradniki/skaner-diagnostyczny', label: 'Skaner diagnostyczny' },
    ],
    answers: [
      { label: 'Plan: naprawa albo obejście EVO', next: 'R6' },
      { label: 'EVO OK — test ciśnienia', next: 'C5' },
      { label: 'Plan: wymiana pompy (z EVO)', next: 'R2' },
    ],
    sources: [`${M}: Variable Effort Steering s. 2-244–2-276`, F],
  },
  C7: {
    id: 'C7', kind: 'check', title: 'Hydroboost: wspólna pompa kierownicy i hamulca',
    short: 'Ciężka kierownica + twardy pedał = wspólne źródło. Najpierw płyn, pasek, pompa; booster na końcu.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Rozpoznanie', bullets: [
        'Hydroboost poznasz po boosterze hydraulicznym przy pompie hamulcowej zamiast dużego podciśnieniowego serwa i dodatkowych przewodach z pompy wspomagania.',
        'Obwód: pompa → booster → przekładnia, powroty do zbiornika. Niski poziom, powietrze i słaba pompa uderzają w kierownicę i hamulec jednocześnie.',
        'Manual 1999 opisuje osobne warianty pompy i zbiornika hydroboost oraz przewody boostera (złącza 27 N·m w procedurach); dobór części musi uwzględniać hydroboost.',
        'Akumulator ciśnienia boostera daje kilka wspomaganych naciśnięć po zgaśnięciu silnika — jego stan ocenia warsztat; nie rozbieraj boostera bez procedury dla swojego rocznika.',
      ] },
    ],
    links: [{ href: '/poradniki/hamulce-abs', label: 'Hamulce i ABS' }],
    answers: [
      { label: 'Poziom płynu i odpowietrzenie', next: 'C1' },
      { label: 'Test ciśnienia pompy', next: 'C5' },
      { label: 'Plan: hydroboost krok po kroku', next: 'R7' },
    ],
    sources: [`${M}: pompa/zbiornik hydroboost s. 2-10, 2-24–2-29, przewody boostera s. 2-40–2-42`],
  },
  C8: {
    id: 'C8', kind: 'check', title: 'Regulacja przekładni na stole',
    short: 'Kolejność: preload łożyska śruby, potem over-center w środku zakresu. Pomiar momentem, nie czuciem.',
    level: 'warsztat', graphic: 'przekladnia-wnetrze',
    sections: [
      { heading: 'Zasady z manuala', bullets: [
        'Regulacja tylko jako korekta, nie okresowo; przekładnia zdjęta z auta, płyn spuszczony, obudowa w imadle.',
        'Najpierw preload łożyska śruby, potem over-center sektora. Odwrotna kolejność daje fałszywy wynik.',
        'Centrowanie: policz obroty wałka od oporu do oporu, cofnij o połowę; płaska strona wałka wejściowego ma być u góry i równoległa do pokrywy bocznej.',
      ] },
      { heading: 'Wartości', bullets: [
        'Nakrętka regulacyjna łożyska: dokręć 28–31 N·m do oporu, zaznacz, cofnij 15–25° (13 mm na obwodzie) i zabezpiecz przeciwnakrętką.',
        'Moment obrotu wałka przy środku: 0,7–1,7 N·m (6–15 lb in) z zamontowaną śrubą i tłokiem.',
        'Over-center: śrubą regulacyjną dodaj 0,7–1,1 N·m (6–10 lb in) do zmierzonego preloadu; przeciwnakrętka 49 N·m, śrubę przytrzymaj.',
        'Forum (opinie): za ciasny środek = kierownica nie wraca i szybkie zużycie; regulacja nie naprawi zużytych kulek, sektora ani uszczelnień.',
      ] },
    ],
    toolNames: ['Klucz do pomiaru preloadu w N·m / lb-in (belkowy)'],
    answers: [
      { label: 'Plan: regulacja na stole', next: 'R8' },
      { label: 'Regulacja nie pomoże — wymiana przekładni', next: 'R3' },
      { label: 'Uszczelnienie przekładni przy okazji', next: 'R4' },
    ],
    sources: [`${M}: regulacje przekładni 708 s. 2-50–2-53`, F],
  },
  C9: {
    id: 'C9', kind: 'check', title: 'Przewody, chłodnica i zbiornik',
    short: 'Zwężenie powrotu grzeje i hałasuje, chłodnica cieknie na opaskach, zbiornik pęka i zasysa powietrze.',
    level: 'każdy',
    sections: [
      { heading: 'Przewody', bullets: [
        'Zagięty/zaciśnięty powrót: ciężki skręt, brak powrotu, hałas i grzanie płynu. Manual każe wymienić zagięty powrót, nie prostować go na siłę.',
        'Przewód dotykający ramy/nadwozia/silnika: hałas i przetarcie. Po montażu sprawdź prześwity przy skręcie w obie strony.',
        'Wysokie ciśnienie wstępne na jałowym (powyżej 1380 kPa) wskazuje zwężenie przewodów.',
      ] },
      { heading: 'Chłodnica i zbiornik', bullets: [
        'Chłodnica na ramie albo typ fin: wycieki na złączach i opaskach, korozja rurek, zapchane żeberka. Śruba wspornika chłodnicy ramowej 5 N·m, złącze przy przekładni 27 N·m wg procedury.',
        'Zbiornik: pęknięcia, o-ring zbiornik–pompa, magnes w środku do wyczyszczenia przy składaniu; nowe o-ringi smarowane płynem.',
        'Zdalny zbiornik występuje w części wariantów heavy duty/diesel — NIEPEWNOŚĆ: potwierdź wyposażenie swojego auta przed zakupem części.',
      ] },
    ],
    partIds: ['przewod-cisnieniowy', 'przewod-powrotny', 'chlodnica-wspomagania', 'zbiornik-pompy'],
    answers: [
      { label: 'Plan: wymiana przewodów', next: 'R5' },
      { label: 'Plan: zbiornik i chłodnica', next: 'R9' },
      { label: 'Lokalizacja wycieku', next: 'C3' },
    ],
    sources: [`${M}: przewody s. 2-36–2-42, chłodnica s. 2-43–2-48, zbiornik s. 2-24–2-29`],
  },
  R1: {
    id: 'R1', kind: 'solution', title: 'Plan: płyn, odpowietrzenie, kontrola po jeździe',
    short: 'Dolej właściwy płyn małymi porcjami, odpowietrz wg manuala, znajdź przyczynę ubytku.',
    level: 'każdy',
    sections: [
      { heading: 'Kroki', steps: [
        'Uzupełnij płyn o specyfikacji GM 9985010 / 1050017 do FULL COLD, małymi porcjami (zbiornik jest mały, łatwo przelać).',
        'Odpowietrz: próżnia do 68 kPa przez 5 minut albo przynajmniej praca silnika i ruchy kierownicy 180–360° po 5 razy, bez oporu; poziom koryguj na bieżąco.',
        'Znajdź przyczynę ubytku (lokalizacja wycieku) — dolanie bez naprawy to tylko odroczenie.',
        'Jazda ok. 16 km i kontrola: cicho, bez piany, poziom stabilny, sucho pod autem.',
        'Płyn ciemny/spalony: zaplanuj płukanie całego układu, nie tylko dolewkę.',
      ] },
    ],
    partIds: ['plyn-psf'],
    toolNames: ['Pompa próżniowa ręczna + adapter zbiornika', 'Strzykawka / odsysarka do płynu + pojemnik'],
    links: [{ href: '/pojemnosci', label: 'Pojemności i płyny' }],
    answers: [{ label: 'Ubywa dalej — lokalizuj wyciek', next: 'C3' }, { label: 'Wróć do objawów', next: 'A' }],
    sources: [`${M}: s. 2-30–2-35`],
  },
  R2: {
    id: 'R2', kind: 'solution', title: 'Plan: wymiana pompy wspomagania',
    short: 'Koło ściągaczem, śruby 50 N·m, EVO przekładasz albo świadomie omijasz, na końcu odpowietrzenie.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Przed zakupem', bullets: [
        'Wariant wg silnika, rocznika, EVO i hydroboost. Pompa bez EVO do auta z EVO wymaga obejścia albo przewodu sprzed EVO — zdecyduj przed rozbiórką.',
        'Forum (opinie): regenerowane pompy bywają wadliwe z pudełka (zacinający się zawór na jałowym). Kupuj z prawem zwrotu, zachowaj starą pompę i jej zawór do porównania.',
        'Przygotuj płyn, o-ringi złączy i zestaw do koła pasowego.',
      ] },
      { heading: 'Wymiana wg manuala (5.0/5.7; 7.4 i 6.5 analogicznie)', steps: [
        'Miska pod pompę, odessaj płyn ze zbiornika, odepnij przewody i zaślep je.',
        'Zdejmij pasek i koło pasowe ściągaczem J 25034-C (pilot do dna wałka).',
        'Śruby przodu i nakrętki tyłu, wtyczka EVO, pompa na stół. EVO/zawór przepływu przełóż wg procedury, jeśli nowa pompa ich nie ma.',
        'Montaż: śruby i nakrętki 50 N·m, koło instalatorem J 25033-C równo z końcem wałka (luz 0,5 mm), bez prasy.',
        'Przewody momentem, pasek, wtyczka EVO, zalanie i odpowietrzenie; sprawdź prześwity przewodów i wiązki.',
      ] },
    ],
    partIds: ['pompa-wspomagania', 'plyn-psf', 'kolo-pasowe-pompy'],
    toolNames: ['Zestaw do kół pasowych pompy (ściągacz + instalator)', 'Klucz dynamometryczny 5–60 N·m'],
    answers: [{ label: 'Odpowietrzenie po wymianie', next: 'C4' }, { label: 'Nadal ciężko — test ciśnienia', next: 'C5' }],
    sources: [`${M}: wymiana pompy s. 2-19–2-24`, F],
  },
  R3: {
    id: 'R3', kind: 'solution', title: 'Plan: wymiana przekładni kierowniczej',
    short: 'Znaki na wałku, śruby do ramy 135 N·m, pitman momentem z manuala, odpowietrzenie i geometria.',
    level: 'warsztat',
    sections: [
      { heading: 'Przed zakupem', bullets: [
        'Wariant wg napędu (2WD/4WD), klasy (1500/2500/3500) i rocznika; potwierdź po VIN i numerze starej przekładni.',
        'Regenerowana przekładnia: sprawdź luz na wejściu, centrowanie (równe obroty w obie strony) i gładkość pracy przed montażem; prawo zwrotu obowiązkowe (opinia forum: loteria).',
        'Przy okazji: rag joint/wałek, przewody i płyn — taniej teraz niż drugi raz to samo rozbierać.',
      ] },
      { heading: 'Wymiana wg manuala', steps: [
        'Miska pod przekładnię, odepnij przewody, unieś je i zaślep końce oraz króćce.',
        'Zaznacz położenie wałka pośredniego i zdejmij go; zdejmij ramię pitmana ściągaczem.',
        'Śruby przekładni do ramy — przekładnia jest ciężka, podeprzyj ją.',
        'Montaż: wałek wejściowy w sprzęgło wg znaków, śruby do ramy 135 N·m (100 lb ft).',
        'Pitman na wielowypust wg znaku/master spline, nakrętka momentem z manuala swojego rocznika (tabela 1999: 285 N·m — patrz niepewność w wartościach).',
        'Wałek pośredni, przewody momentem, zalanie, odpowietrzenie, kontrola wycieków i centrowania kierownicy; geometria, jeśli ruszałeś drążki.',
      ] },
    ],
    partIds: ['przekladnia', 'plyn-psf'],
    toolNames: ['Ściągacz ramienia pitmana (pitman arm puller)', 'Klucz dynamometryczny 40–200 N·m'],
    links: [{ href: '/poradniki/kierownica-zawieszenie', label: 'Pitman, drążki i geometria po naprawie' }],
    answers: [{ label: 'Odpowietrzenie po wymianie', next: 'C4' }, { label: 'Luz został — sprawdź mechanikę', next: 'A5' }],
    sources: [`${M}: Power Steering Gear Replacement s. 2-49`, F],
  },
  R4: {
    id: 'R4', kind: 'solution', title: 'Plan: uszczelnienie przekładni',
    short: 'Zestaw do modelu 700/708, praca na stole, po złożeniu regulacja obu preloadów.',
    level: 'warsztat',
    sections: [
      { heading: 'Zakres', bullets: [
        'Typowe wycieki: uszczelnienie wału pitmana, wejście wałka/zawór, pokrywa boczna, korek końcowy obudowy.',
        'Manual opisuje wymianę wału pitmana z pokrywą, korka końcowego, zaworu i tłoka-racka jako prace poza autem, z narzędziami specjalnymi (m.in. arbor J 21552 do tłoka).',
        'Kulki obiegowe: forum ostrzega, że w części przekładni kulki mają dwa rozmiary i muszą wracać naprzemiennie — rozbieraj tylko, jeśli wiesz, co robisz, i dokumentuj kolejność.',
      ] },
      { heading: 'Kroki', steps: [
        'Zdejmij przekładnię (plan wymiany), spuść płyn, umyj obudowę z zewnątrz.',
        'Wymień uszczelnienia z zestawu do swojego modelu; o-ringi smaruj płynem wspomagania, pierścienie teflonowe zakładaj bez skręcania.',
        'Pokrywa boczna: nowa uszczelka, śruby 60 N·m.',
        'Ustaw preload łożyska śruby i over-center wg wartości manuala, w tej kolejności.',
        'Montaż, zalanie, odpowietrzenie, kontrola wycieków po jeździe ok. 16 km.',
      ] },
    ],
    partIds: ['zestaw-uszczelnien-przekladni', 'plyn-psf'],
    toolNames: ['Klucz do pomiaru preloadu w N·m / lb-in (belkowy)'],
    answers: [{ label: 'Regulacja preloadów', next: 'C8' }, { label: 'Za dużo ryzyka — wymiana przekładni', next: 'R3' }],
    sources: [`${M}: naprawy przekładni s. 2-53–2-65`, F],
  },
  R5: {
    id: 'R5', kind: 'solution', title: 'Plan: wymiana przewodów wspomagania',
    short: 'Trasa jak fabryczna, bez skręcania i dotykania innych części, momenty złączy, odpowietrzenie.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Kroki', steps: [
        'Odessaj płyn ze zbiornika, miska pod auto, odepnij przewód i zaślep króćce.',
        'Nowy przewód prowadź dokładnie starą trasą, z naturalną krzywizną; nie wyginaj rurek ręką i nie skręcaj przewodu przy dokręcaniu.',
        'Złącza: tabela manuala 33 N·m przy przekładni i 28 N·m przy pompie (procedury 27–28 N·m — rozbieżność oznaczona); nowe o-ringi.',
        'Opaski powrotu nowe i dociśnięte; przewód nie może dotykać ramy, nadwozia ani silnika przy skręcie w obie strony.',
        'Zalej, odpowietrz, sprawdź wycieki z pomocnikiem skręcającym bez trzymania oporu.',
      ] },
      { heading: 'Dobór', bullets: [
        'Przewód ciśnieniowy dobieraj wg silnika, EVO i hydroboost; wersja sprzed EVO różni się złączem przy pompie (forum).',
        'Jeśli płyn był brudny, wymiana przewodów to dobry moment na płukanie układu.',
      ] },
    ],
    partIds: ['przewod-cisnieniowy', 'przewod-powrotny', 'plyn-psf'],
    toolNames: ['Klucz dynamometryczny 5–60 N·m'],
    answers: [{ label: 'Odpowietrzenie po wymianie', next: 'C4' }, { label: 'Nadal cieknie — lokalizacja', next: 'C3' }],
    sources: [`${M}: Power Steering Hoses Replacement s. 2-36–2-42`, F],
  },
  R6: {
    id: 'R6', kind: 'solution', title: 'Plan: naprawa EVO albo świadome obejście',
    short: 'Najpierw diagnoza skanerem. Obejście daje stałe wspomaganie jak w starszych rocznikach.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Droga A: naprawa EVO', steps: [
        'Skaner: DTC modułu EVO/Passlock, zasilanie (Fuse 21, Fuse 4), sygnał czujnika kolumny 0,2–4,9 V.',
        'Wymień wadliwy element: czujnik prędkości kierownicy, moduł, wiązkę albo solenoid na pompie.',
        'Po naprawie: kasowanie DTC skanerem i jazda próbna — lekko na postoju, sztywniej w trasie.',
      ] },
      { heading: 'Droga B: obejście EVO', steps: [
        'Zestaw obejścia podawany przez forum jako GM 19168825 (NIEPEWNOŚĆ: potwierdź numer i dostępność) albo pompa bez EVO z przewodem ciśnieniowym sprzed EVO.',
        'Forum opisuje wymianę bez zdejmowania koła pompy: dostęp po odsunięciu kompresora klimatyzacji i wspornika — zakres zależy od silnika, pracuj wg manuala swojego auta.',
        'Wtyczkę EVO zabezpiecz przed wodą i przypnij do wiązki; po montażu zalanie i odpowietrzenie.',
        'Efekt: stała siła wspomagania niezależna od prędkości. To modyfikacja układu kierowniczego — wykonujesz na własną odpowiedzialność.',
      ] },
    ],
    partIds: ['evo-bypass', 'czujnik-evo', 'przewod-cisnieniowy'],
    toolNames: ['Skaner z obsługą modułu EVO/Passlock'],
    links: [{ href: '/poradniki/passlock-rke-bcm', label: 'Moduł EVO/Passlock' }],
    answers: [{ label: 'Odpowietrzenie po pracy', next: 'C4' }, { label: 'Nadal ciężko — test ciśnienia', next: 'C5' }],
    sources: [`${M}: Variable Effort Steering s. 2-249–2-276`, F],
  },
  R7: {
    id: 'R7', kind: 'solution', title: 'Plan: hydroboost — od wspólnych przyczyn do boostera',
    short: 'Płyn, pasek, pompa i przewody najpierw. Booster i akumulator ciśnienia ocenia warsztat z procedurą rocznika.',
    level: 'warsztat',
    sections: [
      { heading: 'Kroki', steps: [
        'Poziom i stan płynu, odpowietrzenie, lokalizacja wycieków — także złącza boostera (27 N·m wg procedur manuala).',
        'Pasek i koło pompy; test ciśnienia pompy (1350–1450 psi, C3500HD wyżej).',
        'Słaba pompa = wymiana na wariant hydroboost (inny zbiornik i złącza niż regular).',
        'Sprawna pompa, a pedał nadal twardy albo kierownica ciężka tylko przy hamowaniu: diagnostyka boostera i akumulatora ciśnienia w warsztacie, z procedurą dla konkretnego rocznika.',
        'Po każdej pracy: odpowietrzenie wspomagania i kontrola hamulca przed wyjazdem na drogę.',
      ] },
    ],
    partIds: ['pompa-wspomagania', 'przewod-cisnieniowy', 'plyn-psf'],
    links: [{ href: '/poradniki/hamulce-abs', label: 'Hamulce i ABS' }],
    answers: [{ label: 'Test ciśnienia', next: 'C5' }, { label: 'Wymiana pompy', next: 'R2' }],
    sources: [`${M}: warianty hydroboost s. 2-10, 2-24–2-29, 2-40–2-42`],
  },
  R8: {
    id: 'R8', kind: 'solution', title: 'Plan: regulacja przekładni na stole',
    short: 'Zdjęcie przekładni, preload łożyska śruby, over-center w środku, pomiar momentem, montaż i odpowietrzenie.',
    level: 'warsztat',
    sections: [
      { heading: 'Kroki', steps: [
        'Zdejmij przekładnię (znaki na wałku, pitman ściągaczem), spuść płyn, zamocuj w imadle.',
        'Preload łożyska śruby: nakrętka 28–31 N·m do oporu, znak, cofnięcie 15–25° (13 mm), zabezpieczenie przeciwnakrętką (klucz J 42882 lub odpowiednik).',
        'Wycentruj przekładnię: obroty od oporu do oporu podziel na pół; płaska strona wałka u góry, równoległa do pokrywy.',
        'Zmierz moment obrotu przy środku: 0,7–1,7 N·m. Śrubą over-center dodaj 0,7–1,1 N·m; przeciwnakrętka 49 N·m przy przytrzymanej śrubie.',
        'Montaż: śruby do ramy 135 N·m, pitman i wałek wg znaków, przewody momentem, zalanie i odpowietrzenie.',
        'Jazda próbna: brak ciasnego środka, kierownica wraca, brak stukania i wycieków. Ciasny środek = cofnij over-center, nie „rozjeżdżaj” na siłę.',
      ] },
    ],
    partIds: ['zestaw-uszczelnien-przekladni', 'plyn-psf'],
    toolNames: ['Klucz do pomiaru preloadu w N·m / lb-in (belkowy)', 'Ściągacz ramienia pitmana (pitman arm puller)'],
    answers: [{ label: 'Szczegóły regulacji', next: 'C8' }, { label: 'Nie pomogło — wymiana przekładni', next: 'R3' }],
    sources: [`${M}: regulacje s. 2-50–2-53, wymiana s. 2-49`, F],
  },
  R9: {
    id: 'R9', kind: 'solution', title: 'Plan: zbiornik pompy i chłodnica wspomagania',
    short: 'Nowe o-ringi, czysty magnes, opaski i złącza momentem, potem odpowietrzenie.',
    level: 'z narzędziami',
    sections: [
      { heading: 'Zbiornik', steps: [
        'Pompa zdjęta z auta, płyn spuszczony; zdejmij kołki mocujące i zespół złącza/zaworu wg procedury dla wariantu regular albo hydroboost.',
        'Zbiornik od obudowy pompy, stare o-ringi do wymiany, magnes wyczyść; zdeformowany korek welch w obudowie = wymiana obudowy/pompy wg manuala.',
        'Składanie: nowe o-ringi smarowane płynem, kołki mocujące 58 N·m, zespół złącza 75 N·m (wariant hydroboost wg manuala — potwierdź dla swojego).',
      ] },
      { heading: 'Chłodnica', steps: [
        'Odessaj płyn, odepnij chłodnicę od przekładni i pompy, zaślep króćce.',
        'Chłodnica ramowa: dostęp po zdjęciu zderzaka i osłony silnika; śruba wspornika 5 N·m, osłona 34 N·m, złącze przy przekładni 27 N·m, opaska przy pompie zaciśnięta do zera szczeliny.',
        'Trasa jak fabryczna, bez dotykania innych części; zalanie i odpowietrzenie.',
      ] },
    ],
    partIds: ['zbiornik-pompy', 'chlodnica-wspomagania', 'zestaw-uszczelnien-pompy', 'plyn-psf'],
    toolNames: ['Klucz dynamometryczny 5–60 N·m'],
    answers: [{ label: 'Odpowietrzenie po pracy', next: 'C4' }, { label: 'Nadal cieknie — lokalizacja', next: 'C3' }],
    sources: [`${M}: zbiornik s. 2-24–2-29, chłodnica s. 2-43–2-48`],
  },
  I1: {
    id: 'I1', kind: 'info', title: 'Budowa: pompa, przekładnia, EVO, hydroboost',
    short: 'Pompa łopatkowa w zbiorniku, przekładnia z kulkami obiegowymi, zawór na wejściu, EVO i hydroboost jako warianty.',
    level: 'każdy', graphic: 'przekladnia-wnetrze',
    sections: [
      { heading: 'Pompa i zbiornik', body: [
        'Pompa łopatkowa pracuje zanurzona w płynie zbiornika. W obudowie: pierścień krzywkowy, płyty ciśnieniowa i oporowa, wirnik z łopatkami; obok zawór przepływu ze sprężyną i zaworem bezpieczeństwa ograniczającym ciśnienie maks. Na wylocie części aut siedzi solenoid EVO.',
      ] },
      { heading: 'Przekładnia', body: [
        'Śruba wałka wejściowego i tłok-rack łączy toczny gwint z kulek obiegowych. Zawór na wejściu kieruje płyn na jedną albo drugą stronę tłoka, a zęby tłoka obracają sektor wału pitmana i przez ramię pitmana cały układ drążków. Przy utracie ciśnienia kierowanie ręczne nadal działa, tylko ciężko.',
      ] },
      { heading: 'Warianty', bullets: [
        'Model przekładni 700/708 (manual 1999 opisuje oba; regulacje szczegółowo dla 708) — zestawy uszczelnień dobieraj do modelu.',
        'EVO ok. 1997+: solenoid na pompie, moduł EVO/Passlock, czujnik w kolumnie. Auta 15 000 GVW (RPO C5B) bez EVO wg manuala.',
        'Hydroboost: pompa zasila też wzmacniacz hamulca; osobne zbiorniki, złącza i przewody.',
        'Chłodnica wspomagania i zdalny zbiornik: tylko część wyposażenia — sprawdź swoje auto, nie katalog.',
      ] },
    ],
    links: [
      { href: '/poradniki/kierownica-zawieszenie', label: 'Mechanika układu kierowniczego' },
      { href: '/narzedzia/rpo', label: 'Dekoder RPO / SPID' },
    ],
    answers: [{ label: 'Jaki płyn', next: 'I2' }, { label: 'Dobór części', next: 'I3' }, { label: 'Wróć do objawów', next: 'A' }],
    sources: [`${M}: Description and Operation s. 2-66, EVO s. 2-274–2-276`],
  },
  I2: {
    id: 'I2', kind: 'info', title: 'Jaki płyn: GM 9985010, 1050017 i Ravenol PSF-Y',
    short: 'Manual: GM 1052884/1050017 lub odpowiednik. Ravenol PSF-Y deklaruje GM 9985010 — sprawdź kartę producenta.',
    level: 'każdy',
    sections: [
      { heading: 'Specyfikacja', bullets: [
        'Manual GM 1999: płyn wspomagania GM 1052884 (1 pint) / 1050017 (1 quart) lub odpowiednik.',
        'Specyfikacja GM 9985010 to numer, po którym dobierasz odpowiedniki; RAVENOL PSF-Y (nr art. 1211123) deklaruje na karcie producenta m.in. GM 9985010, GM 1050017 i GM 89020661.',
        'Deklaracja producenta płynu to nie certyfikat GM — dlatego kupuj płyn, którego producent wprost wymienia 9985010/1050017, i zachowaj kartę produktu.',
        'Manual ostrzega: zły płyn niszczy węże i uszczelki i powoduje wycieki. ATF i „uniwersalne” płyny bez deklaracji 9985010 omijaj.',
        'Zimno poniżej −12 °C: gęsty płyn utrudnia skręt; manual przewiduje płyn low-temperature po spuszczeniu i płukaniu.',
      ] },
      { heading: 'Wymiana', bullets: [
        'Dolewka małymi porcjami do FULL COLD; po pracy przy układzie odpowietrzanie.',
        'Pełna wymiana = płukanie powrotem do pojemnika świeżym płynem; starego płynu nie używaj ponownie.',
        'Ilości nie zgaduj z internetu: kup z zapasem na płukanie i odpowietrzenie, poziom ustaw bagnetem.',
      ] },
    ],
    partIds: ['plyn-psf'],
    links: [{ href: '/pojemnosci', label: 'Pojemności i płyny' }, { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' }],
    answers: [{ label: 'Plan: płyn i odpowietrzenie', next: 'R1' }, { label: 'Płukanie układu', next: 'C4' }],
    sources: [`${M}: Maintenance — płyny, s. 2-16 i 2-30`, 'Karta RAVENOL PSF-Y (ravenol.de) otwarta w sesji 25.12.2026'],
  },
  I3: {
    id: 'I3', kind: 'info', title: 'Dobór części i warianty bez zgadywania',
    short: 'Silnik, rocznik, 2WD/4WD, klasa, EVO i hydroboost decydują o pompie, przekładni i przewodach.',
    level: 'każdy',
    sections: [
      { heading: 'Zanim zamówisz', bullets: [
        'Ustal: rocznik, silnik, napęd, klasę (1500/2500/3500), EVO (wtyczka na pompie), hydroboost (booster hydrauliczny), chłodnicę wspomagania.',
        'Numery ze starej części i VIN wygrywają z opisem sklepu; RPO ze SPID pomaga przy wyposażeniu.',
        'Pompa zwykle bez koła i bez EVO; przekładnia regenerowana wymaga sprawdzenia luzu przed montażem i prawa zwrotu.',
        'Zestawy uszczelnień: osobno model przekładni 700/708 i wariant pompy regular/hydroboost.',
        'Numer zestawu obejścia EVO 19168825 pochodzi z forum — NIEPEWNOŚĆ, potwierdź przed zakupem.',
      ] },
    ],
    links: [
      { href: '/vin', label: 'Dekoder VIN' },
      { href: '/narzedzia/rpo', label: 'Dekoder RPO / SPID' },
      { href: '/poradniki/zamiennosc', label: 'Zamienność części' },
      { href: '/poradniki/gdzie-kupic', label: 'Gdzie kupić części' },
    ],
    answers: [{ label: 'Budowa i warianty', next: 'I1' }, { label: 'Wróć do objawów', next: 'A' }],
    sources: [`${M}: grupy SPO s. 2-7–2-8, warianty s. 2-19–2-29`, F],
  },
  I4: {
    id: 'I4', kind: 'info', title: 'Bezpieczeństwo: czego nie robić',
    short: 'Nie trzymaj oporu, nie jeździj na suchej pompie, nie reguluj przekładni w ciemno, nie lej złego płynu.',
    level: 'każdy',
    sections: [
      { heading: 'Zasady', bullets: [
        'Nie trzymaj kierownicy na oporze i nie zamykaj zaworu testowego dłużej niż 5 sekund — pompa dostaje wtedy maksymalne ciśnienie i grzeje płyn.',
        'Nie jeździj z pustym zbiornikiem: pompa na sucho niszczy się i zanieczyszcza cały układ opiłkami.',
        'Nie odpalaj silnika z odpiętymi przewodami; króćce zaślepiaj, układ trzymaj w czystości.',
        'Nie wciskaj koła pompy prasą ani młotkiem; nie wyginaj rurek ręką; przewody nie mogą niczego dotykać.',
        'Regulacja over-center na aucie „na czucie” potrafi zrobić ciasny środek i brak powrotu kierownicy — manual każe regulować na stole z pomiarem momentu.',
        'Modyfikacje (obejście EVO, inna przekładnia) wykonujesz na własną odpowiedzialność; po każdej pracy przy układzie odpowietrz, sprawdź wycieki i zrób jazdę próbną w bezpiecznym miejscu.',
      ] },
    ],
    answers: [{ label: 'Wróć do objawów', next: 'A' }, { label: 'Budowa układu', next: 'I1' }],
    sources: [`${M}: ostrzeżenia s. 2-12–2-13, 2-20, 2-31, 2-36`],
  },
};
