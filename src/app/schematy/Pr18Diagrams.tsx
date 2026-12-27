import type { ComponentType } from 'react';
import CadDiagramFrame, { CadCodeTable, CadText, CAD_AMBER, CAD_GROUND, CAD_INK, CAD_STEEL, CAD_SURFACE } from './CadDiagramFrame';

/**
 * Etap 18 — przebudowa pozostałych 8 schematów poglądowych (mechanika,
 * płyny, masy) na rysunki CAD w ramie z etapu 17. Dane przeniesione 1:1
 * ze starych SVG w public/schematy/ i z src/lib/schematics.ts: wartości,
 * ciśnienia, pojemności, kolejność kroków i źródła GM bez zmian.
 * Jedyna korekta merytoryczna: rezerwa pompy paliwa z czujnika ciśnienia
 * oleju oznaczona „tylko 1996” — zgodnie z tabelą obwodu pompy z etapu 14
 * (SM 1996 vs SM 1999); stary rysunek nie ograniczał rocznika.
 * Na rysunku krótkie kody mono; pełne opisy w tabeli pod rysunkiem.
 */

function Block({ x, y, w, h, code, sub, amber = false, dashed = false }: {
  x: number; y: number; w: number; h: number; code: string; sub?: string; amber?: boolean; dashed?: boolean;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="4" fill="#0a1830"
        stroke={amber ? CAD_AMBER : 'rgba(255,255,255,0.4)'} strokeWidth={amber ? 1.7 : 1.2}
        strokeDasharray={dashed ? '5 3' : undefined} />
      <CadText x={x + w / 2} y={y + h / 2 + (sub ? -1 : 4)} size={code.length > 13 ? 8 : 9.5} fill={amber ? CAD_AMBER : CAD_INK}>{code}</CadText>
      {sub && <CadText x={x + w / 2} y={y + h / 2 + 12} size={7.4} fill={CAD_STEEL} weight={400}>{sub}</CadText>}
    </g>
  );
}

const arrow = (x1: number, y1: number, x2: number, y2: number, color = CAD_STEEL, dash?: string) => (
  <g key={`${x1}-${y1}-${x2}-${y2}`} stroke={color} strokeWidth="1.8" strokeDasharray={dash}>
    <line x1={x1} y1={y1} x2={x2} y2={y2} />
    <polygon points={x2 >= x1 ? `${x2},${y2} ${x2 - 7},${y2 - 3.6} ${x2 - 7},${y2 + 3.6}` : `${x2},${y2} ${x2 + 7},${y2 - 3.6} ${x2 + 7},${y2 + 3.6}`}
      fill={color} stroke="none" />
  </g>
);

/** Numer odnośnika jak w starych SVG (kółko z cyfrą). */
function Num({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="10" fill="#0c1b30" stroke={CAD_AMBER} strokeWidth="1.4" />
      <CadText x={x} y={y + 4} size={10.5} fill={CAD_AMBER}>{n}</CadText>
    </g>
  );
}

/* ===== 1. Chłodzenie benzyna 1996–2000 — obieg: pompa → blok/głowice
   → termostat → chłodnica → pompa; zbiorniczek na szyjce chłodnicy,
   nagrzewnica jako odgałęzienie (SM 1996, OM99). ===== */

export function CoolingDiagram() {
  return (
    <CadDiagramFrame
      id="pr18-cooling" testId="cad-cooling" height={500}
      title="CHŁODZENIE — BENZYNA" right="1996–2000"
      sub="OBIEG PŁYNU · SM 1996 C/K · OM99 · DIESEL 6.5: SURGE TANK"
      ariaLabel="Obieg chłodzenia benzyny 1996–2000: pompa wody tłoczy płyn do bloku i głowic, termostat woskowy zamknięty na zimno, chłodnica z korkiem 103 kPa i wentylatorem ze sprzęgłem, powrót do pompy, nagrzewnica jako odgałęzienie, zbiorniczek wyrównawczy połączony wężykiem z szyjką chłodnicy, poziom między ADD i FULL."
      legend={[
        { swatch: 'amber', label: 'GORĄCY PŁYN' },
        { swatch: 'steel', label: 'POWRÓT' },
        { swatch: 'dashed', label: 'ODGAŁĘZIENIE' },
      ]}
      caption={<>Nie odkręcaj korka na gorącym silniku. Dolanie płynu z krzemianami = wymiana już po 50 000 km (30 000 mil) / 24 mies. (SM 1996). Roczniki 1988–1995: płyn etylenowy wg GM 6038-M (OM95) — inny niż DEX-COOL. Diesel 6.5 ma ciśnieniowy zbiornik wyrównawczy (surge tank) z własnym korkiem i płyn przez niego krąży. Źródło: GM Service Manual 1996 C/K (Engine Cooling), instrukcja 1999 Suburban.</>}
      table={<CadCodeTable heading="Oznaczenia obiegu i dane" rows={[
        { code: '1', label: 'pompa wody — napędzana paskiem, tłoczy płyn do bloku i głowic' },
        { code: '2', label: 'blok i głowice silnika — płyn odbiera ciepło' },
        { code: '3', label: 'termostat woskowy — zimny silnik: zamknięty, płyn krąży tylko w silniku (szybkie nagrzanie); ciepły: otwiera się' },
        { code: '4', label: 'chłodnica + wentylator ze sprzęgłem — korek chłodnicy 103 kPa (15 psi)' },
        { code: '5', label: 'powrót do pompy; nagrzewnica kabiny to osobne odgałęzienie obiegu' },
        { code: 'Zbiorniczek', label: 'wężyk od szyjki chłodnicy — nadmiar przy nagrzaniu, powrót przy stygnięciu; poziom między ADD i FULL (ok. 1 l różnicy), FULL na ciepłym silniku' },
        { code: 'Płyn', label: 'DEX-COOL 50/50 (pomarańczowy, bez krzemianów)' },
        { code: 'Wymiana', label: 'OM99: 5 lat / 240 000 km (150 000 mil) · SM 1996: 166 000 km (100 000 mil) / 5 lat' },
        { code: '5.7 L31', label: '16,5 l (19 l z tylną nagrzewnicą) — OM99', note: 'VIN R' },
        { code: '7.4 L29', label: '23,5 l (26 l z tylną nagrzewnicą) — OM99', note: 'VIN J' },
      ]} />}
    >
      <g>
        {/* zbiorniczek wyrównawczy */}
        <rect x="112" y="72" width="52" height="66" rx="4" fill="#0a1830" stroke={CAD_STEEL} strokeWidth="1.3" />
        <rect x="112" y="104" width="52" height="34" fill="#16283f" />
        <line x1="112" y1="104" x2="164" y2="104" stroke={CAD_AMBER} strokeWidth="1.4" />
        <line x1="112" y1="124" x2="164" y2="124" stroke={CAD_STEEL} strokeDasharray="4 3" />
        <CadText x={138} y={100} size={7.6} fill={CAD_AMBER}>FULL</CadText>
        <CadText x={138} y={120} size={7.6} fill={CAD_STEEL}>ADD</CadText>
        <CadText x={138} y={152} size={8.2}>ZBIORNICZEK</CadText>
        {/* chłodnica */}
        <rect x="28" y="118" width="62" height="216" rx="4" fill={CAD_SURFACE} fillOpacity="0.75" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
        {[0, 1, 2, 3, 4].map(i => <line key={i} x1={38 + i * 11} y1="126" x2={38 + i * 11} y2="326" stroke={CAD_STEEL} strokeOpacity="0.35" />)}
        <circle cx="59" cy="226" r="27" fill="none" stroke={CAD_STEEL} strokeWidth="1.4" />
        {[0, 60, 120, 180, 240, 300].map(a => (
          <line key={a} x1="59" y1="226" x2={59 + 24 * Math.cos(a * Math.PI / 180)} y2={226 + 24 * Math.sin(a * Math.PI / 180)} stroke={CAD_STEEL} strokeWidth="2.4" />
        ))}
        <circle cx="59" cy="226" r="6" fill="#16283f" stroke={CAD_STEEL} />
        <rect x="46" y="104" width="26" height="14" rx="2" fill="#0a1830" stroke={CAD_AMBER} strokeWidth="1.5" />
        <CadText x={16} y={84} size={8} fill={CAD_AMBER} anchor="start">KOREK 103 kPa</CadText>
        <CadText x={59} y={352} size={8.6}>CHŁODNICA</CadText>
        <Num x={28} y={118} n={4} />
        {/* wężyk zbiorniczka do szyjki chłodnicy */}
        <path d="M 112 92 L 84 92 L 72 106" fill="none" stroke={CAD_STEEL} strokeWidth="1.5" strokeDasharray="4 3" />
        {/* nagrzewnica */}
        <Block x={292} y={72} w={84} h={38} code="NAGRZEWNICA" sub="odgałęzienie" dashed />
        <path d="M 320 110 L 320 150 L 300 176" fill="none" stroke={CAD_STEEL} strokeWidth="1.5" strokeDasharray="4 3" />
        <path d="M 348 110 L 348 196 L 366 214" fill="none" stroke={CAD_STEEL} strokeWidth="1.5" strokeDasharray="4 3" />
        {/* silnik: blok V z głowicami */}
        <polygon points="216,196 286,222 356,196 366,330 206,330" fill={CAD_SURFACE} fillOpacity="0.8" stroke="rgba(255,255,255,0.35)" strokeWidth="1.4" strokeLinejoin="round" />
        <polygon points="216,196 286,222 262,252 206,232" fill="#16283f" stroke="rgba(255,255,255,0.25)" />
        <polygon points="356,196 286,222 310,252 366,232" fill="#16283f" stroke="rgba(255,255,255,0.25)" />
        <rect x="262" y="216" width="48" height="34" rx="3" fill="#0a1830" stroke="rgba(255,255,255,0.3)" />
        <CadText x={286} y={290} size={10}>SILNIK</CadText>
        <CadText x={286} y={306} size={8} fill={CAD_STEEL} weight={400}>blok + głowice</CadText>
        <Num x={216} y={196} n={2} />
        {/* termostat: obudowa na kolektorze */}
        <circle cx="244" cy="168" r="17" fill="#0a1830" stroke={CAD_AMBER} strokeWidth="1.6" />
        <path d="M 232 168 L 256 168 M 244 156 L 244 180" stroke={CAD_AMBER} strokeWidth="1.3" />
        <CadText x={244} y={142} size={8.6} fill={CAD_AMBER}>TERMOSTAT</CadText>
        <Num x={214} y={168} n={3} />
        <path d="M 252 182 L 268 212" stroke={CAD_AMBER} strokeWidth="1.8" fill="none" />
        {/* pompa wody */}
        <circle cx="168" cy="322" r="25" fill="#10243e" stroke="#c7d6ea" strokeWidth="1.5" />
        <circle cx="168" cy="322" r="15" fill="none" stroke={CAD_STEEL} strokeOpacity="0.6" />
        <circle cx="168" cy="322" r="5" fill={CAD_STEEL} />
        {[0, 72, 144, 216, 288].map(a => (
          <line key={a} x1="168" y1="322" x2={168 + 13 * Math.cos(a * Math.PI / 180)} y2={322 + 13 * Math.sin(a * Math.PI / 180)} stroke={CAD_STEEL} strokeWidth="2" />
        ))}
        <CadText x={168} y={364} size={8.6}>POMPA WODY</CadText>
        <Num x={146} y={302} n={1} />
        {/* przepływ: termostat -> chłodnica (gorący), chłodnica -> pompa (powrót), pompa -> silnik */}
        <path d="M 228 160 L 120 160 L 92 150" fill="none" stroke={CAD_AMBER} strokeWidth="2.6" />
        {arrow(104, 153, 92, 150, CAD_AMBER)}
        <path d="M 90 322 L 140 322" fill="none" stroke={CAD_STEEL} strokeWidth="2.4" />
        {arrow(128, 322, 141, 322)}
        <Num x={116} y={306} n={5} />
        {arrow(193, 322, 204, 322, CAD_AMBER)}
        <path d="M 196 306 L 214 262" stroke={CAD_AMBER} strokeWidth="2" fill="none" />
        {/* pas danych */}
        <rect x="16" y="386" width="368" height="30" rx="4" fill="#0c1b30" stroke={CAD_AMBER} strokeWidth="1.2" />
        <CadText x={200} y={405} size={10.5} fill={CAD_AMBER}>DEX-COOL 50/50 · 5.7: 16,5 l · 7.4: 23,5 l</CadText>
      </g>
    </CadDiagramFrame>
  );
}

