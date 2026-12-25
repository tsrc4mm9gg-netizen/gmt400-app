// Generuje src/lib/code-guide-links.ts: odwrotną mapę kod DTC -> kroki
// przewodników (?krok=<id węzła>), na podstawie pól `codes` węzłów drzewek
// w src/lib/*-guide.ts. Uruchom po dodaniu/zmianie węzłów z kodami:
//   node scripts/generate-code-guide-links.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// plik przewodnika -> [slug strony, etykieta]
const GUIDES = {
  'chlodzenie-guide.ts': ['chlodzenie', 'Przewodnik: chłodzenie'],
  'drac-guide.ts': ['drac-vssb', 'Przewodnik: DRAC/VSSB'],
  'drzwi-guide.ts': ['drzwi', 'Przewodnik: drzwi'],
  'egr-guide.ts': ['egr', 'Przewodnik: EGR'],
  'felgi-guide.ts': ['felgi-opony', 'Przewodnik: felgi i opony'],
  'gdzie-kupic-guide.ts': ['gdzie-kupic', 'Przewodnik: gdzie kupić'],
  'hamulce-guide.ts': ['hamulce-abs', 'Przewodnik: hamulce i ABS'],
  'hvac-guide.ts': ['hvac', 'Przewodnik: HVAC'],
  'kierownica-guide.ts': ['kierownica-zawieszenie', 'Przewodnik: kierownica i zawieszenie'],
  'mpfi-guide.ts': ['konwersja-mpfi', 'Przewodnik: konwersja MPFI'],
  'korozja-guide.ts': ['korozja-progow', 'Przewodnik: korozja progów'],
  'ls-swap-guide.ts': ['ls-swap', 'Przewodnik: LS swap'],
  'naped-guide.ts': ['naped-4x4', 'Przewodnik: napęd 4x4'],
  'paliwo-guide.ts': ['paliwo-csfi', 'Przewodnik: paliwo CSFI'],
  'pcm-0411-guide.ts': ['pcm-0411', 'Przewodnik: PCM 0411'],
  'przewody-oleju-guide.ts': ['przewody-chlodnicy-oleju', 'Przewodnik: przewody chłodnicy oleju'],
  'rozruch-guide.ts': ['rozruch-ladowanie', 'Przewodnik: rozruch i ładowanie'],
  'skrzynia-guide.ts': ['skrzynia-4l60e', 'Przewodnik: skrzynia 4L60-E'],
  'swiatla-4hi-guide.ts': ['swiatla-4hi', 'Przewodnik: światła 4-Hi'],
  'tips-tricks-guide.ts': ['tips-tricks', 'Przewodnik: tips & tricks'],
  'tuning-guide.ts': ['tuning', 'Przewodnik: tuning'],
  'tylny-most-guide.ts': ['tylny-most', 'Przewodnik: tylny most i G80'],
  'uszczelki-guide.ts': ['uszczelki-kolektora', 'Przewodnik: uszczelki kolektora'],
  'wnetrze-guide.ts': ['wnetrze', 'Przewodnik: wnętrze'],
  'wycieraczki-guide.ts': ['wycieraczki', 'Przewodnik: wycieraczki'],
  'zamiennosc-guide.ts': ['zamiennosc', 'Przewodnik: zamienność części'],
  'zaplon-guide.ts': ['zaplon', 'Przewodnik: zapłon'],
};

// Z karty kodu najlepiej wejść w węzeł objawu/pytania, nie w gotowe rozwiązanie.
const KIND_PRIORITY = { question: 0, info: 1, check: 2, solution: 3, start: 4 };
const byCode = new Map();

for (const [file, [slug, label]] of Object.entries(GUIDES)) {
  const text = readFileSync(join(root, 'src/lib', file), 'utf8');
  // Węzły: id + kind + title, a potem opcjonalne codes w obrębie tego węzła.
  const nodeRe = /id: '([^']+)',\s*kind: '(\w+)',\s*(?:level: '[^']+',\s*)?title: '((?:[^'\\]|\\.)*)'/g;
  const nodes = [...text.matchAll(nodeRe)];
  nodes.forEach((match, i) => {
    const [, id, kind, rawTitle] = match;
    const slice = text.slice(match.index, nodes[i + 1]?.index ?? text.length);
    const codesMatch = slice.match(/codes: \[([^\]]*)\]/);
    if (!codesMatch) return;
    const codes = [...codesMatch[1].matchAll(/'([PBCU][0-9A-F]{4})'/g)].map(m => m[1]);
    const title = rawTitle.replace(/\\'/g, "'");
    for (const code of codes) {
      if (!byCode.has(code)) byCode.set(code, []);
      const list = byCode.get(code);
      const priority = KIND_PRIORITY[kind] ?? 5;
      const existing = list.findIndex(link => link.href.startsWith(`/poradniki/${slug}?`));
      const link = {
        href: `/poradniki/${slug}?krok=${encodeURIComponent(id)}`,
        label: `${label} — krok: ${title}`,
        priority,
        count: 1,
      };
      // Jeden link na przewodnik: najlepszy węzeł wejścia (pytanie/objaw > sprawdzenie > …).
      // count = w ilu węzłach przewodnika kod występuje (trafność przewodnika).
      if (existing === -1) list.push(link);
      else {
        link.count = list[existing].count + 1;
        if (priority < list[existing].priority) list[existing] = link;
        else list[existing].count = link.count;
      }
    }
  });
}

const entries = [...byCode.entries()]
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([code, links]) => {
    const top = links.sort((a, b) => (b.count - b.priority * 2) - (a.count - a.priority * 2)).slice(0, 3);
    const items = top.map(l => `    { href: '${l.href}', label: ${JSON.stringify(l.label)} },`).join('\n');
    return `  ${code}: [\n${items}\n  ],`;
  })
  .join('\n');

const out = `// Wygenerowano: node scripts/generate-code-guide-links.mjs
// Odwrotna mapa kod DTC -> kroki przewodników (deep-link ?krok=<id węzła>),
// z pól \`codes\` węzłów drzewek w src/lib/*-guide.ts. Nie edytuj ręcznie —
// po zmianie węzłów uruchom generator. Maks. 3 linki na kod, najpierw
// węzły objawów i pytań z przewodników, w których kod występuje najczęściej.

export interface CodeGuideLink {
  href: string;
  label: string;
}

export const CODE_GUIDE_LINKS: Record<string, CodeGuideLink[]> = {
${entries}
};

export function guideLinksForCode(code: string): CodeGuideLink[] {
  return CODE_GUIDE_LINKS[code.toUpperCase()] ?? [];
}
`;

writeFileSync(join(root, 'src/lib/code-guide-links.ts'), out);
console.log(`kody z linkami: ${byCode.size}`);
