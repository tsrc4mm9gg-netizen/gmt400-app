'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStoredVehicleProfile } from '@/lib/vehicle-profile-store';
import { vehicleProfileShort } from '@/lib/vehicle-profile';
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';

const loadOverlay = () => import('./SearchOverlay');
const SearchOverlay = dynamic(loadOverlay, { ssr: false });
const prefetchSearch = () => { void loadOverlay().then(m => m.prefetchSearchIndex()).catch(() => {}); };

// Desktop: max 6 grup (DESIGN.md). VIN/RPO i kalkulatory są w Narzędziach,
// Baza wiedzy i Schematy zostają w menu mobilnym i stopce.
const primaryLinks = [
  { href: '/diagnoza', label: 'Diagnoza' },
  { href: '/poradniki', label: 'Przewodniki' },
  { href: '/diy', label: 'Naprawy' },
  { href: '/modele', label: 'Modele' },
  { href: '/kody-obd', label: 'Kody OBD' },
  { href: '/narzedzia', label: 'Narzędzia' },
];
// Pełna lista zostaje w menu mobilnym i stopce — nic nie znika z nawigacji.
const links = [
  { href: '/', label: 'Strona główna' },
  { href: '/poradniki', label: 'Przewodniki' },
  { href: '/vin', label: 'Sprawdź VIN' },
  { href: '/modele', label: 'Modele' },
  { href: '/katalog-czesci', label: 'Katalog części' },
  { href: '/dla-wlasciciela', label: 'Dla właściciela' },
  { href: '/baza', label: 'Baza wiedzy' },
  { href: '/kody-obd', label: 'Kody OBD' },
  { href: '/schematy', label: 'Schematy' },
  { href: '/moj-samochod', label: 'Mój samochód' },
  { href: '/moje-kolekcje', label: 'Kolekcje' },
  { href: '/narzedzia', label: 'Narzędzia' },
  { href: '/diagnoza', label: 'Diagnoza objawów' },
];

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