/* ===== 2. 4L60-E wymiana ATF i filtra — przekrój miski + 6 kroków
   (OM99: interwały; momenty wg FSM rocznika). ===== */

export function AtfDiagram() {
  const steps: [string, string][] = [
    ['PRZYGOTOWANIE', 'podpory · zimna skrzynia'],
    ['MISKA', '2–3 śruby · spuść ATF'],
    ['FILTR', 'sprawdź uszczelniacz'],
    ['CZYSZCZENIE', 'miska + magnes · zdjęcie'],
    ['MONTAŻ', 'uszczelka · momenty FSM'],
    ['NAPEŁNIANIE', 'bagnet · poziom wg OM'],
  ];
  return (
    <CadDiagramFrame
      id="pr18-atf" testId="cad-4l60e-atf" height={580}
      title="4L60-E — ATF I FILTR" right="1993–2000"
      sub="1500 / LEKKIE 2500 · KOLEJNOŚĆ KROKÓW · ŹRÓDŁO: OM99"
      ariaLabel="Wymiana ATF i filtra 4L60-E: przekrój miski z filtrem, magnesem i poziomem ATF oraz sześć kroków: przygotowanie, miska, filtr, czyszczenie, montaż, napełnianie przez rurkę bagnetu. Interwał OM99: 160 000 km normalnie, 80 000 km w ciężkich warunkach."
      legend={[
        { swatch: 'amber', label: 'POZIOM ATF' },
        { swatch: 'box', label: 'FILTR / MAGNES' },
        { swatch: 'steel', label: 'ŚRUBY MISKI' },
      ]}
      caption={<>Momenty śrub miski i procedura kontroli poziomu (temperatura, bieg) wg FSM/instrukcji Twojego rocznika — rysunek pokazuje kolejność, nie wartości. Osad z miski obejrzyj i zachowaj zdjęcie: opiłki i materiał okładzin mówią o stanie skrzyni. Źródło: instrukcja obsługi GM 1999 Suburban (płyny, interwały); Wikipedia „Chevrolet C/K (fourth generation)”.</>}
      table={<CadCodeTable heading="Kroki wymiany (pełne opisy)" rows={[
        { code: '1', label: 'przygotowanie — auto na podnośniku lub stabilnych podporach, skrzynia ostudzona; nowy filtr, uszczelka miski, ATF DEXRON-III' },
        { code: '2', label: 'miska — odkręcaj śruby, zostaw 2–3 luźno z jednej strony, żeby spuścić ATF do wanny' },
        { code: '3', label: 'filtr — zdejmij miskę, wyciągnij stary filtr; sprawdź, czy w obudowie nie zostały elementy uszczelniające filtra (wg FSM)' },
        { code: '4', label: 'czyszczenie — oczyść miskę i magnes; obejrzyj osad (opiłki / okładziny — opisz i zachowaj zdjęcie)' },
        { code: '5', label: 'montaż — nowy uszczelniacz i filtr, czysta miska z nową uszczelką; momenty śrub wg FSM Twojego rocznika' },
        { code: '6', label: 'napełnianie — uzupełnij ATF przez rurkę bagnetu; poziom sprawdź wg procedury z instrukcji obsługi (temperatura, bieg)' },
        { code: 'Interwał', label: 'OM99: co 160 000 km (100 000 mil) normalnie; co 80 000 km (50 000 mil) w ciężkich warunkach' },
      ]} />}
    >
      <g>
        {/* obudowa skrzyni + miska (przekrój) */}
        <path d="M 56 96 L 330 96 L 344 128 L 42 128 Z" fill={CAD_SURFACE} fillOpacity="0.8" stroke="rgba(255,255,255,0.35)" strokeWidth="1.4" strokeLinejoin="round" />
        <CadText x={193} y={117} size={9.5}>SKRZYNIA 4L60-E</CadText>
        <path d="M 66 140 L 320 140 L 300 198 L 86 198 Z" fill="#0a1830" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="66" y="134" width="254" height="7" fill="#16283f" stroke={CAD_STEEL} strokeOpacity="0.6" />
        {/* ATF + filtr + magnes */}
        <path d="M 76 168 L 310 168 L 300 198 L 86 198 Z" fill="#1d3357" fillOpacity="0.75" />
        <line x1="76" y1="168" x2="310" y2="168" stroke={CAD_AMBER} strokeWidth="1.6" strokeDasharray="7 3 1.5 3" />
        <CadText x={282} y={162} size={8} fill={CAD_AMBER}>ATF</CadText>
        <rect x="158" y="146" width="70" height="34" rx="3" fill="#16283f" stroke={CAD_STEEL} strokeWidth="1.3" />
        {[0, 1, 2, 3].map(i => <line key={i} x1={168 + i * 16} y1="150" x2={168 + i * 16} y2="176" stroke={CAD_STEEL} strokeOpacity="0.5" />)}
        <CadText x={193} y={194} size={8.4}>FILTR</CadText>
        <rect x="102" y="186" width="30" height="8" rx="2" fill="#0a1830" stroke={CAD_AMBER} strokeWidth="1.3" />
        <CadText x={117} y={182} size={7.6} fill={CAD_AMBER}>MAGNES</CadText>
        {/* śruby miski */}
        {[84, 128, 172, 216, 260, 302].map(x => (
          <g key={x}>
            <circle cx={x} cy="137" r="3.4" fill="#16283f" stroke={CAD_STEEL} />
            <line x1={x - 2.2} y1="137" x2={x + 2.2} y2="137" stroke={CAD_STEEL} strokeWidth="1" />
          </g>
        ))}
        <CadText x={193} y={216} size={8.6}>MISKA OLEJOWA</CadText>
        {/* rurka bagnetu */}
        <path d="M 344 128 L 362 84" stroke={CAD_STEEL} strokeWidth="3" />
        <circle cx="364" cy="80" r="6" fill="none" stroke={CAD_AMBER} strokeWidth="1.8" />
        <CadText x={352} y={66} size={8} fill={CAD_AMBER}>BAGNET</CadText>
        {/* 6 kroków 2×3 */}
        {steps.map(([code, sub], i) => {
          const x = 16 + (i % 2) * 188;
          const y = 238 + Math.floor(i / 2) * 74;
          return (
            <g key={code}>
              <rect x={x} y={y} width="180" height="64" rx="4" fill="#0a1830" stroke="rgba(255,255,255,0.32)" strokeWidth="1.2" />
              <Num x={x + 20} y={y + 32} n={i + 1} />
              <CadText x={x + 104} y={y + 29} size={code.length > 11 ? 8.4 : 9.5}>{code}</CadText>
              <CadText x={x + 104} y={y + 46} size={7.4} fill={CAD_STEEL} weight={400}>{sub}</CadText>
            </g>
          );
        })}
        <rect x="16" y="466" width="368" height="30" rx="4" fill="#0c1b30" stroke={CAD_AMBER} strokeWidth="1.2" />
        <CadText x={200} y={485} size={10} fill={CAD_AMBER}>INTERWAŁ OM99: 80 000 / 160 000 km</CadText>
      </g>
    </CadDiagramFrame>
  );
}

