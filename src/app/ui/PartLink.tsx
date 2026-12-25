import { AFFILIATE_TAG, affiliateHref, resolveCanonicalByNumber } from '../../lib/parts-canonical';

type Props = {
  partNumber: string;
  className?: string;
};

/**
 * Klikalny numer części. Jeśli numer jest w rejestrze kanonicznym
 * (parts-canonical.ts), link i etykieta pochodzą z rejestru — np. GF626
 * pokazuje się jako zakupowe GF652. Inaczej wyszukiwanie Amazon po numerze.
 * Link afiliacyjny (tag gmt400pl-20), oznaczony rel="sponsored".
 */
export default function PartLink({ partNumber, className = '' }: Props) {
  const canonical = resolveCanonicalByNumber(partNumber);
  const label = canonical ? canonical.number.replace(/^ACDelco\s+/, '') : partNumber;
  const href = canonical
    ? affiliateHref(canonical)
    : `https://www.amazon.de/s?k=${encodeURIComponent(partNumber)}&tag=${AFFILIATE_TAG}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored"
      title={canonical ? `${canonical.name} — ${canonical.fitment}. Link afiliacyjny Amazon.` : 'Link afiliacyjny Amazon — wyszukiwanie po numerze części.'}
      className={`inline-flex items-center gap-1 rounded bg-amber-600/20 px-2 py-0.5 font-semibold text-amber-400 underline decoration-amber-400 underline-offset-2 transition hover:bg-amber-600/40 hover:text-amber-300 ${className}`}
    >
      {label}
      <span className="text-xs opacity-60">↗</span>
    </a>
  );
}
