// Odbiornik raportów CSP Report-Only (nagłówki bezpieczeństwa, etap 21).
// Bez tego endpointu i dyrektyw report-to/report-uri WebKit loguje błąd
// konsoli na każdej stronie. Treści raportów celowo nie zapisujemy ani nie
// logujemy — zwracamy tylko 204, żeby przeglądarka miała dokąd raportować.
export async function POST(request: Request) {
  await request.text().catch(() => '');
  return new Response(null, { status: 204 });
}