/* ===== 3. Zawieszenie przód C vs K — wahacze nierównej długości;
   C: sprężyna śrubowa, K: drążek skrętny + półoś + przedni most.
   Jedna strona, poglądowo, bez skali. ===== */

function SuspensionPanel({ x0, kind }: { x0: number; kind: 'C' | 'K' }) {
  const frameX = x0 + 18;
  const hubX = x0 + 148;
  return (
    <g>
      {/* rama */}
      <rect x={frameX} y="104" width="26" height="210" fill="#16283f" stroke="rgba(255,255,255,0.35)" />
      <CadText x={frameX + 13} y={330} size={7.6} fill={CAD_STEEL}>RAMA</CadText>
      {/* koło + zwrotnica/piasta */}
      <rect x={hubX + 8} y="150" width="20" height="150" rx="7" fill="#0a1830" stroke={CAD_STEEL} strokeWidth="1.5" />
      <circle cx={hubX} cy="225" r="15" fill="#16283f" stroke="#c7d6ea" strokeWidth="1.4" />
      <circle cx={hubX} cy="225" r="5" fill={CAD_STEEL} />
      <path d={`M ${hubX} 168 L ${hubX} 282`} stroke="#c7d6ea" strokeWidth="3" />
      {/* górny wahacz */}
      <path d={`M ${frameX + 26} 150 L ${hubX} 172`} stroke={CAD_INK} strokeWidth="3.4" />
      <path d={`M ${frameX + 26} 168 L ${hubX} 178`} stroke={CAD_STEEL} strokeWidth="2" />
      <Num x={x0 + 84} y={140} n={1} />
      {/* dolny wahacz */}
      <path d={`M ${frameX + 26} 286 L ${hubX} 272`} stroke={CAD_INK} strokeWidth="4" />
      <path d={`M ${frameX + 26} 268 L ${hubX} 264`} stroke={CAD_STEEL} strokeWidth="2" />
      <Num x={x0 + 84} y={298} n={3} />
      <Num x={hubX + 2} y={316} n={4} />
      {kind === 'C' ? (
        <g>
          {/* sprężyna śrubowa między ramą a dolnym wahaczem */}
          <path d={`M ${x0 + 74} 176 ${[0, 1, 2, 3, 4, 5].map(i => `L ${x0 + 74 + (i % 2 === 0 ? 17 : -17)} ${192 + i * 14}`).join(' ')} L ${x0 + 74} 276`}
            fill="none" stroke={CAD_AMBER} strokeWidth="2.6" strokeLinejoin="round" />
          <rect x={x0 + 52} y="166" width="44" height="9" rx="2" fill="#16283f" stroke={CAD_STEEL} />
          <rect x={x0 + 52} y="272" width="44" height="9" rx="2" fill="#16283f" stroke={CAD_STEEL} />
          <Num x={x0 + 74} y={226} n={2} />
        </g>
      ) : (
        <g>
          {/* przedni most + półoś z przegubami */}
          <circle cx={x0 + 52} cy="225" r="24" fill={CAD_SURFACE} stroke="rgba(255,255,255,0.4)" strokeWidth="1.4" />
          <circle cx={x0 + 52} cy="225" r="11" fill="#0a1830" stroke={CAD_STEEL} />
          <path d={`M ${x0 + 76} 225 L ${hubX - 14} 225`} stroke={CAD_AMBER} strokeWidth="3.4" />
          {[86, 122].map(dx => (
            <path key={dx} d={`M ${x0 + dx} 212 L ${x0 + dx + 12} 225 L ${x0 + dx} 238 Z`} fill="#16283f" stroke={CAD_STEEL} strokeLinejoin="round" />
          ))}
          <Num x={x0 + 104} y={202} n={5} />
          <Num x={x0 + 52} y={262} n={6} />
          {/* drążek skrętny: od dolnego wahacza wzdłużnie do kotwy (perspektywa) */}
          <path d={`M ${frameX + 30} 282 L ${x0 + 96} 340`} stroke={CAD_AMBER} strokeWidth="4.4" />
          <rect x={x0 + 84} y="336" width="30" height="13" rx="2" fill="#0a1830" stroke={CAD_AMBER} strokeWidth="1.4" />
          <CadText x={x0 + 99} y={364} size={7.4} fill={CAD_AMBER}>KOTWA</CadText>
          <Num x={x0 + 62} y={318} n={2} />
        </g>
      )}
    </g>
  );
}

