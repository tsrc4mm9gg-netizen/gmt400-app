/**
 * Meta description w bezpiecznej długości 130–160 znaków.
 * Kandydaci budowani są wyłącznie z pól już obecnych w danych strony
 * (kod, tytuł, układ, nazwa, RPO, lata) — bez nowych faktów GM.
 */

export const META_DESCRIPTION_MIN = 130;
export const META_DESCRIPTION_MAX = 160;

/**
 * Wybiera pierwszego kandydata mieszczącego się w 130–160 znakach.
 * Gdy żaden się nie mieści, bierze najdłuższego nieprzekraczającego 160,
 * a w ostateczności przycina najkrótszego kandydata na granicy słowa.
 */
export function fitMetaDescription(candidates: string[]): string {
  const inRange = candidates.find(
    candidate => candidate.length >= META_DESCRIPTION_MIN && candidate.length <= META_DESCRIPTION_MAX,
  );
  if (inRange) return inRange;
  const under = candidates
    .filter(candidate => candidate.length <= META_DESCRIPTION_MAX)
    .sort((a, b) => b.length - a.length)[0];
  if (under) return under;
  const shortest = [...candidates].sort((a, b) => a.length - b.length)[0] ?? '';
  return truncateMetaDescription(shortest);
}

/** Przycina tekst do maks. 160 znaków na granicy słowa, z wielokropkiem. */
export function truncateMetaDescription(text: string, max = META_DESCRIPTION_MAX): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  const base = (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:—-]+$/, '');
  return `${base}…`;
}

/**
 * Meta description karty kodu OBD z istniejących pól karty: kodu, tytułu
 * i układu. Widoczna na stronie „Krótka odpowiedź” (item.description)
 * zostaje bez zmian — skracamy tylko wersję do wyników wyszukiwania.
 */
export function obdMetaDescription(item: { code: string; title: string; systems: string[] }): string {
  const base = `Kod ${item.code} GMT400: ${item.title}.`;
  const system = item.systems.length ? ` Układ: ${item.systems.join(', ')}.` : '';
  return fitMetaDescription([
    `${base} Objawy, typowe przyczyny i kolejność diagnostyki krok po kroku.`,
    `${base}${system} Typowe przyczyny i kolejność diagnostyki krok po kroku.`,
    `${base} Co oznacza ten kod, typowe przyczyny i kolejność diagnostyki krok po kroku.`,
    `${base}${system} Objawy, typowe przyczyny i kolejność diagnostyki krok po kroku.`,
    `${base} Typowe przyczyny i kolejność diagnostyki krok po kroku w GMT400 1988–2000.`,
    `${base}${system} Co oznacza kod, przyczyny i diagnostyka krok po kroku.`,
    `${base} Przyczyny i diagnostyka krok po kroku.`,
    `${base}${system} Przyczyny i diagnostyka krok po kroku.`,
    `${base} Diagnostyka krok po kroku.`,
    `${base}${system} Diagnostyka krok po kroku.`,
    `${base}${system} Co oznacza ten kod, objawy, typowe przyczyny i kolejność diagnostyki krok po kroku.`,
    `${base} Co oznacza ten kod w Chevrolet/GMC GMT400: objawy, przyczyny i diagnostyka krok po kroku.`,
    base,
  ]);
}

/** Meta karty silnika z pól karty (nazwa, RPO, lata, zasilanie, moc). */
export function engineMetaDescription(card: {
  spec: { name: string; rpo: string; years: string; output: string };
  feed: string;
}): string {
  const outputShort = card.spec.output.split(' (')[0];
  const feedShort = card.feed.split(' (')[0];
  const rpoCodes = (card.spec.rpo.match(/\b[A-Z][A-Z0-9]{2}\b/g) ?? [card.spec.rpo]).join('/');
  return fitMetaDescription([
    `Silnik ${card.spec.name} (RPO ${card.spec.rpo}) GMT400 ${card.spec.years}: ${card.feed}, moc ${outputShort}. Modele, typowe usterki, płyny i rozpoznanie po RPO/VIN.`,
    `Silnik ${card.spec.name} (RPO ${card.spec.rpo}) GMT400 ${card.spec.years}: ${feedShort}, moc ${outputShort}. Modele, typowe usterki, płyny, części i rozpoznanie po RPO/VIN.`,
    `Silnik ${card.spec.name} (RPO ${card.spec.rpo}) GMT400 ${card.spec.years}: ${card.feed}, moc ${outputShort}. Modele, usterki, płyny i RPO/VIN.`,
    `Silnik ${card.spec.name} GMT400 ${card.spec.years} (RPO ${card.spec.rpo}): moc ${outputShort}, zasilanie ${feedShort}. Modele, usterki, płyny i części.`,
    `Silnik ${card.spec.name} (RPO ${rpoCodes}) GMT400 ${card.spec.years}: ${feedShort}, moc ${outputShort}. Modele, typowe usterki, płyny i rozpoznanie po RPO/VIN.`,
  ]);
}

/** Meta karty skrzyni z pól karty (nazwa, RPO, lata, rodzaj, płyn). */
export function gearboxMetaDescription(card: {
  name: string;
  rpo: string;
  years: string;
  kind: string;
  kindLabel: string;
  fluid: string;
}): string {
  const fluidShort = card.fluid.split(';')[0].split(' (')[0];
  return fitMetaDescription([
    `Skrzynia ${card.name} (RPO ${card.rpo}) GMT400 ${card.years}: ${card.kindLabel.toLowerCase()}, płyn ${fluidShort}. Przełożenia, rozpoznanie po RPO i misce oraz diagnoza.`,
    `Skrzynia ${card.name} (RPO ${card.rpo}) GMT400 ${card.years}: płyn ${fluidShort}. Przełożenia, rozpoznanie po RPO i misce, części i diagnoza.`,
    `Skrzynia ${card.name} GMT400 ${card.years} (RPO ${card.rpo}): ${card.kindLabel.toLowerCase()}. Przełożenia, płyn, rozpoznanie po misce i diagnoza usterek.`,
    `Skrzynia ${card.name} (RPO ${card.rpo}) GMT400 ${card.years}: przełożenia, płyn ${fluidShort}, rozpoznanie i diagnoza.`,
    `Skrzynia ${card.name} (RPO ${card.rpo}) GMT400 ${card.years}: ${card.kind}, płyn ${fluidShort}. Przełożenia, rozpoznanie po RPO i misce, części i diagnoza.`,
    `Skrzynia ${card.name} (RPO ${card.rpo}) GMT400 ${card.years}: ${card.kindLabel.toLowerCase()}, płyn ${fluidShort}. Przełożenia, rozpoznanie i diagnoza.`,
  ]);
}
