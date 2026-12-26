import { guideOgAlt, guideOgImage, OG_CONTENT_TYPE, OG_SIZE } from '../../../lib/og-image';

export const alt = guideOgAlt('skrzynia-4l60e');
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return guideOgImage('skrzynia-4l60e');
}