export function SuspensionDiagram() {
  return (
    <CadDiagramFrame
      id="pr18-suspension" testId="cad-suspension" height={570}
      title="ZAWIESZENIE PRZÓD C vs K" right="1988–2000"
      sub="JEDNA STRONA · POGLĄDOWO · WAHACZE NIERÓWNEJ DŁUGOŚCI"
      ariaLabel="Przednie zawieszenie: C 4x2 ma górny wahacz, sprężynę śrubową, dolny wahacz i zwrotnicę z piastą. K 4x4 ma górny wahacz, drążek skrętny z kotwą, dolny wahacz, zwrotnicę, półoś z przegubami i przedni most. Skrzynie rozdzielcze K: NP241 dźwignia, NP243 przyciski od 1996, NV246 AutoTrac od 1998, NP231 brak w GMT400."
      legend={[
        { swatch: 'amber', label: 'SPRĘŻYNA / DRĄŻEK' },
        { swatch: 'steel', label: 'WAHACZE' },
        { swatch: 'dashed', label: 'BRAK W GMT400' },
      ]}
      caption={<>NP231 nie występuje w GMT400 (Jeep / S-10) — brak w źródłach dla tej platformy. Typ skrzyni rozdzielczej potwierdź po tabliczce na obudowie. Źródło: Wikipedia „Chevrolet C/K (fourth generation)” i „Chevrolet Tahoe”; GMT Central (źródło wtórne).</>}
      table={<CadCodeTable heading="Oznaczenia (C = 4×2, K = 4×4)" rows={[
        { code: 'C1 / K1', label: 'górny wahacz' },
        { code: 'C2', label: 'sprężyna śrubowa' },
        { code: 'K2', label: 'drążek skrętny (wzdłużnie do kotwy na poprzeczce)' },
        { code: 'C3 / K3', label: 'dolny wahacz' },
        { code: 'C4 / K4', label: 'zwrotnica / piasta' },
        { code: 'K5', label: 'półoś z przegubami' },
        { code: 'K6', label: 'przedni most' },
        { code: 'NP241', label: 'skrzynia rozdzielcza — dźwignia w podłodze' },
        { code: 'NP243', label: 'skrzynia rozdzielcza — przyciski (Tahoe/Yukon 1996+)' },
        { code: 'NV246', label: 'AutoTrac — od 1998 (Auto 4WD)' },
        { code: 'NP231', label: 'brak w źródłach dla GMT400 — typ potwierdź po tabliczce na obudowie' },
      ]} />}
    >
      <g>
        <CadText x={104} y={82} size={11} fill={CAD_AMBER}>C (4×2)</CadText>
        <CadText x={296} y={82} size={11} fill={CAD_AMBER}>K (4×4)</CadText>
        <line x1="200" y1="92" x2="200" y2="376" stroke={CAD_STEEL} strokeOpacity="0.35" strokeDasharray="7 3 1.5 3" />
        <SuspensionPanel x0={14} kind="C" />
        <SuspensionPanel x0={206} kind="K" />
        <CadText x={104} y={392} size={8.4} fill={CAD_STEEL}>SPRĘŻYNA ŚRUBOWA</CadText>
        <CadText x={296} y={392} size={8.4} fill={CAD_STEEL}>DRĄŻEK SKRĘTNY + PÓŁOŚ</CadText>
        {/* skrzynie rozdzielcze */}
        <CadText x={16} y={424} size={10} fill={CAD_AMBER} anchor="start">SKRZYNIE ROZDZIELCZE K</CadText>
        <Block x={16} y={434} w={86} h={48} code="NP241" sub="dźwignia" />
        <Block x={110} y={434} w={86} h={48} code="NP243" sub="przyciski 1996+" />
        <Block x={204} y={434} w={86} h={48} code="NV246" sub="AutoTrac 1998+" amber />
        <Block x={298} y={434} w={86} h={48} code="NP231" sub="brak w GMT400" dashed />
      </g>
    </CadDiagramFrame>
  );
}

/* ===== 4. Hamulce i ABS 1999 — pompa + wspomaganie → EHCU → 3 kanały
   → koła; zawór zespolony jako funkcje w tabeli (SM 1999 Tahoe). ===== */

export function BrakesDiagram() {
  const wheel = (x: number, y: number, disc: boolean, label: string) => (
    <g key={label}>
      <rect x={x} y={y} width="24" height="52" rx="6" fill="#0a1830" stroke={CAD_STEEL} strokeWidth="1.5" />
      {disc
        ? <><circle cx={x + 12} cy={y + 26} r="13" fill="none" stroke="#c7d6ea" strokeWidth="2" /><circle cx={x + 12} cy={y + 26} r="4" fill={CAD_STEEL} /></>
        : <><circle cx={x + 12} cy={y + 26} r="13" fill="#16283f" stroke={CAD_STEEL} strokeWidth="1.6" /><circle cx={x + 12} cy={y + 26} r="4" fill={CAD_STEEL} /></>}
      <CadText x={x + 12} y={y + 68} size={7.8} fill={CAD_STEEL}>{label}</CadText>
    </g>
  );
  return (
    <CadDiagramFrame
      id="pr18-brakes" testId="cad-brakes-abs" height={620}
      title="HAMULCE I ABS" right="1999 · 3 KANAŁY"
      sub="TAHOE/YUKON/SUBURBAN 1999 · C/K 1995: ABS 4 KOŁA · SM 1999"
      ariaLabel="Hamulce 1999: pompa hamulcowa ze wspomaganiem podciśnieniowym albo Hydro-Boost, EHCU czyli EBCM z modulatorem BPMV po lewej stronie komory silnika, trzy kanały ABS z czujnikami lewy przód, prawy przód i tył wspólny, z przodu tarcze, z tyłu bębny, JF9 tarcze także z tyłu. Płyn DOT-3, Hydro-Boost zasilany płynem wspomagania."
      legend={[
        { swatch: 'amber', label: 'DROGA PŁYNU' },
        { swatch: 'steel', label: 'CZUJNIKI ABS' },
        { swatch: 'dashed', label: 'ZAWÓR ZESPOLONY' },
      ]}
      caption={<>Nie mieszaj płynu wspomagania z hamulcowym (SM 1999). Po wymianie EBCM lub rozmiaru opon — kalibracja rozmiaru opon skanerem. RWAL 1988–1994: sprawdź w swoim manualu. Źródło: GM Service Manual 1999 Tahoe 4WD (Brakes/ABS), instrukcja 1995 C/K.</>}
      table={<CadCodeTable heading="Oznaczenia układu i zaworu zespolonego" rows={[
        { code: '1', label: 'pompa hamulcowa + wspomaganie podciśnieniowe albo Hydro-Boost (zasilany płynem wspomagania kierownicy); wg RPO: podciśnieniowe JB5/JB6/JB7/Z56, Hydro-Boost JD5/JD6/JD7/JB8/JF9' },
        { code: '2', label: 'EHCU = EBCM + modulator BPMV — lewa strona komory silnika, przy pompie hamulcowej / lewym nadkolu' },
        { code: '3', label: '3 kanały ABS, 3 czujniki prędkości: lewy przód · prawy przód · tył (wspólny); lampka ABS bursztynowa, BRAKE czerwona' },
        { code: '4', label: 'przód tarcze / tył bębny; tarcza 295×31,8 mm (JB5/JD5/JB6/JD6) lub 319×32,1 mm (JB7/JD7/JB8/Z56); JF9: 353,4×36,6 mm i tarcze także z tyłu' },
        { code: 'Zawór: dozująca', label: 'sekcja dozująca ogranicza ciśnienie na przednie tarcze, aż pokona sprężyny szczęk tylnych; poniżej 200 kPa (30 psi) bez ograniczenia' },
        { code: 'Zawór: przełącznik', label: 'przełącznik różnicowy zapala czerwoną BRAKE przy awarii obwodu; zostaje „zatrzaśnięty”' },
        { code: 'Zawór: gaszenie', label: 'napraw usterkę, potem wciśnij pedał tak, by uzyskać ok. 3100 kPa (450 psi) w przewodach' },
        { code: 'Zawór: proporcja', label: 'proporcjonowanie ogranicza ciśnienie na tył (mniej blokowania przy lekkim tyle); awaria przodu — obejście daje tyłowi pełne ciśnienie' },
        { code: 'Płyn hamulcowy', label: 'Delco Supreme 11 GM 12377967 lub DOT-3, tylko z zamkniętego pojemnika' },
        { code: 'Hydro-Boost', label: 'płyn wspomagania kierownicy — NIGDY płyn hamulcowy' },
      ]} />}
    >
      <g>
        {/* wspomaganie + pompa */}
        <circle cx="52" cy="116" r="34" fill={CAD_SURFACE} fillOpacity="0.85" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
        <circle cx="52" cy="116" r="22" fill="none" stroke={CAD_STEEL} strokeOpacity="0.55" />
        <rect x="86" y="104" width="34" height="24" rx="3" fill="#0a1830" stroke="#c7d6ea" strokeWidth="1.4" />
        <rect x="92" y="84" width="22" height="20" rx="2" fill="#16283f" stroke={CAD_STEEL} />
        <CadText x={68} y={166} size={8.4}>WSPOMAGANIE + POMPA</CadText>
        <Num x={24} y={86} n={1} />
        {arrow(120, 116, 140, 116, CAD_AMBER)}
        {/* EHCU */}
        <rect x="142" y="82" width="92" height="68" rx="4" fill="#0a1830" stroke={CAD_AMBER} strokeWidth="1.7" />
        <CadText x={188} y={108} size={11} fill={CAD_AMBER}>EHCU</CadText>
        <CadText x={188} y={126} size={7.8} fill={CAD_STEEL} weight={400}>EBCM + BPMV</CadText>
        <CadText x={188} y={166} size={8.4}>MODULATOR ABS</CadText>
        <Num x={142} y={82} n={2} />
        {/* zawór zespolony — funkcje w tabeli */}
        <Block x={254} y={82} w={130} h={68} code="ZAWÓR ZESPOLONY" sub="funkcje w tabeli ↓" dashed />
        <path d="M 234 116 L 252 116" stroke={CAD_STEEL} strokeDasharray="4 3" strokeWidth="1.5" />
        {/* auto z góry + koła */}
        <path d="M 108 216 L 292 216 L 306 262 L 306 470 L 292 500 L 108 500 L 94 470 L 94 262 Z"
          fill={CAD_SURFACE} fillOpacity="0.45" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" strokeLinejoin="round" />
        <polygon points="232,246 222,260 242,260" fill={CAD_AMBER} />
        <CadText x={232} y={240} size={9} fill={CAD_AMBER}>PRZÓD</CadText>
        {wheel(76, 248, true, 'TARCZA')}
        {wheel(300, 248, true, 'TARCZA')}
        {wheel(76, 420, false, 'BĘBEN')}
        {wheel(300, 420, false, 'BĘBEN')}
        <CadText x={200} y={492} size={7.8} fill={CAD_STEEL}>JF9: TARCZE TAKŻE Z TYŁU</CadText>
        {/* 3 kanały: LP, PP, tył wspólny */}
        <path d="M 172 150 L 172 196 L 112 196 L 112 246" fill="none" stroke={CAD_AMBER} strokeWidth="2.2" />
        <path d="M 204 150 L 204 182 L 288 182 L 288 246" fill="none" stroke={CAD_AMBER} strokeWidth="2.2" />
        <path d="M 188 150 L 188 380 L 112 380 L 112 418" fill="none" stroke={CAD_AMBER} strokeWidth="2.2" />
        <path d="M 188 380 L 288 380 L 288 418" fill="none" stroke={CAD_AMBER} strokeWidth="2.2" />
        <circle cx="188" cy="380" r="4" fill={CAD_AMBER} />
        <Num x={188} y={330} n={3} />
        <CadText x={200} y={362} size={8.6}>3 KANAŁY: LP · PP · TYŁ</CadText>
        {/* czujniki */}
        {[[112, 274], [288, 274], [200, 446]].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="5" fill="#0a1830" stroke={CAD_STEEL} strokeWidth="1.6" />
            <circle cx={x} cy={y} r="1.8" fill={CAD_STEEL} />
          </g>
        ))}
        <CadText x={200} y={470} size={7.8} fill={CAD_STEEL}>CZUJNIK TYŁ (WSPÓLNY)</CadText>
        <Num x={330} y={248} n={4} />
        {/* pas płynów */}
        <rect x="16" y="522" width="368" height="30" rx="4" fill="#0c1b30" stroke={CAD_AMBER} strokeWidth="1.2" />
        <CadText x={200} y={541} size={9.5} fill={CAD_AMBER}>HAMULCE: DOT-3 · HYDRO-BOOST: WSPOMAGANIE</CadText>
      </g>
    </CadDiagramFrame>
  );
}

