import { getSearchExcerpt } from '../lib/search-excerpt';
import { getHighlightSegments } from '../lib/search-highlight';
export default function SearchExcerpt({ item, query }: { item: { Opis?: string; Objawy?: string; Rozwiązanie?: string }; query: string }) {
  const excerpt = getSearchExcerpt(item, query);
  if (!excerpt) return null;
  const segments = excerpt.matched ? getHighlightSegments(excerpt.text, query) : [{ text: excerpt.text, highlighted: false }];
  return (
    <p data-search-excerpt className="mt-2 whitespace-pre-line break-words border-l-2 border-silver-500/60 pl-3 text-sm leading-relaxed text-neutral-300">
      <span className="mr-2 inline-block rounded-full border border-white/10 bg-neutral-900 px-2 py-0.5 align-middle text-xs text-neutral-400">
        {excerpt.field}{excerpt.matched ? ' — fragment dopasowania' : ' — początek treści'}
      </span>
      {segments.map((segment, index) => segment.highlighted
        ? <mark key={index} className="rounded bg-silver-400/25 px-0.5 font-semibold text-silver-100">{segment.text}</mark>
        : <span key={index}>{segment.text}</span>)}
    </p>
  );
}
