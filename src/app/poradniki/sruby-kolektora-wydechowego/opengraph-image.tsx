import { guideOgAlt, guideOgImage, OG_CONTENT_TYPE, OG_SIZE } from '../../../lib/og-image';

export const alt = guideOgAlt('sruby-kolektora-wydechowego');
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return guideOgImage('sruby-kolektora-wydechowego');
}
