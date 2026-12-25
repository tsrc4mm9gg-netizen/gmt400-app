import { AFFILIATE_DISCLOSURE, AFFILIATE_TAG } from '../../lib/parts-canonical';

type Props = {
  title?: string;
  items: { name: string; search: string; asin?: string }[];
};

function amazonLink(item: { search: string; asin?: string }) {
  return item.asin
    ? `https://www.amazon.de/dp/${item.asin}?tag=${AFFILIATE_TAG}`
    : `https://www.amazon.de/s?k=${encodeURIComponent(item.search)}&tag=${AFFILIATE_TAG}`;
}

/**
 * Kontekstowy, nieagresywny blok afiliacyjny: tylko pozycje pasujące do
 * tematu strony/objawu (decyzja wywołującego), jawne oznaczenie afiliacji.
 * Bez pozycji blok się nie renderuje — nie ma generycznego „popularne”.
 */
export default function AffiliateBox({ title = 'Części do tego tematu', items }: Props) {
  if (!items.length) return null;
  return (
    <aside aria-label="Linki afiliacyjne" className="my-4 rounded-xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 to-neutral-950 px-4 py-3">
      {title ? <p className="text-xs font-semibold uppercase tracking-wide text-amber-400">{title}</p> : null}
      <ul className="mt-2 flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item.name}>
            <a
              href={amazonLink(item)}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-600/10 px-3 py-2.5 text-sm font-medium text-amber-300 transition hover:border-amber-400 hover:bg-amber-600/20 hover:text-amber-200"
            >
              {item.name}
              <span className="text-xs opacity-50">↗</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[11px] leading-4 text-neutral-400">{AFFILIATE_DISCLOSURE}</p>
    </aside>
  );
}