/* ===== 5. Układ paliwowy 1996+ — pompa w zbiorniku → filtr → regulator
   → wtrysk, powrót osobnym przewodem; skala ciśnień (SM 1996/1999).
   Rezerwa z czujnika ciśnienia oleju: tylko 1996 (etap 14). ===== */

export function FuelDiagram() {
  // skala 0–600 kPa na x 56..356
  const sx = (kpa: number) => 56 + (kpa / 600) * 300;
  const band = (y: number, from: number, to: number, color: string, label: string) => (
    <g key={label}>
      <rect x={sx(from)} y={y} width={sx(to) - sx(from)} height="13" rx="2" fill={color} fillOpacity="0.85" />
      <CadText x={sx(from) - 8} y={y + 10} size={8.4} fill={CAD_INK} anchor="end">{`${label} ${from}–${to}`}</CadText>
    </g>
  );
  return (
    <CadDiagramFrame
      id="pr18-fuel" testId="cad-fuel" height={660}
      title="UKŁAD PALIWOWY" right="1996–2000 CSFI/SFI"
      sub="DROGA PALIWA + CIŚNIENIA · SM 1996 C/K · SM 1999 TAHOE"
      ariaLabel="Układ paliwowy 1996 plus: pompa w zbiorniku z pulsatorem i zaworem zwrotnym, filtr liniowy ze strzałką przepływu, regulator ciśnienia, wtrysk CSFI z przewodami do zaworków poppet albo SFI 7.4 z osobnymi wtryskiwaczami, powrót do zbiornika. Ciśnienia zapłon ON: CSFI 415 do 455 kPa, SFI 385 do 430, trzymanie CSFI 379 do 413, poniżej 300 auto praktycznie nie jedzie, nigdy powyżej 517 kPa."
      legend={[
        { swatch: 'amber', label: 'ZASILANIE' },
        { swatch: 'dashed', label: 'POWRÓT' },
        { swatch: 'steel', label: 'SKALA kPa' },
      ]}
      caption={<>Układ jest pod ciśnieniem także po wyłączeniu silnika. Po pracy test szczelności: zapłon ON 2 s, OFF 10 s, znowu ON — i obejrzyj złącza. TBI 1988–1995 ma inne wartości — sprawdź w swoim manualu. Rezerwa pompy z czujnika ciśnienia oleju występuje tylko w 1996 (SM 1996); w 1999 jej nie ma. Źródło: GM Service Manual 1996 C/K i 1999 Tahoe (Engine Controls), instrukcje 1995 i 1999.</>}
      table={<CadCodeTable heading="Oznaczenia drogi paliwa i ciśnienia" rows={[
        { code: '1', label: 'pompa w zbiorniku + pulsator; zawór zwrotny w zbiorniku trzyma ciśnienie po wyłączeniu pompy' },
        { code: '2', label: 'filtr liniowy — strzałka kierunku przepływu! nakrętki 27 N·m (20 lb·ft); GF626 co 48 000 km (30 000 mil) (OM99)' },
        { code: '3', label: 'regulator ciśnienia — utrzymuje ciśnienie; nieszczelny regulator = spadek ciśnienia po wyłączeniu pompy' },
        { code: '4', label: 'wtrysk: CSFI centralna jednostka + przewody do zaworków (poppet) · SFI 7.4 osobne wtryskiwacze' },
        { code: '5', label: 'powrót do zbiornika — nadmiar paliwa wraca osobnym przewodem' },
        { code: 'CSFI ON', label: '415–455 kPa (60–66 psi) przy zapłonie ON, silnik stoi' },
        { code: 'SFI 7.4 ON', label: '385–430 kPa (56–62 psi) — SM 1996' },
        { code: 'Trzymanie', label: 'CSFI 379–413 kPa (55–60 psi) po wyłączeniu pompy (SM 1999)' },
        { code: '< 300 kPa', label: 'poniżej 300 kPa (44 psi) na biegu jałowym — auto praktycznie nie jedzie' },
        { code: 'MAX 517 kPa', label: 'nigdy powyżej 517 kPa (75 psi) — można uszkodzić układ' },
        { code: 'Sterowanie', label: 'kluczyk ON: VCM włącza przekaźnik pompy na 2 s' },
        { code: 'Rezerwa 1996', label: 'tylko 1996: czujnik ciśnienia oleju włącza pompę przy ok. 28 kPa (4 psi) — zepsuty przekaźnik = długie kręcenie' },
      ]} />}
    >
      <g>
        {/* zbiornik z pompą */}
        <rect x="20" y="330" width="104" height="104" rx="6" fill={CAD_SURFACE} fillOpacity="0.7" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
        <path d="M 20 386 L 124 386 L 124 434 L 20 434 Z" fill="#1d3357" fillOpacity="0.8" />
        <line x1="20" y1="386" x2="124" y2="386" stroke={CAD_AMBER} strokeWidth="1.4" strokeDasharray="7 3 1.5 3" />
        <rect x="58" y="318" width="28" height="12" rx="2" fill="#16283f" stroke={CAD_STEEL} />
        <rect x="64" y="330" width="16" height="76" fill="#0a1830" stroke={CAD_STEEL} strokeWidth="1.3" />
        <circle cx="72" cy="396" r="11" fill="#16283f" stroke={CAD_AMBER} strokeWidth="1.5" />
        <CadText x={72} y={400} size={8} fill={CAD_AMBER}>P</CadText>
        <CadText x={72} y={452} size={8.4}>ZBIORNIK + POMPA</CadText>
        <CadText x={72} y={466} size={7.6} fill={CAD_STEEL} weight={400}>pulsator · zawór zwrotny</CadText>
        <Num x={34} y={344} n={1} />
        {/* przewód zasilający do filtra */}
        <path d="M 96 330 L 96 300 L 150 300" fill="none" stroke={CAD_AMBER} strokeWidth="2.6" />
        {/* filtr liniowy */}
        <rect x="152" y="282" width="58" height="36" rx="10" fill="#0a1830" stroke="#c7d6ea" strokeWidth="1.5" />
        {arrow(164, 300, 196, 300, CAD_AMBER)}
        <CadText x={181} y={336} size={8.4}>FILTR GF626</CadText>
        <CadText x={181} y={350} size={7.6} fill={CAD_STEEL} weight={400}>strzałka przepływu</CadText>
        <Num x={152} y={282} n={2} />
        {/* do regulatora i wtrysku */}
        <path d="M 210 300 L 262 300 L 262 196" fill="none" stroke={CAD_AMBER} strokeWidth="2.6" />
        {/* silnik / kolektor z CSFI */}
        <polygon points="252,196 318,216 384,196 384,300 252,300" fill={CAD_SURFACE} fillOpacity="0.65" stroke="rgba(255,255,255,0.32)" strokeWidth="1.3" strokeLinejoin="round" />
        <rect x="296" y="150" width="44" height="34" rx="4" fill="#0a1830" stroke={CAD_AMBER} strokeWidth="1.6" />
        <CadText x={318} y={171} size={9.5} fill={CAD_AMBER}>CSFI</CadText>
        {[268, 292, 344, 368].map(x => (
          <g key={x}>
            <path d={`M 318 184 L ${x} 238`} stroke={CAD_STEEL} strokeWidth="1.6" />
            <circle cx={x} cy="242" r="5" fill="#16283f" stroke={CAD_STEEL} />
          </g>
        ))}
        <CadText x={318} y={272} size={8.2}>PRZEWODY DO POPPET</CadText>
        <CadText x={318} y={286} size={7.6} fill={CAD_STEEL} weight={400}>SFI 7.4: osobne wtryskiwacze</CadText>
        <Num x={384} y={196} n={4} />
        {/* regulator */}
        <circle cx="262" cy="168" r="16" fill="#0a1830" stroke="#c7d6ea" strokeWidth="1.5" />
        <path d="M 252 168 L 272 168" stroke={CAD_AMBER} strokeWidth="2" />
        <CadText x={262} y={140} size={8.4}>REGULATOR</CadText>
        <Num x={236} y={188} n={3} />
        <path d="M 262 184 L 262 196 M 278 162 L 296 162" stroke={CAD_AMBER} strokeWidth="2" fill="none" />
        {/* powrót */}
        <path d="M 262 152 L 150 152 L 110 152 L 110 316" fill="none" stroke={CAD_STEEL} strokeWidth="1.8" strokeDasharray="5 3" />
        {arrow(110, 300, 110, 316)}
        <CadText x={176} y={140} size={8.4} fill={CAD_STEEL}>POWRÓT</CadText>
        <Num x={150} y={152} n={5} />
        {/* skala ciśnień */}
        <CadText x={16} y={502} size={10} fill={CAD_AMBER} anchor="start">CIŚNIENIE (ZAPŁON ON) [kPa]</CadText>
        {band(514, 415, 455, CAD_AMBER, 'CSFI')}
        {band(534, 385, 430, CAD_STEEL, 'SFI')}
        <g>
          <rect x={sx(379)} y="554" width={sx(413) - sx(379)} height="13" rx="2" fill="none" stroke={CAD_INK} strokeWidth="1.4" />
          <CadText x={sx(379) - 8} y={564} size={8.4} fill={CAD_INK} anchor="end">TRZYM. 379–413</CadText>
        </g>
        <line x1={sx(300)} y1="508" x2={sx(300)} y2="574" stroke={CAD_STEEL} strokeDasharray="4 3" />
        <CadText x={sx(300)} y={590} size={8} fill={CAD_STEEL}>300 min</CadText>
        <line x1={sx(517)} y1="508" x2={sx(517)} y2="574" stroke={CAD_AMBER} strokeWidth="1.8" />
        <CadText x={sx(517)} y={590} size={8} fill={CAD_AMBER}>517 MAX</CadText>
        {[0, 200, 400, 600].map(v => (
          <g key={v}>
            <line x1={sx(v)} y1="574" x2={sx(v)} y2="580" stroke={CAD_STEEL} />
            <CadText x={sx(v)} y={590} size={7.6} fill={CAD_STEEL}>{v}</CadText>
          </g>
        ))}
      </g>
    </CadDiagramFrame>
  );
}

