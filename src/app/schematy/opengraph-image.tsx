import { sectionOgImage, OG_CONTENT_TYPE, OG_SIZE } from '../../lib/og-image';

export const alt = 'GMT400.pl — schematy';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return sectionOgImage('schematy');
}
