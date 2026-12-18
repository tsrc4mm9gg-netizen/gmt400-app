// Dane mechaniczne starszych silników TBI i diesli z manuali GM z folderu „Dokumenty GMT400”:
// - GM Service Manual 1988 C/K (rozdziały 6A3/6A4/6A5/6A6, tabele Engine Specifications),
// - GM Service Manual 1994 C/K NATP 9431 (6.5 diesel L49/L56/L65, świece CR43TS).
// Tylko wybrane dane ogólne, własnymi słowami — nie kopiujemy tabel GM.
// Jednostki metryczne pierwsze, w nawiasie wartość z instrukcji.

import type { EngineMech } from './engine-mech-1998';

export const MECH_EARLY_SOURCE =
  'GM Service Manual 1988 C/K (silniki TBI i 6.2 diesel) oraz GM Service Manual 1994 C/K (6.5 diesel, świece) — pliki z folderu „Dokumenty GMT400”';

export const ENGINE_MECH_EARLY: EngineMech[] = [
  {
    rpo: 'LB4', title: '4.3 V6 TBI (LB4) — dane 1988', pages: 'rozdz. 6A3, s. 6A3-25',
    rows: [
      ['Układ / pojemność', 'V6, 4,3 l (262 cid)'],
      ['Średnica × skok', '101,6 × 88,4 mm (4,00 × 3,48 in)'],
      ['Stopień sprężania', '9,3 : 1'],
      ['Kolejność zapłonu', '1-6-5-4-3-2'],
      ['Ciśnienie oleju', '69 kPa przy 500 obr/min · 207–241 kPa przy 2000 obr/min (10 psi; 30–35 psi)'],
      ['Świece (1992–1995)', 'AC CR43TS, przerwa 0,9 mm (0.035 in) — manual GM 1994'],
    ],
  },
  {
    rpo: 'L03', title: '5.0 V8 TBI (L03) — dane 1988', pages: 'rozdz. 6A4, s. 6A4-25',
    rows: [
      ['Układ / pojemność', 'V8, 5,0 l (305 cid)'],
      ['Średnica × skok', '94,9 × 88,4 mm (3,736 × 3,480 in)'],
      ['Stopień sprężania', '9,3 : 1'],
      ['Kolejność zapłonu', '1-8-4-3-6-5-7-2'],
      ['Ciśnienie oleju (5.0/5.7)', '69 kPa przy 500 obr/min · 207–379 kPa przy 2000 obr/min (10 psi; 30–55 psi)'],
      ['Świece (1992–1995)', 'AC CR43TS, przerwa 0,9 mm (0.035 in) — manual GM 1994'],
    ],
  },
  {
    rpo: 'L05', title: '5.7 V8 TBI (L05) — dane 1988', pages: 'rozdz. 6A4, s. 6A4-25',
    rows: [
      ['Układ / pojemność', 'V8, 5,7 l (350 cid)'],
      ['Średnica × skok', '101,6 × 88,4 mm (4,00 × 3,480 in)'],
      ['Stopień sprężania', '8,3 : 1 (warianty emisji NA4/NA1: 8,6:1 / 9,3:1 wg przypisów tabeli)'],
      ['Kolejność zapłonu', '1-8-4-3-6-5-7-2'],
      ['Ciśnienie oleju (5.0/5.7)', '69 kPa przy 500 obr/min · 207–379 kPa przy 2000 obr/min (10 psi; 30–55 psi)'],
      ['Świece (1992–1995)', 'AC CR43TS, przerwa 0,9 mm (0.035 in) — manual GM 1994'],
    ],
  },
  {
    rpo: 'L19', title: '7.4 V8 TBI (L19) — dane 1988', pages: 'rozdz. 6A5, s. 6A5-22',
    rows: [
      ['Układ / pojemność', 'V8 big-block, 7,4 l (454 cid)'],
      ['Średnica × skok', '108,0 × 101,6 mm (4,25 × 4,00 in)'],
      ['Stopień sprężania', '7,9 : 1'],
      ['Kolejność zapłonu', '1-8-4-3-6-5-7-2'],
      ['Ciśnienie oleju', 'min. 69 kPa przy 500 obr/min · 276–414 kPa przy 2000 obr/min (10 psi; 40–60 psi)'],
      ['Świece (1992–1995)', 'AC CR43TS, przerwa 0,9 mm (0.035 in) — manual GM 1994'],
    ],
  },
  {
    rpo: 'LH6', title: '6.2 diesel (LH6 / LL4) — dane 1988', pages: 'rozdz. 6A6 (Engine Specifications)',
    rows: [
      ['Układ / pojemność', 'V8 diesel 90°, 6,2 l'],
      ['Średnica × skok', '101 × 97 mm'],
      ['Stopień sprężania', '21,3 : 1'],
      ['Kolejność wtrysku', '1-8-7-2-6-5-4-3'],
      ['Ciśnienie oleju', '69 kPa na gorącym jałowym · 276–310 kPa przy 2000 obr/min (10 psi; 40–45 psi)'],
    ],
    note: 'Szkolenie GM STG „The 6.2 Liter Diesel Engine” (1987, 386 s.) na Dysku opisuje budowę, pompę wtryskową i diagnostykę tego silnika.',
  },
  {
    rpo: 'L49', title: '6.5 diesel wolnossący (L49) — dane 1994', pages: 'GM Service Manual 1994, Engine Specifications 6.5',
    rows: [
      ['Układ / pojemność', 'V8 diesel 90°, 6,5 l'],
      ['Średnica × skok', '103 × 97 mm'],
      ['Stopień sprężania', '21,3 : 1'],
      ['Kolejność wtrysku', '1-8-7-2-6-5-4-3'],
      ['Ciśnienie oleju', '69 kPa na gorącym jałowym · 276–310 kPa przy 2000 obr/min (10 psi; 40–45 psi)'],
      ['Znak silnika w VIN', 'P (L56: S, L65: F) — manual GM 1994'],
    ],
    note: 'Ta sama tabela GM 1994 obejmuje L49, L56 i L65 — dane mechaniczne wspólne, różni się doładowanie i osprzęt.',
  },
];

export function mechEarlyForRpos(rpoStrings: string[]): EngineMech[] {
  return ENGINE_MECH_EARLY.filter(m => rpoStrings.some(r => r.includes(m.rpo)));
}