/* ===== 6. Uszczelki kolektora Vortec 5.0/5.7 — przekrój poprzeczny,
   ścieg na bloku, etapy dokręcania 3 → 12 → 15 N·m (SM 1996).
   Mapy kolejności śrub 1–8 manual w tym ujęciu nie rysujemy. ===== */

export function IntakeGasketDiagram() {
  return (
    <CadDiagramFrame
      id="pr18-intake" testId="cad-intake-gaskets" height={560}
      title="USZCZELKI KOLEKTORA VORTEC" right="5.0 / 5.7 · 1996–2000"
      sub="PRZEKRÓJ POPRZECZNY · PROCEDURA SM 1996 C/K"
      ariaLabel="Uszczelki kolektora dolnego Vortec 5.0 i 5.7: przekrój z kolektorem dolnym, głowicą lewą i prawą, uszczelkami na głowicach, ściegiem uszczelniacza 5 milimetrów na bloku z przodu i z tyłu zachodzącym 13 milimetrów na uszczelki, klej 4 milimetry na końcach uszczelek, kołki ustalające, montaż na mokro, klej do gwintów na śrubach i dokręcanie w kolejności 1 do 8 etapami 3, 12 i 15 niutonometrów."
      legend={[
        { swatch: 'amber', label: 'USZCZELKA / ŚCIEG' },
        { swatch: 'steel', label: 'GŁOWICE / BLOK' },
        { swatch: 'box', label: 'KOLEKTOR DOLNY' },
      ]}
      caption={<>Zła kolejność dokręcania może zdeformować współosiowość gniazd łożysk wału (ostrzeżenie SM 1996). Momenty i środki sprawdź w manualu dla swojego rocznika. Źródło: GM Service Manual 1996 C/K — Intake Manifold Replacement 5.0L/5.7L.</>}
      table={<CadCodeTable heading="Kolejność montażu (SM 1996)" rows={[
        { code: '1', label: 'klej na uszczelkę — łatka 4 mm kleju GM 12346141 na końcach uszczelki kolektora dolnego' },
        { code: '2', label: 'kołki ustalające — załóż uszczelki na kołkach ustalających' },
        { code: '3', label: 'uszczelniacz na bloku — ścieg 5 mm z przodu i z tyłu bloku, zachodzący 13 mm na każdą uszczelkę' },
        { code: '4', label: 'montuj na mokro — kolektor zakładaj, póki uszczelniacz jest mokry' },
        { code: '5', label: 'śruby — klej do gwintów GM 12345382 na śruby kolektora dolnego' },
        { code: '6', label: 'dokręcanie — kolejność 1–8: najpierw 3 N·m, potem 12 N·m, na końcu 15 N·m' },
      ]} />}
    >
      <g>
        {/* głowice L/P */}
        <polygon points="36,196 150,150 176,196 120,300 52,300" fill="#16283f" stroke="rgba(255,255,255,0.35)" strokeWidth="1.4" strokeLinejoin="round" />
        <polygon points="364,196 250,150 224,196 280,300 348,300" fill="#16283f" stroke="rgba(255,255,255,0.35)" strokeWidth="1.4" strokeLinejoin="round" />
        <CadText x={80} y={264} size={9.5}>GŁOWICA L</CadText>
        <CadText x={320} y={264} size={9.5}>GŁOWICA P</CadText>
        {/* blok / dolina */}
        <polygon points="120,300 176,196 224,196 280,300 280,344 120,344" fill={CAD_SURFACE} fillOpacity="0.85" stroke="rgba(255,255,255,0.32)" strokeWidth="1.4" strokeLinejoin="round" />
        <CadText x={200} y={326} size={9.5}>BLOK</CadText>
        <CadText x={200} y={362} size={8.2} fill={CAD_STEEL}>PRZÓD / TYŁ BLOKU: ŚCIEG 5 mm</CadText>
        {/* uszczelki na głowicach */}
        <path d="M 128 176 L 172 150" stroke={CAD_AMBER} strokeWidth="5" strokeLinecap="round" />
        <path d="M 272 176 L 228 150" stroke={CAD_AMBER} strokeWidth="5" strokeLinecap="round" />
        <CadText x={72} y={150} size={8.2} fill={CAD_AMBER}>USZCZELKA</CadText>
        <CadText x={328} y={150} size={8.2} fill={CAD_AMBER}>USZCZELKA</CadText>
        {/* ścieg na bloku (przód/tył — w przekroju zaznaczony w dolinie) */}
        <path d="M 176 200 L 224 200" stroke={CAD_AMBER} strokeWidth="5" strokeLinecap="round" strokeDasharray="1 7" />
        <Num x={200} y={222} n={3} />
        {/* kolektor dolny */}
        <path d="M 124 168 L 168 118 L 232 118 L 276 168 L 244 188 L 156 188 Z"
          fill="#0a1830" stroke="#c7d6ea" strokeWidth="1.6" strokeLinejoin="round" />
        <rect x="178" y="92" width="44" height="26" rx="3" fill="#16283f" stroke={CAD_STEEL} />
        <CadText x={200} y={152} size={9.5}>KOLEKTOR DOLNY</CadText>
        <CadText x={200} y={84} size={8} fill={CAD_STEEL}>MONTAŻ NA MOKRO (4)</CadText>
        {/* śruby kolektora (przekrój: po jednej na stronę) */}
        {[148, 252].map(x => (
          <g key={x}>
            <rect x={x - 7} y="132" width="14" height="10" rx="2" fill="#16283f" stroke={CAD_STEEL} />
            <line x1={x} y1="142" x2={x} y2="182" stroke={CAD_STEEL} strokeWidth="3" />
          </g>
        ))}
        <Num x={118} y={132} n={5} />
        {/* kołki ustalające + klej na końcach */}
        <circle cx="140" cy="188" r="4" fill={CAD_AMBER} />
        <circle cx="260" cy="188" r="4" fill={CAD_AMBER} />
        <Num x={140} y={210} n={2} />
        <Num x={260} y={210} n={1} />
        <CadText x={140} y={234} size={7.6} fill={CAD_STEEL}>KOŁEK</CadText>
        <CadText x={260} y={234} size={7.6} fill={CAD_STEEL}>KLEJ 4 mm</CadText>
        {/* etapy dokręcania */}
        <CadText x={16} y={404} size={10} fill={CAD_AMBER} anchor="start">DOKRĘCANIE 1–8 · 3 ETAPY (6)</CadText>
        {['3 N·m', '12 N·m', '15 N·m'].map((v, i) => (
          <g key={v}>
            <rect x={16 + i * 126} y="416" width="116" height="44" rx="4" fill="#0a1830"
              stroke={i === 2 ? CAD_AMBER : 'rgba(255,255,255,0.4)'} strokeWidth={i === 2 ? 1.7 : 1.2} />
            <CadText x={74 + i * 126} y={444} size={13} fill={i === 2 ? CAD_AMBER : CAD_INK}>{v}</CadText>
            {i < 2 && arrow(134 + i * 126, 438, 140 + i * 126, 438, CAD_AMBER)}
          </g>
        ))}
        <CadText x={200} y={486} size={8.4} fill={CAD_STEEL}>ŚCIEG ZACHODZI 13 mm NA USZCZELKI</CadText>
      </g>
    </CadDiagramFrame>
  );
}

