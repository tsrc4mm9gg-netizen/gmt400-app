import type { Metadata } from 'next';
import Link from 'next/link';
import AccordionSection from '../../ui/AccordionSection';
import Breadcrumbs from '../../ui/Breadcrumbs';
import EntryBadges from '../../ui/EntryBadges';
import FAQ from '../../ui/FAQ';
import JsonLd from '../../ui/JsonLd';
import { WorkshopNotice } from '../../../components/ui/workshop-notice';

export const dynamic = 'force-static';
export const revalidate = false;

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Korozja GMT400 — rama, kabina i przewody: gdzie sprawdzać',
  description: 'Praktyka warsztatowa: korozja GMT400 — tylna rama, wieszaki resorów, mocowania kabiny, drążki skrętne, progi, core support, przewody.',
  alternates: { canonical: 'https://www.gmt400.pl/poradniki/korozja-ramy-przewodow' },
  openGraph: { type: 'website', locale: 'pl_PL', siteName: 'GMT400', url: 'https://www.gmt400.pl/poradniki/korozja-ramy-przewodow', title: 'Korozja GMT400 — rama, kabina i przewody', description: 'Gdzie GMT400 gnije naprawdę: rama, mocowania kabiny, progi, narożniki i przewody pod podwoziem. Oględziny krok po kroku i zasady konserwacji.' },
}, { path: '/poradniki/korozja-ramy-przewodow', type: 'article' });

const ROWS: [string, string, string, string][] = [
  ['Rama — tylny odcinek nad mostem', 'Kanał lub podnośnik, latarka i młotek: opukuj podłużnice nad osią i za nią, szukaj łuszczenia warstwami i miękkich miejsc pod grubą powłoką.', 'Wysokie — nośny element, naprawa spawalnicza', 'Oczyść do zdrowego metalu, oceń ubytek przekroju; dopiero potem powłoka. Perforacja = wycena spawania przed zakupem.'],
  ['Wieszaki i mocowania resorów', 'Oględziny nitów/śrub wieszaków, okolice uch resorów i amortyzatorów; ruszaj autem na boki i słuchaj, czy coś pracuje w mocowaniu.', 'Wysokie — obciążenie zawieszenia', 'Nie konserwuj „na oko”: korozja pod wieszakiem wymaga demontażu i oceny blachy ramy pod nim.'],
  ['Przednie mocowania kabiny i zderzaka', 'Zajrzyj pod kabinę przy przednich słupkach i za przedni zderzak; sprawdź poduszki mocowań i blachę wokół śrub.', 'Średnie–wysokie', 'Wymiana poduszek przy zgniłym gnieździe nie ma sensu — najpierw naprawa blachy gniazda.'],
  ['Gniazda drążków skrętnych (4WD)', 'W wersjach 4WD obejrzyj poprzeczkę i gniazda regulacji drążków skrętnych pod kabiną; szukaj pęknięć powłoki i rdzy w zagłębieniach.', 'Średnie–wysokie', 'Po oczyszczeniu zabezpiecz profile i okolice regulacji; zapieczona regulacja to osobny koszt.'],
  ['Progi wewnętrzne i zewnętrzne', 'Otwórz drzwi, sprawdź dolne ranty i spód progów palcem w rękawicy; bąble lakieru zwykle oznaczają korozję od środka profilu.', 'Wysokie — typowe miejsce GMT400', 'Szczegółowa procedura w przewodniku korozji progów; wosk do profili dopiero po naprawie i udrożnieniu drenów.'],
  ['Narożniki kabiny (cab corners)', 'Dolne narożniki za drzwiami, od zewnątrz i od spodu; woda z drenów i błoto zbierają się właśnie tam.', 'Wysokie', 'Wstawka blacharska zamiast szpachli; sprawdź, czy woda nie stoi w profilu.'],
  ['Dolne ranty drzwi i tylne nadkola', 'Ranty drzwi od środka, krawędzie nadkoli i okolice listew; szukaj bąbli i odspojonego lakieru.', 'Średnie', 'Oczyść ranty, zabezpiecz wnęki drzwi i drożność otworów odpływowych.'],
  ['Pas przedni / mocowanie chłodnicy (core support)', 'Okolice mocowań chłodnicy i dolna belka pasa przedniego; korozja postępuje od kamieni i wilgoci spod chłodnicy.', 'Średnie', 'Przy wymianie chłodnicy oceń belkę; słaby core support komplikuje każdy serwis przodu.'],
  ['Sztywne przewody hamulcowe', 'Przejedź wzrokiem całą trasę wzdłuż lewej podłużnicy ramy, zwłaszcza zagięcia, obejmy i miejsca pod zbiornikiem; szukaj wżerów, łuszczenia i wilgoci.', 'Krytyczne — nagła utrata hamulców', 'Wżery = wymiana odcinka przewodu, nie konserwacja. Po wymianie odpowietrzanie całego układu.'],
  ['Sztywne przewody paliwowe', 'Ta sama trasa wzdłuż ramy: obejmy, przejścia przy baku i filtrze paliwa; zapach benzyny i wilgotne miejsca to sygnał alarmowy.', 'Krytyczne — wyciek paliwa', 'Nieszczelność usuwa się wymianą przewodu; nie jeździj z wyciekiem „do następnego serwisu”.'],
];