function CarBadge({ active }: { active: boolean }) {
  const profile = useStoredVehicleProfile();
  const short = vehicleProfileShort(profile);
  const saved = !!profile && !!short;
  return (
    <Link
      href="/moj-samochod"
      data-testid="header-car-badge"
      data-state={saved ? 'saved' : 'empty'}
      aria-label={saved ? `Mój samochód: ${profile.brand} ${profile.model}${profile.year ? ' ' + profile.year : ''}` : 'Dodaj profil auta (filtr pojazdu)'}
      aria-current={active ? 'page' : undefined}
      className={`inline-flex min-h-12 min-w-12 max-w-[11rem] items-center lg:shrink-0 justify-center lg:max-w-[14rem] gap-2 rounded-md border px-3 text-sm font-bold sm:px-4 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-silver-500 sm:max-w-[18rem] lg:order-2 max-[374px]:px-2 ${saved ? 'border-silver-400 bg-silver-900/60 text-silver-50 hover:border-silver-300 hover:bg-silver-800/70' : 'border-silver-500/50 bg-neutral-900 text-silver-100 hover:border-silver-400 hover:bg-neutral-800'}`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 16v-4l1.6-4.2A2 2 0 0 1 8.5 6.5h7a2 2 0 0 1 1.9 1.3L19 12v4M3.5 16h17M7 16v2M17 16v2" /><circle cx="8" cy="13.5" r=".6" /><circle cx="16" cy="13.5" r=".6" /></svg>
      <span className="min-w-0 truncate max-[479px]:hidden lg:hidden xl:inline">{saved ? short : 'Dodaj auto'}</span>
    </Link>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const proxyRef = useRef<HTMLInputElement>(null);
  const closeMenu = useCallback(() => { setMenuOpen(false); requestAnimationFrame(() => menuToggleRef.current?.focus({ preventScroll: true })); }, []);
  const openMenu = useCallback(() => { setOpen(false); setMenuOpen(true); }, []);
  const toggleMenu = useCallback(() => { if (menuOpen) closeMenu(); else openMenu(); }, [menuOpen, closeMenu, openMenu]);
  const openSearch = useCallback(() => {
    setMenuOpen(false);
    proxyRef.current?.focus({ preventScroll: true });
    prefetchSearch();
    setOpen(true);
  }, []);
  const closeSearch = useCallback(() => { setOpen(false); requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true })); }, []);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) { setLastPath(pathname); setOpen(false); setMenuOpen(false); }
  // Escape zamyka menu mobilne, a otwarty panel blokuje przewijanie strony pod spodem.
  // Zmiana szerokości na desktop zamyka menu, żeby blokada nie została po obróceniu ekranu.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') { event.preventDefault(); closeMenu(); } };
    const onResize = () => { if (window.innerWidth >= 1024) setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize); document.body.style.overflow = previousOverflow; };
  }, [menuOpen, closeMenu]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      event.preventDefault();
      openSearch();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [openSearch]);

  const search = (
    <>
      <button
        ref={triggerRef}
        type="button"
        data-testid="header-search"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Szukaj kodu, objawu, części lub strony"
        onClick={openSearch}
        onPointerDown={prefetchSearch}
        onMouseEnter={prefetchSearch}
        onFocus={prefetchSearch}
        className="flex min-h-11 w-11 min-w-11 items-center justify-center gap-2 rounded-md border border-white/15 bg-neutral-900 px-0 text-left text-sm text-neutral-300 transition hover:border-silver-400 hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-silver-500 xl:w-auto xl:px-3"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-silver-300" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <span className="sr-only">Szukaj kodu, objawu…</span>
        <span aria-hidden="true" className="hidden xl:inline">Szukaj</span>
      </button>
      <input ref={proxyRef} type="text" tabIndex={-1} aria-hidden="true" aria-label="Pomocnicze pole klawiatury wyszukiwarki" data-search-focus-proxy="" className="pointer-events-none fixed left-0 top-0 h-px w-px opacity-0" style={{ fontSize: 16 }} readOnly={false} />
      {open && <SearchOverlay onClose={closeSearch} />}
    </>
  );

  return (
    <header data-testid="site-header" className="contents lg:sticky lg:top-0 lg:z-40 lg:block lg:border-b lg:border-white/10 lg:bg-[#081426]/85 lg:backdrop-blur-md">
      <div className="contents lg:mx-auto lg:flex lg:max-w-7xl lg:flex-nowrap lg:items-center lg:justify-between lg:gap-x-3 lg:px-4 lg:py-3">
        {menuOpen && (
          <button
            type="button"
            data-testid="mobile-menu-backdrop"
            aria-label="Zamknij menu"
            onClick={closeMenu}
            // Tło nad banerem cookies (z-94) i dolnym paskiem (z-95), pod paskiem nagłówka z panelem (z-101) i wyszukiwarką (z-120).
            className="fixed inset-0 z-[100] block bg-black/60 lg:hidden"
          />
        )}
        <div data-testid="site-header-bar" className={`sticky top-0 ${menuOpen ? 'z-[101]' : 'z-40'} flex items-center justify-between gap-x-2 border-b border-white/10 bg-[#081426]/85 px-4 py-1 text-white backdrop-blur-md max-[479px]:gap-x-1 max-[479px]:px-2 lg:contents`}>
          <button
            ref={menuToggleRef}
            type="button"
            data-testid="header-menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Zamknij menu' : 'Otwórz menu'}
            onClick={toggleMenu}
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md border border-white/25 bg-neutral-900 text-white transition hover:border-silver-400 hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-silver-500 lg:hidden"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
          </button>
          <Link
            href="/"
            className="mr-auto inline-flex min-h-11 shrink-0 items-center rounded text-lg font-bold text-silver-500 lg:mr-0 underline-offset-4 transition-colors hover:text-silver-400 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-silver-500"
          >
            GMT400
          </Link>
          <CarBadge active={isActive(pathname, '/moj-samochod')} />
          <a
            href="https://www.buymeacoffee.com/gmt400"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Wesprzyj GMT400.pl"
            className="hidden min-h-11 items-center justify-center gap-1.5 rounded-md border border-white/15 bg-transparent px-3 text-neutral-300 transition hover:border-white/30 hover:bg-white/5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-silver-500 lg:inline-flex lg:order-4"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" /><line x1="6" y1="1" x2="6" y2="4" /><line x1="10" y1="1" x2="10" y2="4" /><line x1="14" y1="1" x2="14" y2="4" /></svg>
            <span className="hidden text-xs font-medium sm:inline">Wesprzyj</span>
          </a>
          <div className="shrink-0 lg:order-3">{search}</div>
          {menuOpen && (
            <nav id="mobile-menu" aria-label="Menu mobilne" className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-7.5rem)] overflow-y-auto border-b border-white/10 bg-[#081426]/90 px-2 pb-3 pt-1 text-white shadow-2xl backdrop-blur-md lg:hidden">
              <ul className="flex flex-col gap-0.5">
                {links.map(({ href, label }) => {
                  const active = isActive(pathname, href);
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        aria-current={active ? 'page' : undefined}
                        onClick={() => setMenuOpen(false)}
                        className={`flex min-h-12 w-full items-center rounded-lg px-3 text-base transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-silver-500 ${
                          active
                            ? 'bg-silver-600/20 font-semibold text-silver-200 ring-1 ring-silver-500/50'
                            : 'text-neutral-200 hover:bg-white/5 hover:text-silver-300'
                        }`}
                      >
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <a
                href="https://www.buymeacoffee.com/gmt400"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex min-h-12 w-full items-center rounded-md border border-white/15 px-3 text-base text-neutral-300 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-silver-500"
              >
                Wesprzyj stronę (kawa)
              </a>
            </nav>
          )}
        </div>

        <nav aria-label="Nawigacja główna" className="hidden w-full overflow-x-auto border-b border-white/10 bg-[#081426]/90 px-2 text-white lg:block lg:w-auto lg:flex-1 lg:overflow-visible lg:border-0 lg:bg-transparent lg:px-0">
          <ul className="flex items-center gap-x-0 whitespace-nowrap text-[13px] lg:justify-end 2xl:gap-x-1 2xl:text-sm">
            {primaryLinks.map(({ href, label }) => {
              const active = isActive(pathname, href);

              return (
                <li key={href} className={undefined}>
                  <Link
                    href={href}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex min-h-11 items-center rounded-md px-2 underline-offset-4 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-silver-500 2xl:px-3 ${
                      active
                          ? 'bg-silver-600/20 font-semibold text-silver-200 ring-1 ring-silver-500/50'
                          : 'text-neutral-200 hover:bg-white/5 hover:text-silver-300'
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
