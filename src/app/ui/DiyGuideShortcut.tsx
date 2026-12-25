import Link from 'next/link';
import { DECISION_GUIDES, guideHref } from '../../lib/guide-index';
import { diyShortcutBySlug } from '../../lib/diy-shortcuts';

/**
 * Baner „skrót wykonawczy” na podstronach /diy/<slug> (audyt, punkt 4):
 * strona DIY zakłada znaną przyczynę i pokazuje samą wymianę, więc na górze
 * prowadzi do drzewka decyzyjnego, które przyczynę najpierw potwierdza,
 * oraz do kategorii katalogu części. Treść procedury poniżej bez zmian.
 */
export default function DiyGuideShortcut({ slug }: { slug: string }) {
  const shortcut = diyShortcutBySlug(slug);
  if (!shortcut) return null;
  const guides = shortcut.guides
    .map(guideSlug => DECISION_GUIDES.find(guide => guide.slug === guideSlug))
    .filter(guide => guide !== undefined);

  return (
    <aside
      data-testid="diy-guide-shortcut"
      data-diy-slug={shortcut.slug}
      aria-label="Skrót wykonawczy — najpierw diagnoza w przewodniku"
      className="mt-6 rounded-2xl border border-silver-500/40 bg-silver-950/40 p-4 sm:p-5"
    >
      <p className="text-xs font-bold uppercase tracking-wide text-silver-300">Skrót wykonawczy</p>
      <p className="mt-2 text-sm leading-6 text-neutral-200">
        Ta strona pokazuje samą wymianę — zakłada, że przyczyna jest już znana. {shortcut.why}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {guides.map(guide => (
          <Link
            key={guide.slug}
            href={guideHref(guide)}
            data-testid="diy-guide-link"
            data-guide-slug={guide.slug}
            className="inline-flex min-h-11 items-center rounded-full bg-amber-600 px-4 text-sm font-semibold text-white transition hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            Najpierw drzewko: {guide.title} →
          </Link>
        ))}
        {shortcut.catalogAnchor && (
          <Link
            href={`/katalog-czesci#${shortcut.catalogAnchor}`}
            data-testid="diy-catalog-link"
            className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-4 text-sm font-medium text-silver-200 transition hover:border-silver-400 hover:text-silver-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400"
          >
            Części w katalogu →
          </Link>
        )}
      </div>
    </aside>
  );
}
