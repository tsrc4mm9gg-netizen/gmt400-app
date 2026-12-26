import { codeOgImage, OG_CONTENT_TYPE, OG_SIZE } from '../../../lib/og-image';
import { OBD_CODES } from '../../../lib/obd-codes';

export const alt = 'Karta kodu OBD GMT400';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return OBD_CODES.map(({ code }) => ({ code: code.toLowerCase() }));
}

export default async function Image({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  return codeOgImage(code);
}
