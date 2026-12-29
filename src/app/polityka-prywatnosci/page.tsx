import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '../ui/Breadcrumbs';
import CookieSettingsButton from '../analytics/CookieSettingsButton';
import { SITE_CONFIG } from '@/lib/site-config';
import { getGaCookieNames, getGaMeasurementId, shouldEnableGaConsent } from '@/lib/ga-consent.mjs';

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Polityka prywatności',
  description:
    'Informacje o przetwarzaniu danych osobowych i plikach cookies Google Analytics 4 oraz Microsoft Clarity w serwisie GMT400.pl (art. 13 RODO i art. 399 PKE).',
  alternates: { canonical: `${SITE_CONFIG.siteUrl}/polityka-prywatnosci` },
}, { path: '/polityka-prywatnosci', type: 'website' });

export default function PolitykaPrywatnosciPage() {
  const gaMeasurementId = getGaMeasurementId();
  const [gaUserCookie, gaStreamCookie] = getGaCookieNames(gaMeasurementId);
  const gaEnabled = shouldEnableGaConsent({
    disableFlag: process.env.NEXT_PUBLIC_DISABLE_ANALYTICS,
    testModeFlag: process.env.NEXT_PUBLIC_GA_TEST_MODE,
    nodeEnv: process.env.NODE_ENV,
    isTestEnv: Boolean(
      process.env.VITEST || process.env.PLAYWRIGHT_TEST || process.env.NODE_TEST_CONTEXT,
    ),
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 pb-28 text-neutral-200">
      <Breadcrumbs items={[{ label: 'Polityka prywatności' }]} />
      <header className="mt-4">
        <h1 className="text-3xl font-bold text-silver-400">Polityka prywatności</h1>
        <p className="mt-2 text-sm text-neutral-300">
          Informacja dotycząca zasad przetwarzania danych i stosowania plików cookies w serwisie{' '}
          {SITE_CONFIG.siteName}, przygotowana zgodnie z art. 13 RODO oraz art. 399 Prawa
          komunikacji elektronicznej (PKE).
        </p>
      </header>

      <div className="mt-8 space-y-6">
        <section className="rounded-xl border border-white/10 bg-neutral-900 p-5">
          <h2 className="m-0 text-lg font-semibold text-white">1. Administrator danych</h2>
          <p className="mt-2 mb-0 text-sm leading-relaxed text-neutral-300">
            Administratorem danych osobowych jest{' '}
            <strong className="text-white">{SITE_CONFIG.dataController.name}</strong> (
            {SITE_CONFIG.dataController.legalForm}). W sprawach związanych z ochroną danych możesz
            skontaktować się mailowo pod adresem{' '}
            <a
              href={`mailto:${SITE_CONFIG.dataController.contactEmail}`}
              className="text-silver-300 underline underline-offset-4 hover:text-white"
            >
              {SITE_CONFIG.dataController.contactEmail}
            </a>{' '}
            lub przez stronę{' '}
            <Link
              href={SITE_CONFIG.dataController.contactPath}
              className="text-silver-300 underline underline-offset-4 hover:text-white"
            >
              Kontakt
            </Link>
            .
          </p>
        </section>

        <section className="rounded-xl border border-white/10 bg-neutral-900 p-5">
          <h2 className="m-0 text-lg font-semibold text-white">
            2. Cele i podstawy prawne przetwarzania
          </h2>
          <p className="mt-2 mb-0 text-sm leading-relaxed text-neutral-300">
            Dane ze statystyki Google Analytics 4 oraz z narzędzia Microsoft Clarity są przetwarzane w
            celu prowadzenia statystyki odwiedzin, analizy sposobu korzystania z serwisu (heatmapy i
            nagrania sesji) oraz ulepszania działania i treści serwisu. Jedna zgoda „Statystyka
            odwiedzin” obejmuje oba narzędzia; nie wyrażasz zgody reklamowej i dane nie są
            wykorzystywane do personalizacji reklam. Podstawą prawną jest Twoja
            dobrowolna zgoda na podstawie art. 6 ust. 1 lit. a RODO (Rozporządzenie Parlamentu
            Europejskiego i Rady (UE) 2016/679) oraz zgoda na przechowywanie informacji lub
            uzyskiwanie do niej dostępu w Twoim urządzeniu końcowym na podstawie art. 399 ustawy
            Prawo komunikacji elektronicznej (PKE).
          </p>
        </section>

        <section className="rounded-xl border border-white/10 bg-neutral-900 p-5">
          <h2 className="m-0 text-lg font-semibold text-white">
            3. Zakres danych i pliki cookies Google Analytics 4
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-300">
            Serwis stosuje Google Analytics 4 w wariancie Basic Consent Mode: do czasu wyrażenia
            przez Ciebie zgody skrypt Google Analytics nie jest ładowany i nie są wysyłane żądania
            do Google. Po wyrażeniu zgody w przeglądarce zapisywane są pliki cookies (według
            dokumentacji Google domyślny czas wygaśnięcia wynosi do 2 lat, o ile ustawienia
            strumienia tego nie skracają):
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-neutral-300">
            <li>
              <code>{gaUserCookie}</code> — służy do rozróżniania użytkowników;
            </li>
            <li>
              <code>{gaStreamCookie}</code> — służy do utrzymania stanu sesji.
            </li>
          </ul>
          <p className="mt-3 text-sm leading-relaxed text-neutral-300">
            Po wyrażeniu zgody zbierane są zdarzenia o odwiedzonych stronach, adres strony, adres
            odsyłacza (referrer), przybliżona lokalizacja oraz typ urządzenia i przeglądarki.
            Włączony jest pomiar rozszerzony (Enhanced Measurement): automatycznie rejestrowane są
            przewinięcia, kliknięcia linków wychodzących, interakcje z formularzami, zaangażowanie
            wideo, pobrania plików oraz wyszukiwanie w witrynie. Frazy wpisywane w wyszukiwarce
            serwisu są mierzone jako parametr <code>search_term</code> i trafiają do Google
            Analytics. Prosimy, aby w wyszukiwarce serwisu nie wpisywać danych osobowych (np.
            adresu e-mail ani prywatnego numeru telefonu).
          </p>
          <p className="mt-2 text-sm leading-relaxed text-neutral-300">
            Aby ograniczyć ryzyko przekazania danych z adresów URL, po stronie kodu serwisu oraz w
            ustawieniach redakcji danych Google Analytics usuwane lub maskowane są wykryte adresy
            e-mail i parametry zapytania z listy 12 kluczy (<code>vin</code>, <code>q</code>,{' '}
            <code>s</code>, <code>search</code>, <code>query</code>, <code>keyword</code>,{' '}
            <code>email</code>, <code>e-mail</code>, <code>imie</code>, <code>name</code>,{' '}
            <code>phone</code>, <code>tel</code>) w polach adresowych (<code>page_location</code>,{' '}
            <code>page_referrer</code>, <code>page_path</code>, <code>link_url</code>,{' '}
            <code>video_url</code>, <code>form_destination</code>). Redakcja ta nie obejmuje innych
            parametrów zdarzeń (w tym <code>search_term</code> oraz <code>page_title</code>) ani
            kluczy spoza powyższej listy, więc sama konfiguracja nie gwarantuje całkowitego braku
            danych osobowych w każdym zdarzeniu.
          </p>
          <p className="mt-2 mb-0 text-sm leading-relaxed text-neutral-300">
            Dla zdarzeń wysyłanych z tego tagu wyłączono sygnały Google (
            <code>allow_google_signals: false</code>) oraz personalizację reklam (
            <code>allow_ad_personalization_signals: false</code>), a kategorie reklamowe w Consent
            Mode pozostają ustawione jako odrzucone (<code>denied</code>). Niezależnie od tego w
            panelu Google Analytics wyłączono Google Signals, User-ID, połączenie z Google Ads oraz
            wszystkie 4 pola udostępniania danych Google.
          </p>
        </section>


        <section className="rounded-xl border border-white/10 bg-neutral-900 p-5">
          <h2 className="m-0 text-lg font-semibold text-white">
            4. Zakres danych i pliki cookies Microsoft Clarity
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-300">
            Po wyrażeniu tej samej zgody co na Google Analytics ładowany jest skrypt Microsoft
            Clarity, który tworzy heatmapy (mapy kliknięć i przewinięć) oraz nagrania sesji, aby
            było widać, w których miejscach serwisu użytkownicy się gubią. Do czasu wyrażenia zgody
            skrypt Clarity nie jest ładowany, nie są wysyłane żądania do Microsoft i nie są
            zapisywane pliki cookies Clarity. Po zgodzie zapisywane są:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-neutral-300">
            <li>
              <code>_clck</code> — przechowuje identyfikator użytkownika Clarity dla tego serwisu
              (ok. 1 rok);
            </li>
            <li>
              <code>_clsk</code> — łączy odsłony stron w jedną sesję nagrania (ok. 1 doba).
            </li>
          </ul>
          <p className="mt-3 text-sm leading-relaxed text-neutral-300">
            Nagrania pokazują ruchy kursora, kliknięcia, przewinięcia i odwiedzone podstrony.
            W projekcie Clarity włączone jest maskowanie w trybie Balanced: treść pól formularzy i
            dane wrażliwe są maskowane w nagraniach. Prosimy mimo to, aby w formularzach i
            wyszukiwarce serwisu nie wpisywać danych osobowych. Zgoda reklamowa pozostaje
            odrzucona (<code>ad_Storage: denied</code>), więc dane z Clarity nie są udostępniane
            systemom reklamowym Microsoft.
          </p>
          <p className="mt-2 mb-0 text-sm leading-relaxed text-neutral-300">
            Wycofanie zgody wysyła do Clarity sygnał odmowy, kończy bieżącą sesję nagrania i usuwa
            pliki cookies <code>_clck</code> oraz <code>_clsk</code>.
          </p>
        </section>

        <section className="rounded-xl border border-white/10 bg-neutral-900 p-5">
          <h2 className="m-0 text-lg font-semibold text-white">
            5. Odbiorcy danych i przekazanie poza EOG
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-300">
            Odbiorcami danych statystycznych są Google jako dostawca usługi Google Analytics 4 oraz
            Microsoft jako dostawca usługi Microsoft Clarity.
            W relacji z administratorem serwisu Google pełni rolę podmiotu przetwarzającego dane na
            zlecenie zgodnie z Zasadami przetwarzania danych w usługach reklamowych Google
            zaakceptowanymi na koncie 5 listopada 2026 r. Wszystkie opcje udostępniania danych w
            panelu Google Analytics (4 pola) oraz Google Signals są wyłączone.
          </p>
          <p className="mt-2 mb-0 text-sm leading-relaxed text-neutral-300">
            Korzystanie z usługi może wiązać się z przekazywaniem danych do odbiorców w Stanach
            Zjednoczonych. Podstawą takiego transferu są przede wszystkim ramy EU-U.S. Data Privacy
            Framework (DPF), a w odniesieniu do określonych transferów jako dodatkowa podstawa mogą
            mieć zastosowanie Standardowe Klauzule Umowne (SCC). Według aktualnej dokumentacji
            Google Analytics dla ruchu z UE, EOG, Szwajcarii i Wielkiej Brytanii indywidualne adresy
            IP są odrzucane i nie są trwale zapisywane.
          </p>
        </section>

        <section className="rounded-xl border border-white/10 bg-neutral-900 p-5">
          <h2 className="m-0 text-lg font-semibold text-white">6. Okres przechowywania danych</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-300">
            Pliki cookies Google Analytics (<code>{gaUserCookie}</code> oraz{' '}
            <code>{gaStreamCookie}</code>) mają według dokumentacji Google domyślny czas
            wygaśnięcia do 2 lat, o ile nie zostaną usunięte wcześniej ani nie wycofasz zgody.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-neutral-300">
            W panelu Google Analytics ustawiono rozdzielną retencję danych szczegółowych: dane na
            poziomie zdarzeń są przechowywane przez 2 miesiące, natomiast dane powiązane z
            identyfikatorami użytkownika (m.in. plikami cookie) przez 14 miesięcy, przy czym ten
            14-miesięczny okres odnawia się przy każdej nowej aktywności użytkownika. Ustawienia te
            dotyczą szczegółowych danych używanych w eksploracjach i lejkach; standardowe raporty
            zbiorcze nie są tym okresem ograniczone.
          </p>
          <p className="mt-2 mb-0 text-sm leading-relaxed text-neutral-300">
            Pliki cookies Microsoft Clarity (<code>_clck</code> ok. 1 rok, <code>_clsk</code> ok. 1
            doba) wygasają po tych okresach, o ile nie zostaną usunięte wcześniej ani nie wycofasz
            zgody.
          </p>
          <p className="mt-2 mb-0 text-sm leading-relaxed text-neutral-300">
            Zapis wyboru zgody w pamięci przeglądarki (<code>gmt400-consent-v2</code> w{' '}
            <code>localStorage</code>) jest przechowywany przez 12 miesięcy, po czym baner wyświetla
            się ponownie.
          </p>
        </section>

        <section className="rounded-xl border border-white/10 bg-neutral-900 p-5">
          <h2 className="m-0 text-lg font-semibold text-white">
            7. Twoje prawa i dobrowolność zgody
          </h2>
          <p className="mt-2 mb-0 text-sm leading-relaxed text-neutral-300">
            Udzielenie zgody na Google Analytics i Microsoft Clarity jest całkowicie dobrowolne — brak zgody lub jej
            cofnięcie nie ogranicza dostępu do treści serwisu ani lokalnych narzędzi (takich jak
            zapisany profil samochodu). Na zasadach określonych w RODO przysługuje Ci prawo dostępu
            do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, wniesienia
            sprzeciwu, przenoszenia danych, prawo do cofnięcia zgody w dowolnym momencie (bez wpływu
            na zgodność z prawem przetwarzania przed jej cofnięciem) oraz prawo wniesienia skargi do
            Prezesa Urzędu Ochrony Danych Osobowych (Prezesa UODO).
          </p>
        </section>

        <section className="rounded-xl border border-white/10 bg-neutral-900 p-5">
          <h2 className="m-0 text-lg font-semibold text-white">
            8. Jak zarządzać zgodą i jak ją cofnąć
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-300">
            Swoją decyzję możesz zmienić lub cofnąć w dowolnym momencie za pomocą przycisku poniżej
            albo odnośnika „Ustawienia cookies” w stopce serwisu. Wycofanie zgody zapisuje
            odrzucenie w przeglądarce, blokuje dalszy pomiar, usuwa pliki cookies{' '}
            <code>{gaUserCookie}</code>, <code>{gaStreamCookie}</code>, <code>_clck</code> oraz{' '}
            <code>_clsk</code>, kończy sesję nagrania Clarity i przeładowuje stronę.
            Możesz też zarządzać plikami cookies bezpośrednio w ustawieniach swojej przeglądarki.
          </p>
          <div className="mt-3">
            <CookieSettingsButton
              available={gaEnabled}
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/25 bg-neutral-800 px-4 py-2 text-sm font-semibold text-silver-200 transition hover:border-white/45 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-silver-400"
            />
          </div>
        </section>

        <section className="rounded-xl border border-white/10 bg-neutral-900 p-5">
          <h2 className="m-0 text-lg font-semibold text-white">9. Vercel Web Analytics</h2>
          <p className="mt-2 mb-0 text-sm leading-relaxed text-neutral-300">
            Serwis korzysta dodatkowo z Vercel Web Analytics — statystyki odwiedzin bez plików
            cookies, która rejestruje podstawowe dane o odsłonach przy użyciu dziennego skrótu (hash)
            resetowanego po 24 godzinach, bez śledzenia użytkowników między dniami ani między różnymi
            witrynami.
          </p>
        </section>

        <section className="rounded-xl border border-white/10 bg-neutral-900 p-5">
          <h2 className="m-0 text-lg font-semibold text-white">10. Data ostatniej aktualizacji</h2>
          <p className="mt-2 mb-0 text-sm text-neutral-300">
            Ostatnia aktualizacja: <strong className="text-white">{SITE_CONFIG.privacyPolicyUpdatedAt}</strong>
          </p>
        </section>
      </div>
    </div>
  );
}