/* ===== 7. Punkty masy 1996 — widok komory silnika z góry, przód u góry,
   kierowca z lewej (LHD). Pełna mapa 1996/1999 w tabeli niżej na stronie. ===== */

export function GroundsDiagram() {
  const ground = (x: number, y: number, code: string, dx = 0) => (
    <g key={code}>
      <circle cx={x} cy={y} r="11" fill="#0a1830" stroke={CAD_GROUND} strokeWidth="1.7" />
      <path d={`M ${x - 6} ${y - 2} L ${x + 6} ${y - 2} M ${x - 4} ${y + 2} L ${x + 4} ${y + 2} M ${x - 2} ${y + 6} L ${x + 2} ${y + 6}`}
        stroke={CAD_GROUND} strokeWidth="1.6" />
      <CadText x={x + dx} y={y - 16} size={9.5} fill={CAD_GROUND}>{code}</CadText>
    </g>
  );
  return (
    <CadDiagramFrame
      id="pr18-grounds" testId="cad-grounds-1996" height={580}
      title="PUNKTY MASY — KOMORA SILNIKA" right="1996 · C/K"
      sub="WIDOK Z GÓRY · PRZÓD U GÓRY · LHD · SM 1996 C/K"
      ariaLabel="Punkty masy 1996, widok komory silnika z góry, przód u góry, kierowca z lewej: G101 na blasze przy prawym przednim nadkolu, G112 prawy przód komory pod lampką, G102 i G105 benzyna na prawym przodzie bloku, diesel G102 lewy przód kolektora i G105 prawa góra głowicy, G106 diesel masa lewego akumulatora do silnika, skrzynka bezpieczników lewy tył komory na błotniku."
      legend={[
        { swatch: 'ground', label: 'PUNKT MASY' },
        { swatch: 'box', label: 'SKRZYNKA BEZP.' },
        { swatch: 'steel', label: 'L / P (LHD)' },
      ]}
      caption={<>Dodatkowe linki masowe łączą ramę/nadwozie z silnikiem i skrzynią — zawsze podłącz wszystkie (SM 1996). GM: nie stosuj podkładek zębatych pod masy nadwozia/ramy. Inne lata i nadwozia mogą mieć inne numery i miejsca — pełna mapa G100–G404 dla 1996 i 1999 osobno jest w tabeli niżej na tej stronie. Źródło: GM Service Manual 1996 C/K (Starting and Charging, Engine Cooling), biuletyn GM o podkładkach zębatych.</>}
      table={<CadCodeTable heading="Oznaczenia punktów masy (SM 1996)" rows={[
        { code: 'G101', label: 'blacha przy prawym przednim nadkolu' },
        { code: 'G102 benz.', label: 'prawy przód bloku, przy kole pasowym tłumika drgań' },
        { code: 'G105 benz.', label: 'prawy przód bloku' },
        { code: 'G102/G105 diesel', label: 'lewy przód kolektora dolotowego / prawa góra głowicy' },
        { code: 'G106 diesel', label: 'masa lewego akumulatora do silnika' },
        { code: 'G112', label: 'prawy przód komory silnika, pod lampką komory' },
        { code: 'Skrzynka bezp.', label: 'pod maską — lewy tył komory, na błotniku' },
        { code: 'Linki', label: 'rama/nadwozie ↔ silnik i skrzynia — podłącz wszystkie' },
      ]} />}
    >
      <g>
        <polygon points="200,64 190,78 210,78" fill={CAD_AMBER} />
        <CadText x={200} y={60} size={9.5} fill={CAD_AMBER}>PRZÓD</CadText>
        {/* obrys komory: błotniki, chłodnica, ściana grodziowa */}
        <rect x="52" y="88" width="296" height="380" rx="6" fill={CAD_SURFACE} fillOpacity="0.45" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
        <rect x="52" y="88" width="296" height="34" fill="#0a1830" stroke="rgba(255,255,255,0.25)" />
        <CadText x={200} y={110} size={8.6} fill={CAD_STEEL}>CHŁODNICA</CadText>
        <rect x="52" y="434" width="296" height="34" fill="#16283f" stroke="rgba(255,255,255,0.25)" />
        <CadText x={200} y={456} size={8.6} fill={CAD_STEEL}>ŚCIANA GRODZIOWA / KABINA</CadText>
        <rect x="52" y="122" width="34" height="312" fill="#0a1830" fillOpacity="0.7" stroke="rgba(255,255,255,0.18)" />
        <rect x="314" y="122" width="34" height="312" fill="#0a1830" fillOpacity="0.7" stroke="rgba(255,255,255,0.18)" />
        <CadText x={69} y={140} size={8} fill={CAD_STEEL}>L</CadText>
        <CadText x={331} y={140} size={8} fill={CAD_STEEL}>P</CadText>
        <CadText x={69} y={486} size={8} fill={CAD_STEEL}>KIEROWCA</CadText>
        <CadText x={331} y={486} size={8} fill={CAD_STEEL}>PASAŻER</CadText>
        {/* silnik */}
        <polygon points="140,190 200,214 260,190 272,380 128,380" fill="#10243e" fillOpacity="0.9" stroke="rgba(255,255,255,0.32)" strokeWidth="1.4" strokeLinejoin="round" />
        <rect x="176" y="226" width="48" height="90" rx="3" fill="#0a1830" stroke="rgba(255,255,255,0.22)" />
        <CadText x={200} y={276} size={10}>SILNIK</CadText>
        <circle cx="200" cy="176" r="17" fill="#16283f" stroke={CAD_STEEL} />
        <CadText x={200} y={180} size={7.6} fill={CAD_STEEL}>KOŁO</CadText>
        {/* skrzynka bezpieczników: lewy tył komory */}
        <rect x="92" y="382" width="58" height="42" rx="3" fill="#0a1830" stroke={CAD_AMBER} strokeWidth="1.5" />
        <CadText x={121} y={400} size={8} fill={CAD_AMBER}>SKRZYNKA</CadText>
        <CadText x={121} y={414} size={8} fill={CAD_AMBER}>BEZP.</CadText>
        {/* akumulator lewy (G106 diesel) */}
        <rect x="92" y="140" width="52" height="38" rx="3" fill="#0a1830" stroke={CAD_STEEL} strokeDasharray="5 3" />
        <CadText x={118} y={156} size={7.8} fill={CAD_STEEL}>AKUM. L</CadText>
        <CadText x={118} y={170} size={7.4} fill={CAD_STEEL} weight={400}>diesel</CadText>
        {/* punkty masy */}
        {ground(331, 196, 'G101')}
        {ground(300, 152, 'G112')}
        {ground(262, 196, 'G102/G105', 6)}
        {ground(118, 212, 'G106')}
        <CadText x={258} y={400} size={8.2} fill={CAD_STEEL}>BENZYNA: PRAWY PRZÓD BLOKU</CadText>
        <CadText x={258} y={418} size={8.2} fill={CAD_STEEL}>DIESEL: G102 L · G105 P</CadText>
        <line x1="200" y1="84" x2="200" y2="464" stroke={CAD_STEEL} strokeOpacity="0.3" strokeDasharray="7 3 1.5 3" />
      </g>
    </CadDiagramFrame>
  );
}

