import type { Metadata } from 'next';
import Encyclopedia from '../Encyclopedia';
import { getListEntries, type NotionEntry } from '../../lib/notion-entries';
import { knowledgeHref } from '../../lib/knowledge-slugs';
import { Badge } from '../../components/ui/badge';
import { Card, CardContent, CardHeader } from '../../components/ui/card';

import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Baza wiedzy',
  description: 'Wszystkie sekcje encyklopedii GMT400: modele, usterki, kody, DIY, VIN/RPO, części, serwis i więcej.',
  alternates: { canonical: 'https://www.gmt400.pl/baza' },
}, { path: '/baza', type: 'website' });

// Strona statyczna (build): domyślna zakładka „Modele” jest w HTML; gdy Notion nie odpowiada w buildzie, strona pobiera dane w przeglądarce.
export const dynamic = 'force-static';
export const revalidate = false;

/**
 * Pełny indeks wpisów renderowany na serwerze (etap 8): zakładki Encyclopedia
 * pokazują w początkowym HTML tylko modele, więc bez tego modułu większość
 * wpisów /baza/* nie miała linku osiągalnego dla Googlebota bez JS.
 * Grupowanie po typie, zwinięte w <details> — linki są w HTML, wygląd czysty.
 */
function BazaSsrIndex({ entries }: { entries: NotionEntry[] }) {
  const groups = new Map<string, NotionEntry[]>();
  for (const entry of entries) {
    const type = entry.Typ || 'Pozostałe';
    const list = groups.get(type) ?? [];
    list.push(entry);
    groups.set(type, list);
  }
  const sortedGroups = [...groups.entries()]
    .map(([type, list]) => [type, [...list].sort((a, b) => a.Nazwa.localeCompare(b.Nazwa, 'pl'))] as const)
    .sort((a, b) => a[0].localeCompare(b[0], 'pl'));

  return (
    <section aria-label="Pełny indeks bazy wiedzy" data-testid="baza-ssr-index" className="mx-auto max-w-7xl px-4 pb-16">
      <Card>
        <CardHeader className="flex flex-wrap items-center gap-3">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#a9bcd4]">Pełny indeks bazy wiedzy</h2>
          <Badge><span className="tech-num">{entries.length}</span>&nbsp;wpisów</Badge>
        </CardHeader>
        <CardContent className="space-y-2">
          {sortedGroups.map(([type, list]) => (
            <details key={type} className="rounded-md border border-white/10">
              <summary className="flex min-h-11 cursor-pointer items-center gap-3 px-3 py-2 text-sm font-semibold text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffb340]">
                {type}
                <Badge><span className="tech-num">{list.length}</span></Badge>
              </summary>
              <ul className="grid gap-x-6 border-t border-white/10 px-3 py-2 sm:grid-cols-2 lg:grid-cols-3">
                {list.map(entry => (
                  <li key={entry.id}>
                    <a href={knowledgeHref(entry)} className="flex min-h-11 items-center rounded-md px-1 py-1 text-sm leading-snug text-neutral-200 underline decoration-neutral-600 underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffb340]">
                      {entry.Nazwa}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}

export default async function BazaPage() {
  const entries = await getListEntries();
  return (
    <>
      <Encyclopedia initialItems={entries} pageHeading="Baza wiedzy GMT400" pageIntro="Pełny indeks materiałów encyklopedii GMT400: modele, usterki, kody błędów, porady DIY, części i serwis. Każdy wpis ma własny adres i treść widoczną bez JavaScriptu." />
      {entries && entries.length > 0 && <BazaSsrIndex entries={entries} />}
    </>
  );
}
