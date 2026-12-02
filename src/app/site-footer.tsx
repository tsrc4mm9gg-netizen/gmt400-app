import Link from 'next/link';
import CookieSettingsButton from './analytics/CookieSettingsButton';

const links = [
  { href: '/', label: 'Strona główna' },
  { href: '/modele', label: 'Modele' },
  { href: '/diy', label: 'DIY' },
  { href: '/usterki', label: 'Usterki' },
  { href: '/diagnoza', label: 'Diagnoza' },
  { href: '/vin', label: 'VIN' },
  { href: '/kody-obd', label: 'Kody OBD' },
  { href: '/dla-wlasciciela', label: 'Dla właściciela' },
  { href: '/poradnik-kupujacego', label: 'Poradnik kupującego' },
  { href: '/eksploatacja', label: 'Eksploatacja' },
  { href: '/polecane', label: 'Polecane' },
  { href: '/szukaj', label: 'Szukaj' },
  { href: '/polityka-prywatnosci', label: 'Polityka prywatności' },
];

export default function SiteFooter({ showCookieSettings = false }: { showCookieSettings?: boolean }) {
  return (
    <footer className="mt-auto border-t border-white/10 bg-black text-neutral-300">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <nav aria-label="Nawigacja w stopce">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex min-h-11 min-w-11 items-center rounded text-silver-400 underline-offset-4 transition-colors hover:text-silver-300 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-silver-500"
                >
                  {label}
                </Link>
              </li>
            ))}
            {showCookieSettings ? (
              <li>
                <CookieSettingsButton />
              </li>
            ) : null}
          </ul>
        </nav>
        <p className="mt-5 max-w-3xl text-xs leading-relaxed text-neutral-400">
          Materiały w serwisie mają charakter pomocniczy i nie zastępują dokumentacji serwisowej,
          instrukcji producenta ani diagnozy wykwalifikowanego mechanika.
        </p>
        <p className="mt-3 text-sm text-neutral-400">
          GMT400.pl jest darmowe.{' '}
          <a
            href="https://www.buymeacoffee.com/gmt400"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-silver-300 underline-offset-2 hover:text-silver-200 hover:underline"
          >
            Wesprzyj stronę
          </a>
        </p>
      </div>
    </footer>
  );
}
