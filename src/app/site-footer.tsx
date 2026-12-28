import Link from 'next/link';
import CookieSettingsButton from './analytics/CookieSettingsButton';
import { getNewsletterSignupAction } from '../lib/monetyzacja';

/** Linki stopki pogrupowane tematycznie; kolejność, treść i href bez zmian względem płaskiej listy. */
const linkGroups = [
  {
    id: 'stopka-odkrywaj',
    heading: 'Odkrywaj',
    links: [
      { href: '/', label: 'Strona główna' },
      { href: '/modele', label: 'Modele' },
      { href: '/historia', label: 'Historia GMT400' },
      { href: '/silniki', label: 'Silniki i skrzynie' },
      { href: '/diy', label: 'DIY' },
      { href: '/usterki', label: 'Usterki' },
      { href: '/diagnoza', label: 'Diagnoza' },
      { href: '/poradniki', label: 'Przewodniki' },
    ],
  },
  {
    id: 'stopka-narzedzia-i-wiedza',
    heading: 'Narzędzia i wiedza',
    links: [
      { href: '/vin', label: 'VIN' },
      { href: '/kody-obd', label: 'Kody OBD' },
      { href: '/dla-wlasciciela', label: 'Dla właściciela' },
      { href: '/poradnik-kupujacego', label: 'Poradnik kupującego' },
      { href: '/katalog-czesci', label: 'Katalog części' },
      { href: '/szukaj', label: 'Szukaj' },
    ],
  },
  {
    id: 'stopka-informacje',
    heading: 'Informacje',
    links: [
      { href: '/o-projekcie', label: 'O projekcie i wsparcie' },
      { href: '/checklista', label: 'Checklista PDF' },
      { href: '/newsletter', label: 'Newsletter' },
      { href: '/polityka-prywatnosci', label: 'Polityka prywatności' },
    ],
  },
];

const linkClassName =
  'inline-flex min-h-11 min-w-11 items-center rounded px-1 text-silver-400 underline-offset-4 transition-colors motion-reduce:transition-none hover:text-silver-300 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400';

export default function SiteFooter({ showCookieSettings = false }: { showCookieSettings?: boolean }) {
  const newsletterActive = getNewsletterSignupAction(process.env.NEXT_PUBLIC_BUTTONDOWN_USERNAME) !== null;
  const groups = linkGroups.map(group => ({
    ...group,
    links: group.links.filter(link => newsletterActive || link.href !== '/newsletter'),
  }));
  return (
    <footer className="site-footer mt-auto border-t border-white/10 bg-[#060f1e] text-neutral-300">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <nav aria-label="Nawigacja w stopce">
          <div className="grid gap-x-8 gap-y-6 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {groups.map(group => (
              <section key={group.id} aria-labelledby={group.id}>
                <h2 id={group.id} className="footer-group-heading">
                  {group.heading}
                </h2>
                <ul className="flex flex-col items-start">
                  {group.links.map(({ href, label }) => (
                    <li key={href}>
                      <Link href={href} className={linkClassName}>
                        {label}
                      </Link>
                    </li>
                  ))}
                  {group.id === 'stopka-informacje' && showCookieSettings ? (
                    <li>
                      <CookieSettingsButton />
                    </li>
                  ) : null}
                </ul>
              </section>
            ))}
          </div>
        </nav>
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-neutral-400">
          Materiały w serwisie mają charakter pomocniczy i nie zastępują dokumentacji serwisowej,
          instrukcji producenta ani diagnozy wykwalifikowanego mechanika.
        </p>
        <p className="mt-3 text-sm text-neutral-400">
          GMT400.pl jest darmowe.{' '}
          <a
            href="https://www.buymeacoffee.com/gmt400"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 min-w-11 items-center rounded px-1 align-middle font-medium text-silver-300 underline-offset-2 transition-colors motion-reduce:transition-none hover:text-silver-200 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
          >
            Wesprzyj stronę
          </a>
        </p>
      </div>
    </footer>
  );
}
