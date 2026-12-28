import { ImageResponse } from 'next/og';
import { DECISION_GUIDES } from './guide-index';
import { findObdCode } from './obd-codes';

/**
 * Grafiki Open Graph (udostępnianie linków na FB/komunikatorach) generowane
 * kodem przez wbudowane ImageResponse Next.js (Satori, MPL-2.0) — bez
 * osobnej instalacji. Styl strony: granat #081426 + bursztyn #ffb340.
 * Pliki opengraph-image.tsx w segmentach przewodników i kodów OBD
 * wywołują funkcje poniżej; Next sam dopisuje meta og:image.
 */

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

function ogCard({
  eyebrow,
  title,
  description,
  footer,
}: {
  eyebrow: string;
  title: string;
  description: string;
  footer: string;
}) {
  const titleSize = title.length > 52 ? 52 : title.length > 36 ? 62 : 74;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#081426',
          color: '#ffffff',
          padding: '56px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', width: 120, height: 10, backgroundColor: '#ffb340', borderRadius: 5 }} />
        <div
          style={{
            display: 'flex',
            marginTop: 36,
            fontSize: 28,
            letterSpacing: 4,
            color: '#ffb340',
            fontWeight: 700,
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 24,
            fontSize: titleSize,
            lineHeight: 1.12,
            fontWeight: 800,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 28,
            fontSize: 30,
            lineHeight: 1.35,
            color: '#c8d4e6',
          }}
        >
          {description.length > 150 ? `${description.slice(0, 147)}…` : description}
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 'auto',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 28,
            color: '#8fa5c2',
          }}
        >
          <div style={{ display: 'flex', fontWeight: 700, color: '#ffffff' }}>gmt400.pl</div>
          <div style={{ display: 'flex' }}>{footer}</div>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}

export function guideOgImage(slug: string) {
  const guide = DECISION_GUIDES.find((g) => g.slug === slug);
  return ogCard({
    eyebrow: 'GMT400.PL — PRZEWODNIK',
    title: guide?.title ?? 'Przewodniki GMT400',
    description: guide?.description ?? 'Drzewka decyzyjne GMT400: od objawu do rozwiązania.',
    footer: guide?.scope ?? '1988–2000',
  });
}

export function guideOgAlt(slug: string): string {
  const guide = DECISION_GUIDES.find((g) => g.slug === slug);
  return guide ? `Przewodnik GMT400: ${guide.title}` : 'Przewodniki GMT400';
}

export function codeOgImage(code: string) {
  const item = findObdCode(code);
  const upper = code.toUpperCase();
  return ogCard({
    eyebrow: 'GMT400.PL — KOD OBD',
    title: item ? `${item.code} — ${item.title}` : upper,
    description: item?.description ?? 'Karta kodu błędu GMT400: objawy, przyczyny i kolejność diagnostyki.',
    footer: '298 kart kodów OBD',
  });
}

export function codeOgAlt(code: string): string {
  const item = findObdCode(code);
  return item ? `Kod ${item.code}: ${item.title} — GMT400` : `Kod ${code.toUpperCase()} — GMT400`;
}

export function siteOgImage() {
  return ogCard({
    eyebrow: 'POLSKA ENCYKLOPEDIA GMT400',
    title: 'Tahoe, Suburban, Silverado 1988–2000',
    description: 'Usterki, kody OBD, dekoder VIN i RPO, momenty dokręcania i przewodniki krok po kroku — po polsku, ze źródłami GM.',
    footer: '1988–2000',
  });
}

export function sectionOgImage(section: 'schematy' | 'modele' | 'diy') {
  const data = {
    schematy: { eyebrow: 'GMT400.PL — SCHEMATY', title: 'Schematy i pinouty GMT400', description: 'ALDL, OBD-II, masy, VCM, bezpieczniki, przekaźniki, zapłon i pasek wielorowkowy.', footer: '21 schematów' },
    modele: { eyebrow: 'GMT400.PL — MODELE', title: 'Modele GMT400 1988–2000', description: 'Tahoe, Suburban, Silverado, Sierra, Yukon i Blazer: roczniki, silniki i typowe usterki.', footer: '1988–2000' },
    diy: { eyebrow: 'GMT400.PL — DIY', title: 'DIY GMT400 krok po kroku', description: 'Wymiany i procedury naprawcze: od świec i paska po pompę paliwa i hamulce.', footer: 'Procedury DIY' },
  }[section];
  return ogCard(data);
}
