import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Stare linki typu /?tab=diy kierujemy do nowych podstron, żeby strona
// główna została krótka i statyczna (dawniej searchParams w app/page.tsx
// wymuszało dynamiczny render). Proxy zachowuje dawne zachowanie 1:1,
// łącznie z usunięciem parametru tab z adresu docelowego — reguły
// redirects() w next.config.ts doklejałyby oryginalne ?tab= do celu.
const LEGACY_TABS: Record<string, string> = {
  vin: '/vin',
  modele: '/modele',
  diy: '/diy',
  diy_content: '/diy',
  diycontent: '/diy',
  usterki: '/usterki',
  kody: '/kody-obd',
  schematy: '/schematy',
};

function legacyTabRedirect(request: NextRequest) {
  const tab = request.nextUrl.searchParams.get('tab');
  if (!tab) return null;
  const url = request.nextUrl.clone();
  url.search = '';
  const destination = LEGACY_TABS[tab];
  if (destination) {
    url.pathname = destination;
  } else {
    url.pathname = '/baza';
    url.searchParams.set('tab', tab);
  }
  return NextResponse.redirect(url, 307);
}

// Karty kodów mają adresy małymi literami (/kody-obd/p0300). Adres wpisany
// wielkimi literami (/kody-obd/P0300) przekierowujemy trwale na kanoniczny,
// zamiast pokazywać 404. Dotyczy tylko segmentu kodu pod /kody-obd/.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === '/') {
    return legacyTabRedirect(request) ?? NextResponse.next();
  }
  const match = pathname.match(/^\/kody-obd\/([^/]+)$/);
  if (!match) return NextResponse.next();

  const code = match[1];
  const lower = code.toLowerCase();
  if (code === lower) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/kody-obd/${lower}`;
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: ['/', '/kody-obd/:code'],
};
