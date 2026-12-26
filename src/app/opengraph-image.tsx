import { siteOgImage, OG_CONTENT_TYPE, OG_SIZE } from '../lib/og-image';

export const alt = 'GMT400.pl — polska encyklopedia Tahoe, Suburban i Silverado 1988–2000';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return siteOgImage();
}