const faqItems = [
  { question: 'Czy gruby baranek na ramie to dobry znak przy zakupie?', answer: 'Nie sam w sobie. Gruba, świeża powłoka potrafi ukryć łuszczącą się korozję i perforacje. Sprawdzaj miejsca, gdzie powłoka pęka i odchodzi płatami, oraz opukuj podłużnice — zdrowa rama brzmi i stawia opór inaczej niż zgniła.' },
  { question: 'Od czego zacząć konserwację podwozia?', answer: 'Od mycia i oczyszczenia do zdrowego metalu oraz oceny ubytków, zwłaszcza przewodów hamulcowych i paliwowych. Powłoka na nieoczyszczonej rdzy zamyka wilgoć i przyspiesza gnicie pod spodem.' },
  { question: 'Czy przewody hamulcowe da się „zabezpieczyć” zamiast wymieniać?', answer: 'Nie. Wżery korozyjne w sztywnym przewodzie to osłabienie ścianki pod ciśnieniem — taki odcinek się wymienia. Konserwacja ma sens na zdrowych przewodach, jako ochrona przed kolejną zimą.' },
];

export default function Page() {
  const jsonLd = { '@context': 'https://schema.org', '@type': 'HowTo', author: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' }, publisher: { '@type': 'Organization', '@id': 'https://www.gmt400.pl/#organization', name: 'Redakcja GMT400.pl', url: 'https://www.gmt400.pl/o-projekcie' },  name: 'Korozja GMT400 — rama, kabina i przewody', description: metadata.description, url: 'https://www.gmt400.pl/poradniki/korozja-ramy-przewodow', step: [{ '@type': 'HowToStep', name: 'Obejrzyj ramę i mocowania', text: 'Tylny odcinek nad mostem, wieszaki resorów, mocowania kabiny, gniazda drążków skrętnych.' }, { '@type': 'HowToStep', name: 'Sprawdź kabinę i nadwozie', text: 'Progi, narożniki kabiny, ranty drzwi, nadkola, core support.' }, { '@type': 'HowToStep', name: 'Prześledź przewody pod podwoziem', text: 'Sztywne przewody hamulcowe i paliwowe wzdłuż lewej podłużnicy ramy.' }, { '@type': 'HowToStep', name: 'Konserwuj dopiero po naprawie', text: 'Czyszczenie do zdrowego metalu, naprawa ubytków, woski i oleje penetrujące w profilach zamkniętych.' }] };
  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-transparent px-4 py-6 pb-28 text-white sm:px-5 sm:py-10">
      <Breadcrumbs items={[{ label: 'Przewodniki', href: '/poradniki' }, { label: 'Korozja ramy i przewodów' }]} />
      <header className="premium-card mt-3 p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-silver-400">Przewodnik warsztatowy · oględziny i konserwacja</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Korozja w GMT400: rama, kabina i przewody</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">Trzydziestoletnie GMT400 w polskim klimacie rzadko kończy silnik — częściej rama, progi i przewody pod podwoziem. Ten przewodnik pokazuje, gdzie dokładnie zaglądać na kanale przed zakupem i przed konserwacją, co jest krytyczne dla bezpieczeństwa, a co da się uratować woskiem i olejem penetrującym.</p>
        <div className="mt-3"><EntryBadges label="Zakres przewodnika korozji ramy i przewodów" badges={[{ label: 'Rama · kabina', tone: 'accent' }, { label: 'Przed zakupem' }, { label: 'Konserwacja' }, { label: 'Praktyka (poza GM)' }]} /></div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[['/checklista', 'Checklista przed zakupem (PDF)'], ['/poradniki/korozja-progow', 'Przewodnik: korozja progów'], ['/poradniki/zakup-w-polsce', 'Przewodnik: zakup w Polsce'], ['/poradnik-kupujacego', 'Poradnik kupującego'], ['/poradniki/hamulce-abs', 'Przewodnik: hamulce i ABS'], ['/poradniki/zbiornik-pompa-paliwa', 'Przewodnik: zbiornik i pompa paliwa']].map(([href, label]) => (<li key={href}><Link href={href} className="inline-flex min-h-11 items-center rounded-md border border-white/15 bg-white/5 px-3 py-1.5 font-semibold text-neutral-200 transition hover:border-amber-400/60 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">{label}</Link></li>))}
        </ul>
      </header>

      <WorkshopNotice className="mt-6">
        <p className="m-0">Fabryczne manuale GM nie opisują korozji trzydziestoletnich aut eksploatowanych w Polsce. Poniższa mapa miejsc i kolejność oględzin to doświadczenie eksploatacyjne właścicieli i warsztatów, a nie procedura producenta. Oceny ryzyka są jakościowe — o naprawie decyduje stan konkretnego egzemplarza po oczyszczeniu.</p>
      </WorkshopNotice>

      <section aria-labelledby="korozja-tabela" className="mt-10">
        <h2 id="korozja-tabela" className="text-2xl font-semibold">Mapa miejsc: jak sprawdzić, ryzyko, co przed konserwacją</h2>
        <div className="mt-4 overflow-x-auto rounded-lg border border-white/10 bg-[#0c1b30]">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead><tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wide text-neutral-400"><th scope="col" className="px-4 py-2.5">Obszar</th><th scope="col" className="px-4 py-2.5">Jak sprawdzić na kanale/podnośniku</th><th scope="col" className="px-4 py-2.5">Poziom ryzyka</th><th scope="col" className="px-4 py-2.5">Co robić przed konserwacją</th></tr></thead>
            <tbody>{ROWS.map(([area, how, risk, action]) => (<tr key={area} className="border-b border-white/5 align-top last:border-0"><th scope="row" className="px-4 py-3 font-medium text-neutral-100">{area}</th><td className="px-4 py-3 text-neutral-300">{how}</td><td className="px-4 py-3 font-semibold text-amber-200">{risk}</td><td className="px-4 py-3 text-neutral-300">{action}</td></tr>))}</tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="korozja-rama" className="mt-10">
        <h2 id="korozja-rama" className="text-2xl font-semibold">Rama i mocowania — najpierw konstrukcja</h2>
        <div className="mt-4 space-y-4 rounded-lg border border-white/10 bg-[#0c1b30] p-4 text-sm leading-relaxed text-neutral-300 sm:p-5">
          <p>Najdroższe niespodzianki kryją się w tylnym odcinku ramy nad mostem i przy wieszakach resorów: tam zbierają się błoto, sól i wilgoć, a obciążenie zawieszenia pracuje na osłabionym przekroju. W wersjach 4WD dołóż gniazda drążków skrętnych pod kabiną, a w każdej wersji — przednie mocowania kabiny i zderzaka. Powierzchowna rdza na zdrowej blasze to kosmetyka; łuszczenie warstwami, miękkie miejsca pod młotkiem i perforacje to już naprawa spawalnicza, którą trzeba wycenić przed zakupem, a nie po.</p>
          <p>Świeża, gruba powłoka na ramie nie jest dowodem zdrowia. Jeśli sprzedawca „zabezpieczył podwozie” tuż przed sprzedażą, sprawdzaj krawędzie powłoki, okolice śrub i miejsca, gdzie powłoka pęka — tam widać, co jest pod spodem.</p>
        </div>
      </section>

      <section aria-labelledby="korozja-kabina" className="mt-10">
        <h2 id="korozja-kabina" className="text-2xl font-semibold">Kabina i nadwozie — progi, narożniki, core support</h2>
        <div className="mt-4 space-y-4 rounded-lg border border-white/10 bg-[#0c1b30] p-4 text-sm leading-relaxed text-neutral-300 sm:p-5">
          <p>Progi wewnętrzne i zewnętrzne oraz narożniki kabiny (cab corners) gniją od środka profilu: bąbel lakieru na zewnątrz zwykle oznacza, że wewnątrz jest już dziura. Szczegółową procedurę oceny i naprawy progów opisuje <Link href="/poradniki/korozja-progow" className="font-semibold text-amber-300 underline underline-offset-2">przewodnik korozji progów</Link>. Dolne ranty drzwi i tylne nadkola sprawdzaj palcem w rękawicy — ostra, łuszcząca się krawędź mówi więcej niż wygląd z metra.</p>
          <p>Pas przedni i mocowanie chłodnicy (core support) korodują od kamieni, wilgoci i wycieków z chłodnicy. Słaba dolna belka nie unieruchamia auta od razu, ale podnosi koszt każdego serwisu przodu i bywa powodem, dla którego „prosta wymiana chłodnicy” zamienia się w blacharkę.</p>
        </div>
      </section>

      <section aria-labelledby="korozja-przewody" className="mt-10">
        <h2 id="korozja-przewody" className="text-2xl font-semibold">Przewody pod podwoziem — pozycja krytyczna</h2>
        <div className="mt-4 space-y-4 rounded-lg border border-white/10 bg-[#0c1b30] p-4 text-sm leading-relaxed text-neutral-300 sm:p-5">
          <p>Sztywne przewody hamulcowe i paliwowe biegną wzdłuż lewej podłużnicy ramy, w obejmach, w których trzyma się wilgoć i sól. To klasyczna przyczyna nagłej utraty hamulców albo wycieku paliwa w starym GMT400: przewód wygląda „jeszcze dobrze” z daleka, a pod obejma ma wżery przez ściankę. Prześledź całą trasę z latarką, zwłaszcza zagięcia, obejmy i odcinek przy zbiorniku paliwa.</p>
          <p>Zasada jest prosta: wżery w przewodzie hamulcowym oznaczają wymianę odcinka i odpowietrzenie układu, a nieszczelność paliwowa — wymianę przewodu przed dalszą jazdą. Żadna konserwacja nie przywraca grubości ścianki. Zdrowe przewody warto natomiast zabezpieczyć przy okazji prac pod podwoziem, zanim kolejna zima zrobi swoje.</p>
        </div>
      </section>

      <section aria-labelledby="korozja-konserwacja" className="mt-10">
        <h2 id="korozja-konserwacja" className="text-2xl font-semibold">Konserwacja: dlaczego kolejność ma znaczenie</h2>
        <div className="mt-4 space-y-4 rounded-lg border border-white/10 bg-[#0c1b30] p-4 text-sm leading-relaxed text-neutral-300 sm:p-5">
          <p>Gruby „baranek” nałożony na nieoczyszczoną rdzę nie zatrzymuje korozji — zamyka wilgoć i sól przy blasze, a twarda powłoka maskuje postępujące gnicie aż do perforacji. Dlatego kolejność jest odwrotna niż podpowiada reklama: mycie, czyszczenie do zdrowego metalu, naprawa ubytków, dopiero potem powłoka ochronna.</p>
          <p>Profile zamknięte — progi, podłużnice, wnęki drzwi i narożniki kabiny — zabezpieczają woski i oleje penetrujące, które wnikają w zakamarki i wypierają wilgoć, zamiast tworzyć twardą skorupę na powierzchni. Warunkiem jest drożność otworów odpływowych: wosk w profilu z wodą na dnie nie pomoże. Po konserwacji zaplanuj kontrolę po zimie — to przegląd, a nie jednorazowy zabieg „na lata”.</p>
          <p>Na oględziny zabierz <Link href="/checklista" className="font-semibold text-amber-300 underline underline-offset-2">checklistę przed zakupem</Link> i latarkę; na kanale poświęć najwięcej czasu ramie nad mostem, wieszakom resorów i przewodom wzdłuż lewej podłużnicy.</p>
        </div>
      </section>

      <div className="mt-10">
        <AccordionSection title="Częste pytania o korozję GMT400"><FAQ items={faqItems} /></AccordionSection>
        <AccordionSection title="Źródła i granice tego przewodnika"><ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-300"><li>Treść warsztatowa poza fabrycznym manualem GM — mapa miejsc i kolejność oględzin z doświadczeń eksploatacyjnych GMT400 w Polsce.</li><li>Bez liczb fabrycznych: nie podajemy grubości blach, momentów ani numerów paneli — naprawę progów i paneli opisuje przewodnik korozji progów ze źródłami.</li><li>Stan konkretnego auta rozstrzygają oględziny po oczyszczeniu; tabela nie zastępuje oceny blacharza przy perforacjach ramy.</li></ul></AccordionSection>
      </div>
      <JsonLd data={jsonLd} />
    </div>
  );
}
