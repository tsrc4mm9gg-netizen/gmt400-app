import { resolveVinRedirectUrl } from '@/lib/vin-redirect.mjs';

const SECURITY_HEADERS = {
  'Referrer-Policy': 'no-referrer',
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex',
};

export async function GET(
  request: Request,
  { params }: { params: Promise<{ target: string }> },
) {
  const { target } = await params;
  const reqUrl = new URL(request.url);
  // Pobieramy wyłącznie parametr "vin". Ewentualne parametry typu host/url/next/redirect są ignorowane.
  const destination = resolveVinRedirectUrl(target, reqUrl.searchParams.get('vin'));

  if (!destination) {
    return new Response('Nieprawidłowy parametr przekierowania VIN.', {
      status: 400,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        ...SECURITY_HEADERS,
      },
    });
  }

  return new Response(null, {
    status: 302,
    headers: {
      Location: destination,
      ...SECURITY_HEADERS,
    },
  });
}
