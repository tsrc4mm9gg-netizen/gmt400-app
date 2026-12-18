/**
 * Model drzewka decyzyjnego przewodnika (wzorzec dla kolejnych przewodników).
 *
 * Zasada Pawła: start od objawu, wybór kafelka, kroki do rozwiązania.
 * Opis podzielony na tematy, nigdy jeden długi tekst. Każdy węzeł niesie
 * własne linki: wewnętrzne (karty kodów, silników, usterek, DIY, danych)
 * i afiliacyjne przy częściach, produktach i narzędziach.
 */

export type GuidePart = {
  id: string;
  name: string;
  /** Numer części klikalny w przewodniku. */
  number: string;
  gmNumber?: string;
  fitment: string;
  note?: string;
  /** ASIN zweryfikowany dla tego konkretnego produktu (bez ceny — ceny nie pokazujemy). */
  asin?: string;
  /** Fraza wyszukiwania Amazon, gdy konkretny produkt nie jest zweryfikowany. */
  search: string;
};

export type GuideTool = {
  name: string;
  search: string;
  note?: string;
};

export type GuideLink = { href: string; label: string };

export type GuideSection = {
  heading: string;
  body?: string[];
  bullets?: string[];
  steps?: string[];
};

export type GuideValue = { label: string; value: string; source: string };

export type GuideAnswer = { label: string; next: string; note?: string };

export type GuideNodeKind = 'start' | 'question' | 'check' | 'solution' | 'info';

export type GuideNode = {
  id: string;
  kind: GuideNodeKind;
  title: string;
  /** 1–2 linijki na kafelku. */
  short: string;
  level?: 'każdy' | 'z narzędziami' | 'warsztat';
  graphic?: string;
  sections: GuideSection[];
  values?: GuideValue[];
  partIds?: string[];
  toolNames?: string[];
  codes?: string[];
  links?: GuideLink[];
  answers: GuideAnswer[];
  sources: string[];
};

export type GuideGraphic = {
  id: string;
  src: string;
  alt: string;
  plate: string;
  view: string;
  caption: string;
  legend: string[];
};

export const AFFILIATE_TAG = 'gmt400pl-20';

export function partHref(part: GuidePart): string {
  return part.asin
    ? `https://www.amazon.de/dp/${part.asin}?tag=${AFFILIATE_TAG}`
    : `https://www.amazon.de/s?k=${encodeURIComponent(part.search)}&tag=${AFFILIATE_TAG}`;
}

export function toolHref(tool: GuideTool): string {
  return `https://www.amazon.de/s?k=${encodeURIComponent(tool.search)}&tag=${AFFILIATE_TAG}`;
}

/** Walidacja drzewka: osiągalność, brak pętli, kompletność odnośników. */
export function validateGuideTree(
  nodes: Record<string, GuideNode>,
  startId: string,
  partIds: Set<string>,
  toolNames: Set<string>,
  graphicIds: Set<string>,
): string[] {
  const errors: string[] = [];
  if (!nodes[startId]) errors.push(`brak węzła startowego ${startId}`);
  for (const [id, node] of Object.entries(nodes)) {
    if (node.id !== id) errors.push(`${id}: id niezgodne z kluczem`);
    if (!node.title || !node.short) errors.push(`${id}: brak tytułu lub krótkiego opisu`);
    if (!node.sections.length) errors.push(`${id}: brak sekcji tematycznych`);
    if (!node.sources.length) errors.push(`${id}: brak źródeł`);
    for (const a of node.answers) if (!nodes[a.next]) errors.push(`${id}: odpowiedź prowadzi do nieistniejącego ${a.next}`);
    for (const p of node.partIds ?? []) if (!partIds.has(p)) errors.push(`${id}: nieznana część ${p}`);
    for (const t of node.toolNames ?? []) if (!toolNames.has(t)) errors.push(`${id}: nieznane narzędzie ${t}`);
    if (node.graphic && !graphicIds.has(node.graphic)) errors.push(`${id}: nieznana grafika ${node.graphic}`);
    if (node.kind === 'solution' && !(node.partIds?.length || node.links?.length)) {
      errors.push(`${id}: liść rozwiązania bez części ani linków`);
    }
  }
  const seen = new Set<string>();
  const stack = [startId];
  while (stack.length) {
    const id = stack.pop() as string;
    if (seen.has(id) || !nodes[id]) continue;
    seen.add(id);
    for (const a of nodes[id].answers) stack.push(a.next);
  }
  for (const id of Object.keys(nodes)) if (!seen.has(id)) errors.push(`${id}: węzeł nieosiągalny ze startu`);
  return errors;
}
