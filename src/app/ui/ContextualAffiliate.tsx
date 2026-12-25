import AffiliateBox from './AffiliateBox';
import { CANONICAL_PARTS, type CanonicalPartId } from '../../lib/parts-canonical';

type Props = {
  title: string;
  type: string;
};

type Item = { name: string; search: string; asin?: string };

function canonicalItem(id: CanonicalPartId): Item {
  const p = CANONICAL_PARTS[id];
  return { name: `${p.name} — ${p.number}`, search: p.search, asin: p.asin };
}

/**
 * Monetyzacja kontekstowa: pozycje tylko, gdy tytuł wpisu jednoznacznie
 * wskazuje układ/objaw. Bez generycznego fallbacku (skaner/klucze „do
 * wszystkiego”) i bez części niepasujących do objawu — brak dopasowania
 * oznacza brak bloku. Numery z rejestru kanonicznego / katalogu części.
 */
export function contextualItems(title: string): Item[] {
  const t = title.toLowerCase();
  const items: Item[] = [];
  const add = (item: Item) => {
    if (!items.some((i) => i.name === item.name)) items.push(item);
  };

  if (/filtr\w* paliwa|ciśnienie paliwa|pompa paliwa|csfi|wtrysk/.test(t)) {
    add(canonicalItem('filtr-gf652'));
  }
  if (/termostat|przegrzewa|temperatura silnika|płyn chłodniczy/.test(t)) {
    add(canonicalItem('termostat-131-113'));
  }
  if (/przewody zapłonowe|wypadanie zapłonu|misfire/.test(t)) {
    add(canonicalItem('przewody-9718q'));
  }
  if (/świece zapłonowe|wymiana świec/.test(t)) {
    add({ name: 'Świece ACDelco 41-932 (Vortec)', search: 'ACDelco 41-932' });
  }
  if (/klocki hamulcowe|hamulce przednie|słabe hamulce|miękki pedał/.test(t)) {
    add({ name: 'Klocki hamulcowe ACDelco 17D369MH', search: 'ACDelco 17D369MH brake pads' });
    add({ name: 'Płyn hamulcowy DOT 3', search: 'DOT 3 brake fluid' });
  }
  if (/pompa hamulcowa|master cylinder/.test(t)) {
    add(canonicalItem('pompa-hamulcowa-18m1492'));
  }
  if (/klapa.*(temperatur|trybu|hvac)|siłownik.*klap|blend door/.test(t)) {
    add(canonicalItem('silownik-hvac-604-107'));
  }
  if (/zawias.*drzwi|opadające drzwi|sworznie drzwi/.test(t)) {
    add(canonicalItem('zestaw-drzwi-38416'));
  }
  if (/amortyzator skrętu|damper|shimmy|death wobble/.test(t)) {
    add(canonicalItem('damper-rs77401'));
  }
  if (/klemy akumulatora|bolty klem|rozruch|nie kręci/.test(t)) {
    add(canonicalItem('bolty-klem-60307'));
  }
  if (/filtr\w* oleju|wymiana oleju/.test(t)) {
    add({ name: 'Filtr oleju ACDelco PF52 (4.3/V8 4WD)', search: 'ACDelco PF52' });
    add({ name: 'Filtr oleju ACDelco PF1218 (V8 2WD)', search: 'ACDelco PF1218' });
  }
  if (/filtr\w* powietrza/.test(t)) {
    add({ name: 'Filtr powietrza ACDelco A1300C (Vortec)', search: 'ACDelco A1300C' });
  }
  if (/filtr\w* atf|filtr\w* skrzyni|wymiana atf/.test(t)) {
    add({ name: 'Filtr ATF 4L60-E ACDelco TF289', search: 'ACDelco TF289' });
    add({ name: 'Uszczelka miski ATF Fel-Pro TOS18663', search: 'Fel-Pro TOS18663' });
  }

  return items.slice(0, 3);
}

export default function ContextualAffiliate({ title, type }: Props) {
  if (type !== 'Usterka' && type !== 'Porada') return null;
  const items = contextualItems(title);
  if (!items.length) return null;
  return <AffiliateBox title="Części pasujące do tego tematu" items={items} />;
}