/* ===== 8. Tabela płynów 1995 vs 1999 — płyta porównawcza OM95/OM99;
   pozostałe płyny i zbiornik w tabeli pod rysunkiem. ===== */

export function FluidsDiagram() {
  const rows: [string, string, string][] = [
    ['OLEJ 5.7 + FILTR', '4,8 l', '4,8 l'],
    ['OLEJ 7.4 + FILTR', '6,5 l', '6,3 l'],
    ['CHŁODNICZY — TYP', '6038-M', 'DEX-COOL'],
    ['CHŁODNICZY 5.7', '16,5 l', '16,5 l (19*)'],
    ['CHŁODNICZY 7.4', '23,5 l', '23,5 l (26*)'],
  ];
  return (
    <CadDiagramFrame
      id="pr18-fluids" testId="cad-fluids" height={520}
      title="PŁYNY I POJEMNOŚCI" right="1995 vs 1999"
      sub="C/K 1995 (OM95) · SUBURBAN/TAHOE 1999 (OM99) · *TYLNA NAGRZ."
      ariaLabel="Tabela płynów 1995 kontra 1999: olej z filtrem 5.7 po 4,8 litra, 7.4 6,5 litra w 1995 i 6,3 w 1999, płyn chłodniczy 1995 etylenowy GM 6038-M, 1999 DEX-COOL, pojemności chłodzenia 5.7 16,5 litra, 7.4 23,5 litra, z tylną nagrzewnicą 19 i 26 litrów. Hamulce DOT-3, skrzynia DEXRON-III, mosty SAE 80W-90."
      legend={[
        { swatch: 'amber', label: '1999 (OM99)' },
        { swatch: 'steel', label: '1995 (OM95)' },
        { swatch: 'box', label: 'POJEMNOŚĆ [l]' },
      ]}
      caption={<>Pojemności to wartości z instrukcji — po wymianie zawsze sprawdź poziom bagnetem / na zbiorniczku. Inne lata sprawdź w swoim manualu. Źródło: instrukcje GM 1995 C/K 1500 i 1999 Suburban (Recommended Fluids).</>}
      table={<CadCodeTable heading="Pozostałe płyny i zbiornik (OM95 / OM99)" rows={[
        { code: 'Olej 1995', label: '4.3: 4,3 l · 5.0/5.7: 4,8 l · 6.5 D: 6,5 l · 7.4: 6,5 l (z filtrem)' },
        { code: 'Olej 1999', label: '5.7 L31: 4,8 l · 7.4 L29: 6,3 l (z filtrem)' },
        { code: 'Chłodniczy 1995', label: 'etylenowy 50/50 wg GM 6038-M; 5.7: 16,5 l · 7.4: 23,5 l · 6.5 D: 22,2 l' },
        { code: 'Chłodniczy 1999', label: 'DEX-COOL 50/50; 5.7: 16,5 l (19 l z tylną nagrzewnicą) · 7.4: 23,5 l (26 l)' },
        { code: 'Hamulce', label: '1995: DOT-3 GM 1052535 · 1999: DOT-3 GM 12377967' },
        { code: 'Wspomaganie', label: 'GM 1050017 (1999 także 1052884)' },
        { code: 'Skrzynia auto', label: 'DEXRON-III' },
        { code: 'Reduktor', label: '1995: DEXRON-III · 1999: ręczny DEXRON-III, automatyczny GM 12378396' },
        { code: 'Mosty', label: 'SAE 80W-90 GM 1052271; 1999 szpera (locking): tylko 1052271, bez modyfikatora tarcia' },
        { code: 'Sprzęgło hydr.', label: '1995: GM 12345347' },
        { code: 'Spryskiwacz', label: 'Optikleen GM 1051515 (1995 i 1999)' },
        { code: 'Zbiornik paliwa', label: '1995 pickup: krótka paka 98 l · długa 128 l; 1999: Utility 113 l · Suburban benzyna 167 l / diesel 159 l' },
      ]} />}
    >
      <g>
        {/* nagłówek płyty */}
        <rect x="16" y="72" width="368" height="34" fill="#0c1b30" stroke="rgba(255,255,255,0.25)" />
        <CadText x={96} y={94} size={9.5} fill={CAD_STEEL}>POZYCJA</CadText>
        <CadText x={224} y={94} size={11} fill={CAD_INK}>1995</CadText>
        <CadText x={324} y={94} size={11} fill={CAD_AMBER}>1999</CadText>
        <line x1="176" y1="72" x2="176" y2="366" stroke="rgba(255,255,255,0.18)" />
        <line x1="276" y1="72" x2="276" y2="366" stroke="rgba(255,255,255,0.18)" />
        {rows.map(([label, v95, v99], i) => {
          const y = 106 + i * 52;
          return (
            <g key={label}>
              <rect x="16" y={y} width="368" height="52" fill={i % 2 ? '#0a1830' : CAD_SURFACE} fillOpacity={i % 2 ? 0.65 : 0.5}
                stroke="rgba(255,255,255,0.14)" />
              <CadText x={96} y={y + 31} size={label.length > 16 ? 8.2 : 9}>{label}</CadText>
              <CadText x={226} y={y + 32} size={12.5}>{v95}</CadText>
              <CadText x={330} y={y + 32} size={12.5} fill={CAD_AMBER}>{v99}</CadText>
            </g>
          );
        })}
        {/* kody pozostałych płynów */}
        <Block x={16} y={380} w={86} h={46} code="DOT-3" sub="hamulce" />
        <Block x={110} y={380} w={86} h={46} code="DEXRON-III" sub="skrzynia auto" />
        <Block x={204} y={380} w={86} h={46} code="80W-90" sub="mosty" />
        <Block x={298} y={380} w={86} h={46} code="12378396" sub="reduktor auto 99" amber />
      </g>
    </CadDiagramFrame>
  );
}

/** Mapa: stary plik SVG -> nowy rysunek CAD (etap 18). Po tym etapie
    wszystkie schematy z diagramem mają rysunek CAD (PR17 + PR18). */
export const PR18_DIAGRAMS: Record<string, ComponentType> = {
  '/schematy/chlodzenie-benzyna-1996.svg': CoolingDiagram,
  '/schematy/4l60e-atf-filtr-kroki.svg': AtfDiagram,
  '/schematy/zawieszenie-przod-c-k.svg': SuspensionDiagram,
  '/schematy/hamulce-abs-uklad.svg': BrakesDiagram,
  '/schematy/paliwo-uklad-cisnienie.svg': FuelDiagram,
  '/schematy/vortec-uszczelki-kolektora.svg': IntakeGasketDiagram,
  '/schematy/masy-punkty-1996.svg': GroundsDiagram,
  '/schematy/plyny-tabela-1995-1999.svg': FluidsDiagram,
};
