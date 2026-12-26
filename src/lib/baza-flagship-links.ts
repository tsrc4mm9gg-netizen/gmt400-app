import { DECISION_GUIDES } from './guide-index';
import { findObdCode } from './obd-codes';

// Deterministyczne linkowanie wewnętrzne z wpisów /baza/[id] do flagowych
// tras statycznych (etap 7B). Tylko pewne dopasowania po kodzie OBD albo
// dokładnej frazie tematu w slugu/tytule — zero losowych linków.

export type FlagshipLink = { href: string; label: string; badge: string };

const normalize = (value: string): string =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ł/g, 'l')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

// Dokładne frazy tematu -> procedura DIY (trasy statyczne /diy/*).
const DIY_PHRASES: [string, string, string][] = [
  ['wymiana-oleju-silnikowego', '/diy/wymiana-oleju-silnikowego', 'Wymiana oleju silnikowego'],
  ['odpowietrzanie-hamulcow', '/diy/odpowietrzanie-hamulcow', 'Odpowietrzanie hamulców'],
  ['wymiana-filtrow-powietrza', '/diy/wymiana-filtra-powietrza', 'Wymiana filtra powietrza'],
  ['wymiana-filtra-powietrza', '/diy/wymiana-filtra-powietrza', 'Wymiana filtra powietrza'],
  ['klocki-tarcze-i-zaciski-hamulcowe-wymiana', '/diy/wymiana-klockow-hamulcowych', 'Wymiana klocków hamulcowych'],
  ['amortyzatory-wymiana', '/diy/wymiana-amortyzatorow', 'Wymiana amortyzatorów'],
  ['alternator-generator', '/diy/wymiana-alternatora', 'Wymiana alternatora'],
  ['zawor-egr-liniowy', '/diy/wymiana-zaworu-egr', 'Wymiana zaworu EGR'],
  ['koncowki-drazkow-kierowniczych-wymiana', '/diy/wymiana-koncowek-drazkow', 'Wymiana końcówek drążków'],
  ['swiece-zaplonowe', '/diy/wymiana-swiec-zaplonowych', 'Wymiana świec zapłonowych'],
  ['termostat-i-pompa-wody', '/diy/wymiana-termostatu', 'Wymiana termostatu'],
  ['wymiana-uszczelek-kolektora', '/diy/wymiana-uszczelki-kolektora', 'Wymiana uszczelki kolektora'],
];

// Dokładne frazy tematu -> pełny przewodnik decyzyjny /poradniki/*.
const GUIDE_PHRASES: [string, string][] = [
  ['p1345', 'p1345-cmp-retard'],
  ['uszczelki-kolektora', 'uszczelki-kolektora'],
  ['uszczelka-kolektora', 'uszczelki-kolektora'],
  ['zaplon-kopulka', 'zaplon'],
  ['cisnienie-paliwa', 'paliwo-csfi'],
  ['zawor-egr', 'egr'],
  ['przegrzewanie', 'chlodzenie'],
  ['naped-4x4-nie-wlacza', 'naped-4x4'],
  ['np241', 'naped-4x4-np241-np243'],
  ['np243', 'naped-4x4-np241-np243'],
  ['tylny-most', 'tylny-most'],
  ['przednie-drzwi', 'drzwi'],
  ['opadajace-drzwi', 'drzwi'],
  ['zamek-drzwi', 'drzwi'],
  ['diesel-6-5', 'diesel-65'],
  ['6-5-turbo-diesel', 'diesel-65'],
  ['6-5-td-diesel', 'diesel-65'],
  ['rozrusznik-klika', 'rozruch-ladowanie'],
  ['ladowanie-alternator', 'rozruch-ladowanie'],
  ['skrzynia-4l60', 'skrzynia-4l60e'],
  ['4l60e-wskazowki', 'skrzynia-4l60e'],
  ['abs-kontrolka', 'hamulce-abs'],
  ['miekki-pedal', 'hamulce-abs'],
];

export function flagshipLinksForEntry(slug: string, title: string): FlagshipLink[] {
  const haystack = `-${normalize(`${slug} ${title}`)}-`;
  const links: FlagshipLink[] = [];
  const add = (link: FlagshipLink) => {
    if (!links.some(existing => existing.href === link.href) && links.length < 3) links.push(link);
  };

  // 1. Kody OBD obecne w bazie kart (maks. 2, żeby zostawić miejsce na resztę).
  const codes = [...new Set([...haystack.matchAll(/-([pobu][0-3][0-9]{3})-/g)].map(match => match[1]))]
    .filter(code => findObdCode(code))
    .slice(0, 2);
  for (const code of codes) {
    add({ href: `/kody-obd/${code}`, label: `Karta kodu OBD ${code.toUpperCase()}`, badge: code.toUpperCase() });
  }

  // 2. Pełne opracowanie: przewodnik albo procedura DIY (pewna fraza tematu).
  const guide = GUIDE_PHRASES.find(([phrase]) => haystack.includes(phrase));
  if (guide) {
    const found = DECISION_GUIDES.find(entry => entry.slug === guide[1]);
    if (found) add({ href: `/poradniki/${found.slug}`, label: found.title, badge: 'PRZEWODNIK' });
  }
  const diy = DIY_PHRASES.find(([phrase]) => haystack.includes(phrase));
  if (diy) add({ href: diy[1], label: diy[2], badge: 'DIY' });

  // 3. Narzędzia techniczne: momenty dokręcania i pojemności płynów.
  if (/moment(y|ow)?-/.test(haystack) && /(dokrec|momenty|momentow|n-m)/.test(haystack)) {
    add({ href: '/momenty-dokrecania', label: 'Momenty dokręcania', badge: 'NARZĘDZIE' });
  }
  if (haystack.includes('pojemnos')) {
    add({ href: '/pojemnosci', label: 'Pojemności płynów', badge: 'NARZĘDZIE' });
  }

  return links.slice(0, 3);
}
