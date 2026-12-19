import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Karty kodów mają adresy małymi literami (/kody-obd/p0300). Adres wpisany
// wielkimi literami (/kody-obd/P0300) przekierowujemy trwale na kanoniczny,
// zamiast pokazywać 404. Dotyczy tylko segmentu kodu pod /kody-obd/.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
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
  matcher: '/kody-obd/:code',
};
