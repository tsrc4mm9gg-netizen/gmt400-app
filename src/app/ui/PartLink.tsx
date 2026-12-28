import { amazonLinkLabel, amazonRel, amazonSearchHref } from '../../lib/affiliate';
import { affiliateHref, resolveCanonicalByNumber } from '../../lib/parts-canonical';

type Props = {
  partNumber: string;
  className?: string;
};

/**
 * Klikalny numer części. Jeśli numer jest w rejestrze kanonicznym
 * (parts-canonical.ts), link i etykieta pochodzą z rejestru — np. GF626
 * pokazuje się jako zakupowe GF652. Inaczej wyszukiwanie Amazon po numerze.
 * Link Amazon.de przez centralny helper (src/lib/affiliate.ts): tag tylko
 * po ustawieniu go dla rynku DE, rel="sponsored" tylko przy faktycznym tagu.
 * Chip pokazuje numer części + uczciwą etykietę (produkt ASIN / wyszukiwanie).
 */
export default function PartLink({ partNumber, className = '' }: Props) {
  const canonical = resolveCanonicalByNumber(partNumber);
  const label = canonical ? canonical.number.replace(/^ACDelco\s+/, '') : partNumber;
  const href = canonical
    ? affiliateHref(canonical)
    : amazonSearchHref(partNumber);

  return (
    <a
      href={href}
      target="_blank"
      rel={amazonRel('de')}
      title={canonical ? `${canonical.name} — ${canonical.fitment}. ${amazonLinkLabel(canonical)}.` : 'Szukaj na Amazon.de — wyszukiwanie po numerze części.'}
      className={`inline-flex items-center gap-1 rounded bg-amber-600/20 px-2 py-0.5 font-semibold text-amber-400 underline decoration-amber-400 underline-offset-2 transition hover:bg-amber-600/40 hover:text-amber-300 ${className}`}
    >
      {label}
      <span className="text-[11px] font-normal opacity-70">{amazonLinkLabel(canonical ?? { search: partNumber })}</span>
      <span className="text-xs opacity-60">↗</span>
    </a>
  );
}
