import type { ComponentType } from 'react';
import CadDiagramFrame, { CadCodeTable, CadText, CAD_AMBER, CAD_GROUND, CAD_INK, CAD_STEEL, CAD_SURFACE } from './CadDiagramFrame';
import { FUSE_TABLES } from '@/lib/fuses.mjs';

/**
 * Etap 17 — przebudowa 8 schematów elektrycznych wysokiego ryzyka na
 * rysunki CAD (rama: CadDiagramFrame, standard PR16). ZERO zmian danych:
 * numery/litery pinów, gniazda, amperaż, kolejność zapłonu, numeracja
 * cylindrów, kierunki widoku i źródła GM przeniesione 1:1 ze starych
 * SVG w public/schematy/, src/lib/schematics.ts i src/lib/fuses.mjs.
 * Na rysunku tylko krótkie kody mono; pełne opisy w tabeli pod rysunkiem
 * oraz w istniejących tabelach strony (FuseTable, ElectricalTables).
 */

const fuseRows = (id: string) => FUSE_TABLES.find(t => t.id === id)?.rows ?? [];

/* ===== 1. ALDL 12-pin — widok od czoła, układ 1:1 ze starego SVG:
   rząd górny F E D C B A, rząd dolny G H J K L M (bez litery I). ===== */

const ALDL_TOP = ['F', 'E', 'D', 'C', 'B', 'A'];
const ALDL_BOTTOM = ['G', 'H', 'J', 'K', 'L', 'M'];
const ALDL_ACTIVE: Record<string, string> = {
  A: 'masa',
  B: 'wejście diagnostyczne ECM',
  E: 'dane szeregowe 160 baud',
  M: 'dane szeregowe 8192 baud',
};

function PinSocket({ x, y, code, active }: { x: number; y: number; code: string; active: boolean }) {
  return (
    <g>
      <rect x={x - 19} y={y - 19} width="38" height="38" rx="4" fill="#0a1830"
        stroke={active ? CAD_AMBER : 'rgba(255,255,255,0.28)'} strokeWidth={active ? 1.8 : 1} />
      {/* tulejka styku */}
      <circle cx={x} cy={y - 4} r="7.5" fill={active ? CAD_AMBER : '#16283f'} stroke={active ? '#ffe1ae' : CAD_STEEL} strokeWidth="1.2" />
      <circle cx={x} cy={y - 4} r="3" fill="#060f1e" />
      <CadText x={x} y={y + 15} size={11} fill={active ? CAD_AMBER : CAD_STEEL}>{code}</CadText>
    </g>
  );
}

export function AldlDiagram() {
  const xs = [62, 117, 172, 227, 282, 337];
  return (
    <CadDiagramFrame
      id="pr17-aldl" testId="cad-aldl" height={340}
      title="ZŁĄCZE ALDL 12-PIN" right="1988–1995 · OBD-I"
      sub="WIDOK OD CZOŁA GNIAZDA · POD DESKĄ · ŹRÓDŁO: ALDL (WIKIPEDIA)"
      ariaLabel="Złącze ALDL 12-pin, widok od czoła: rząd górny F E D C B A, rząd dolny G H J K L M. Aktywne: A masa, B wejście diagnostyczne, E dane 160 baud, M dane 8192 baud. Zworka A–B włącza tryb diagnostyczny."
      legend={[
        { swatch: 'amber', label: 'PIN AKTYWNY' },
        { swatch: 'box', label: 'PIN WG MODELU' },
        { swatch: 'amber', label: 'ZWORKA A–B' },
      ]}
      caption={<>Zwarcie A–B (spinacz/zworka) przy zapłonie ON i wyłączonym silniku: lampka SES miga kody, najpierw kod <span className="font-mono tabular-nums">12</span> (3×) = tryb diagnostyczny, potem zapisane kody, każdy 3×. Po odczycie zapłon OFF i zdejmij zworkę. W 12-pinowym ALDL nie ma zasilania +12 V. Pozostałe piny: przypisanie zależy od modelu i rocznika (dane, ABS itd.) — wg FSM. Źródło: Wikipedia „ALDL”; ChevyTalk FAQ i FCAR (źródła wtórne — potwierdź w FSM rocznika).</>}
      table={<CadCodeTable heading="Oznaczenia pinów ALDL" rows={[
        ...Object.entries(ALDL_ACTIVE).map(([code, label]) => ({ code, label })),
        { code: 'C D F G H J K L', label: 'funkcje zależne od modelu i rocznika — nie zakładaj jednego pinoutu' },
      ]} />}
    >
      {/* korpus: prostokąt z wypustem/kluczem u góry (orientacja jak stary rysunek) */}
      <g>
        <rect x="30" y="86" width="340" height="150" rx="8" fill={CAD_SURFACE} fillOpacity="0.72" stroke="rgba(255,255,255,0.4)" strokeWidth="1.6" />
        <rect x="30" y="86" width="340" height="150" rx="8" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="5" strokeOpacity="0.35" />
        <path d="M 168 86 L 168 70 L 232 70 L 232 86" fill={CAD_SURFACE} stroke="rgba(255,255,255,0.4)" strokeWidth="1.6" />
        <CadText x={200} y={64} size={8.6} fill={CAD_STEEL}>KLUCZ / WYPUST KORPUSU</CadText>
        <line x1="30" y1="161" x2="370" y2="161" stroke={CAD_STEEL} strokeOpacity="0.35" strokeDasharray="6 3 1.5 3" />
        {ALDL_TOP.map((code, i) => <PinSocket key={code} x={xs[i]} y={124} code={code} active={code in ALDL_ACTIVE} />)}
        {ALDL_BOTTOM.map((code, i) => <PinSocket key={code} x={xs[i]} y={198} code={code} active={code in ALDL_ACTIVE} />)}
        {/* zworka A–B: łuk nad pinami B i A (prawa strona rzędu górnego) */}
        <path d="M 282 100 L 282 82 L 337 82 L 337 100" fill="none" stroke={CAD_AMBER} strokeWidth="2.6" />
        <circle cx="282" cy="100" r="3.4" fill={CAD_AMBER} />
        <circle cx="337" cy="100" r="3.4" fill={CAD_AMBER} />
        <CadText x={309} y={76} size={9} fill={CAD_AMBER}>A–B</CadText>
        <CadText x={200} y={258} size={9} fill={CAD_STEEL}>RZĄD GÓRNY F–A · RZĄD DOLNY G–M (BEZ I)</CadText>
      </g>
    </CadDiagramFrame>
  );
}

/* ===== 2. OBD-II DLC 16-pin — trapez SAE J1962, widok od czoła,
   rząd górny 1–8, dolny 9–16 (1:1 ze starego SVG). ===== */

const OBD_ACTIVE: Record<number, string> = {
  2: 'J1850 VPW (GM Class 2) — dane OBD-II',
  4: 'masa podwozia',
  5: 'masa sygnałowa',
  16: '+12 V akumulator (stałe)',
};

export function Obd2Diagram() {
  const xs = [58, 99, 140, 181, 222, 263, 304, 345];
  const pin = (n: number, x: number, y: number) => {
    const active = n in OBD_ACTIVE;
    return (
      <g key={n}>
        <rect x={x - 16} y={y - 17} width="32" height="34" rx="3" fill="#0a1830"
          stroke={active ? CAD_AMBER : 'rgba(255,255,255,0.28)'} strokeWidth={active ? 1.8 : 1} />
        <circle cx={x} cy={y - 4} r="6.5" fill={active ? CAD_AMBER : '#16283f'} stroke={active ? '#ffe1ae' : CAD_STEEL} strokeWidth="1.1" />
        <circle cx={x} cy={y - 4} r="2.6" fill="#060f1e" />
        <CadText x={x} y={y + 13.5} size={10} fill={active ? CAD_AMBER : CAD_STEEL}>{n}</CadText>
      </g>
    );
  };
  return (
    <CadDiagramFrame
      id="pr17-obd2" testId="cad-obd2" height={330}
      title="GNIAZDO OBD-II DLC 16-PIN" right="1996–2000 · SAE J1962"
      sub="WIDOK OD CZOŁA GNIAZDA · POD DESKĄ, STRONA KIEROWCY"
      ariaLabel="Gniazdo OBD-II DLC 16-pin, widok od czoła: rząd górny piny 1 do 8, rząd dolny 9 do 16. Aktywne w GMT400: pin 2 J1850 VPW, pin 4 masa podwozia, pin 5 masa sygnałowa, pin 16 plus 12 V."
      legend={[
        { swatch: 'amber', label: 'PIN GMT400' },
        { swatch: 'box', label: 'INNE PROTOKOŁY' },
        { swatch: 'steel', label: 'TRAPEZ J1962' },
      ]}
      caption={<>OBD-II w GMT400 od rocznika 1996 (silniki Vortec); kody P0xxx dotyczą tylko 1996+. Skaner musi obsługiwać J1850 VPW (standard GM). Pozostałe piny: inne protokoły J1962 (CAN 6/14, K/L-line 7/15, J1850 PWM 10) lub piny producenta (np. pin 9: GM ALDL 8192 bd „gdzie występuje”) — co jest obsadzone w Twoim aucie, sprawdź w FSM. Modele 1988–1995 mają 12-pinowe ALDL i kody 2-cyfrowe. Źródło: Wikipedia „On-board diagnostics” (J1962) i „Chevrolet C/K (fourth generation)”.</>}
      table={<CadCodeTable heading="Oznaczenia pinów OBD-II (GMT400)" rows={[
        ...Object.entries(OBD_ACTIVE).map(([code, label]) => ({ code, label })),
        { code: 'pozostałe', label: 'linie danych zależne od protokołu (J1850 / CAN / ISO) — sprawdź w FSM' },
      ]} />}
    >
      <g>
        {/* korpus trapezowy z wycięciem u góry (kształt J1962) */}
        <path d="M 34 92 L 150 92 L 162 78 L 238 78 L 250 92 L 366 92 L 352 232 L 48 232 Z"
          fill={CAD_SURFACE} fillOpacity="0.72" stroke="rgba(255,255,255,0.4)" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M 46 104 L 354 104 L 343 220 L 57 220 Z" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1" strokeLinejoin="round" />
        <CadText x={200} y={70} size={8.6} fill={CAD_STEEL}>WYCIĘCIE / KLUCZ TRAPEZU</CadText>
        <line x1="52" y1="162" x2="348" y2="162" stroke={CAD_STEEL} strokeOpacity="0.35" strokeDasharray="6 3 1.5 3" />
        {xs.map((x, i) => pin(i + 1, x, 132))}
        {xs.map((x, i) => pin(i + 9, x, 192))}
        <CadText x={200} y={254} size={9} fill={CAD_STEEL}>RZĄD GÓRNY 1–8 · RZĄD DOLNY 9–16</CadText>
      </g>
    </CadDiagramFrame>
  );
}

/* ===== 3. Lokalizacja skrzynek — widok auta z góry, przód u góry,
   skrzynka 1 pod maską (tył komory, przy zb. ham.), 2 w kabinie
   (boczna krawędź deski, strona kierowcy LHD) — jak stary SVG. ===== */

export function FuseLocationsDiagram() {
  return (
    <CadDiagramFrame
      id="pr17-fuse-loc" testId="cad-fuse-locations" height={430}
      title="LOKALIZACJA SKRZYNEK" right="1995 / 1999"
      sub="WIDOK AUTA Z GÓRY · PRZÓD U GÓRY · LHD"
      ariaLabel="Widok auta z góry, przód u góry. Skrzynka 1 pod maską: tył komory silnika przy zbiorniczku płynu hamulcowego. Skrzynka 2 w kabinie: boczna krawędź deski rozdzielczej po stronie kierowcy."
      legend={[
        { swatch: 'amber', label: '1 POD MASKĄ' },
        { swatch: 'box', label: '2 KABINA' },
        { swatch: 'steel', label: 'KIEROWCA LHD' },
      ]}
      caption={<>1 — pod maską (instrukcja 1999): skrzynka bezpieczników/przekaźników z tyłu komory silnika, przy zbiorniczku płynu hamulcowego. 2 — w kabinie: boczna krawędź deski po stronie kierowcy, zdejmij pokrywę (w niej szczypce do bezpieczników); instrukcja 1995 C/K opisuje skrzynkę w kabinie w tym samym miejscu. Układ i obsada zależą od rocznika. Źródło: instrukcje obsługi GM 1999 Suburban („Fuses and Circuit Breakers”), 1995 C/K 1500 s. 6-79.</>}
      table={<CadCodeTable heading="Oznaczenia" rows={[
        { code: '1', label: 'skrzynka pod maską — tył komory silnika, przy zbiorniczku płynu hamulcowego' },
        { code: '2', label: 'skrzynka w kabinie — boczna krawędź deski, strona kierowcy (szczypce w pokrywie)' },
      ]} />}
    >
      <g>
        <polygon points="200,66 188,80 212,80" fill={CAD_AMBER} />
        <CadText x={200} y={60} size={10} fill={CAD_AMBER}>PRZÓD</CadText>
        {/* obrys auta z góry */}
        <path d="M 96 96 L 304 96 L 318 150 L 318 330 L 304 356 L 96 356 L 82 330 L 82 150 Z"
          fill={CAD_SURFACE} fillOpacity="0.5" stroke="rgba(255,255,255,0.4)" strokeWidth="1.6" strokeLinejoin="round" />
        {/* komora silnika */}
        <rect x="94" y="108" width="212" height="86" fill="#0a1830" fillOpacity="0.65" stroke="rgba(255,255,255,0.22)" />
        <CadText x={218} y={126} size={9} fill={CAD_STEEL}>KOMORA SILNIKA</CadText>
        {/* silnik (blok) */}
        <rect x="158" y="136" width="92" height="48" rx="4" fill="#16283f" stroke={CAD_STEEL} strokeOpacity="0.6" />
        <CadText x={204} y={164} size={9} fill={CAD_INK}>SILNIK</CadText>
        {/* skrzynka 1: tył komory, strona kierowcy (lewa na rysunku) */}
        <rect x="102" y="158" width="44" height="30" rx="3" fill="#0a1830" stroke={CAD_AMBER} strokeWidth="1.8" />
        <CadText x={124} y={178} size={13} fill={CAD_AMBER}>1</CadText>
        {/* zbiorniczek hamulcowy obok */}
        <circle cx="124" cy="140" r="9" fill="#16283f" stroke={CAD_STEEL} />
        <CadText x={124} y={126} size={7.6} fill={CAD_STEEL}>ZB. HAM.</CadText>
        {/* deska rozdzielcza */}
        <rect x="94" y="202" width="212" height="26" fill="#16283f" stroke="rgba(255,255,255,0.25)" />
        <CadText x={218} y={219} size={9} fill={CAD_STEEL}>DESKA ROZDZIELCZA</CadText>
        {/* skrzynka 2: boczna krawędź deski, kierowca */}
        <rect x="86" y="202" width="16" height="26" rx="2" fill="#0a1830" stroke={CAD_AMBER} strokeWidth="1.8" />
        <CadText x={70} y={220} size={13} fill={CAD_AMBER}>2</CadText>
        {/* kabina: kierownica + fotele */}
        <circle cx="140" cy="252" r="17" fill="none" stroke={CAD_STEEL} strokeWidth="1.6" />
        <circle cx="140" cy="252" r="4" fill={CAD_STEEL} />
        <CadText x={140} y={286} size={8.6} fill={CAD_STEEL}>KIEROWCA (LHD)</CadText>
        <rect x="112" y="296" width="56" height="40" rx="5" fill="#16283f" stroke="rgba(255,255,255,0.25)" />
        <rect x="232" y="296" width="56" height="40" rx="5" fill="#16283f" stroke="rgba(255,255,255,0.25)" />
        <CadText x={260} y={286} size={8.6} fill={CAD_STEEL}>PASAŻER</CadText>
        {/* koła */}
        {[128, 316].map(y => [76, 312].map(x => (
          <rect key={`${x}-${y}`} x={x} y={y} width="12" height="34" rx="3" fill="#0a1830" stroke={CAD_STEEL} strokeOpacity="0.7" />
        )))}
        <line x1="200" y1="88" x2="200" y2="364" stroke={CAD_STEEL} strokeOpacity="0.35" strokeDasharray="7 3 1.5 3" />
      </g>
    </CadDiagramFrame>
  );
}

/* ===== Bezpieczniki: gniazda rzut z góry =====
   ATO/Mini: korpus z dwiema nóżkami; MAXI: większy korpus;
   przekaźnik: kostka z pinami; puste: ramka przerywana.
   W gniazdach tylko kod/numer + amperaż (gdzie zweryfikowany dla
   całego zakresu rysunku); pełne opisy w tabeli pod rysunkiem. */

function BladeFuse({ x, y, w, h, code, sub, kind = 'ato', empty = false }: {
  x: number; y: number; w: number; h: number; code: string; sub?: string;
  kind?: 'ato' | 'mini' | 'maxi' | 'relay' | 'breaker'; empty?: boolean;
}) {
  const cx = x + w / 2;
  if (empty) {
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} rx="3" fill="none" stroke={CAD_STEEL} strokeOpacity="0.5" strokeDasharray="4 3" />
        <CadText x={cx} y={y + h / 2 + 3} size={8} fill={CAD_STEEL}>—</CadText>
      </g>
    );
  }
  const stroke = kind === 'relay' ? CAD_STEEL : kind === 'breaker' ? CAD_AMBER : 'rgba(255,255,255,0.45)';
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" fill={kind === 'relay' ? '#16283f' : '#0a1830'} stroke={stroke} strokeWidth="1.2" />
      {kind === 'relay' ? (
        <>
          {[0.28, 0.5, 0.72].map(f => <circle key={f} cx={x + w * f} cy={y + 9} r="2.6" fill="#060f1e" stroke={CAD_STEEL} strokeWidth="0.9" />)}
          <rect x={x + 5} y={y + 16} width={w - 10} height={h - 22} rx="2" fill="none" stroke="rgba(255,255,255,0.16)" />
          {/* cewka + styk przekaźnika */}
          <path d={`M ${cx - 12} ${y + h * 0.42} l 6 -7 l 6 14 l 6 -14 l 6 7`} fill="none" stroke={CAD_STEEL} strokeWidth="1.3" />
          <line x1={cx - 12} y1={y + h * 0.62} x2={cx + 8} y2={y + h * 0.54} stroke={CAD_AMBER} strokeWidth="1.6" />
          <circle cx={cx + 12} cy={y + h * 0.62} r="2.6" fill={CAD_AMBER} />
        </>
      ) : (
        <>
          {/* nóżki bezpiecznika (rzut z góry) */}
          <line x1={cx - w * 0.18} y1={y + 5} x2={cx - w * 0.18} y2={y + 13} stroke={CAD_STEEL} strokeWidth="2.4" />
          <line x1={cx + w * 0.18} y1={y + 5} x2={cx + w * 0.18} y2={y + 13} stroke={CAD_STEEL} strokeWidth="2.4" />
          <path d={`M ${cx - w * 0.18} ${y + 13} L ${cx} ${y + 19} L ${cx + w * 0.18} ${y + 13}`} fill="none" stroke={CAD_AMBER} strokeOpacity="0.75" strokeWidth="1.2" />
        </>
      )}
      <CadText x={cx} y={y + h - (sub ? 15 : 7)} size={code.length > 7 ? 7.4 : 8.6} fill={CAD_INK}>{code}</CadText>
      {sub && <CadText x={cx} y={y + h - 5} size={7.6} fill={CAD_AMBER}>{sub}</CadText>}
    </g>
  );
}

/* ===== 4. Kabina 1995–1999: gniazda 1–24 (4 rzędy × 6) + A/B z lewej.
   Amperażu OM 1995–1999 nie podają — na rysunku go NIE ma (jak stary
   SVG); amperaż 1996/1999 osobno w tabeli PR16 poniżej na stronie. ===== */

export function CabinFuse9599Diagram() {
  const rows = fuseRows('ip-1995-1999');
  const byPos = new Map(rows.map(r => [r.pos, r]));
  const x0 = 68, y0 = 72, cw = 53, ch = 62;
  return (
    <CadDiagramFrame
      id="pr17-cabin9599" testId="cad-fuse-cabin-1995-1999" height={400}
      title="SKRZYNKA KABINA 1995–1999" right="GNIAZDA 1–24 + A/B"
      sub="WIDOK OD STRONY DRZWI KIEROWCY · NAZWY Z OM95 · ŹRÓDŁO: OM GM"
      ariaLabel="Skrzynka bezpieczników w desce 1995–1999, widok od strony drzwi kierowcy: wyłączniki A PWR ACCY i B PWR WDOS z lewej, gniazda 1 do 24 w czterech rzędach po sześć. Gniazdo 22 nieużywane we wszystkich latach."
      legend={[
        { swatch: 'box', label: 'ATO/MINI + NÓŻKI' },
        { swatch: 'amber', label: 'WYŁĄCZNIK A/B' },
        { swatch: 'empty', label: 'NIEUŻYWANE' },
      ]}
      caption={<>Rozkład gniazd jak na rysunku OM (4 rzędy po 6 + wyłączniki A i B z lewej), nazwy gniazd z OM95. Ramka przerywana = nieużywane we wszystkich latach 1995–1999 (gniazdo 22; obsada m.in. 5, 8, 21, 23 różni się wg rocznika — patrz tabela poniżej). OM 1995–1999 nie podają amperażu gniazd: wkładaj bezpiecznik o tym samym amperażu co wyjęty (nadruk/kolor), nie wkładaj mocniejszego. Amperaż dla 1996 i 1999 (SM GM) jest w tabeli „Bezpieczniki i przekaźniki” niżej na tej stronie. Źródło: instrukcje obsługi GM C/K 1995–1998 i Suburban 1999, rozdz. „Fuses and Circuit Breakers”.</>}
      table={<CadCodeTable heading="Oznaczenia gniazd (pełne opisy obwodów w tabeli bezpieczników poniżej)" rows={rows.map(r => ({ code: r.pos, label: r.name }))} />}
    >
      <g>
        <rect x="12" y="62" width="376" height="268" rx="6" fill={CAD_SURFACE} fillOpacity="0.45" stroke="rgba(255,255,255,0.3)" strokeWidth="1.4" />
        {/* wyłączniki A (góra) i B (dół) z lewej — jak stary rysunek */}
        {(['A', 'B'] as const).map((code, i) => (
          <g key={code}>
            <rect x="18" y={y0 + i * 2 * ch} width="44" height={2 * ch - 6} rx="4" fill="#0a1830" stroke={CAD_AMBER} strokeWidth="1.6" />
            <CadText x={40} y={y0 + i * 2 * ch + 34} size={15} fill={CAD_AMBER}>{code}</CadText>
            <CadText x={40} y={y0 + i * 2 * ch + 52} size={7.4} fill={CAD_INK}>{byPos.get(code)?.name.split(' ')[0]}</CadText>
            <CadText x={40} y={y0 + i * 2 * ch + 64} size={7.4} fill={CAD_INK}>{byPos.get(code)?.name.split(' ')[1]}</CadText>
            <CadText x={40} y={y0 + i * 2 * ch + 84} size={6.8} fill={CAD_STEEL} weight={400}>WYŁ.</CadText>
          </g>
        ))}
        {Array.from({ length: 24 }, (_, i) => {
          const pos = String(i + 1);
          const row = byPos.get(pos);
          const x = x0 + (i % 6) * cw;
          const y = y0 + Math.floor(i / 6) * ch;
          const unused = pos === '22';
          return (
            <BladeFuse key={pos} x={x} y={y} w={cw - 6} h={ch - 6} empty={unused}
              code={unused ? '22' : pos} sub={unused ? undefined : row?.name} kind="mini" />
          );
        })}
      </g>
    </CadDiagramFrame>
  );
}

/* ===== 5. Kabina 1994: 5 rzędów × 7 kolumn (R·K), amperaż z OM94
   w gniazdach; puste ramki = gniazda bez opisu w OM94. ===== */

export function CabinFuse1994Diagram() {
  const rows = fuseRows('ip-1994');
  const byPos = new Map(rows.map(r => [r.pos, r]));
  const x0 = 16, y0 = 72, cw = 53, ch = 56;
  return (
    <CadDiagramFrame
      id="pr17-cabin1994" testId="cad-fuse-cabin-1994" height={430}
      title="SKRZYNKA KABINA 1994" right="5 RZĘDÓW · AMPERAŻ OM94"
      sub="WG RYSUNKU OM94 · R=rząd K=kolumna OD LEWEGO GÓRNEGO ROGU"
      ariaLabel="Skrzynka bezpieczników w desce 1994 według rysunku OM94: pięć rzędów, kolumny liczone od lewej, gniazda z nazwą i amperażem, wyłączniki ACC IGN i ACC BATT 30 A w prawej kolumnie."
      legend={[
        { swatch: 'box', label: 'ATO + AMPERAŻ' },
        { swatch: 'amber', label: 'WYŁĄCZNIK 30A' },
        { swatch: 'empty', label: 'BEZ OPISU OM94' },
      ]}
      caption={<>Rozkład jak na rysunku OM94: 5 rzędów, kolumny liczone od lewej (R = rząd, K = kolumna — oznaczenie gmt400.pl, OM94 nie numeruje gniazd). Puste ramki = gniazda bez opisu w OM94. Kolory (Fuse Legend OM94/OM95): 5 A jasnobrązowy, 7,5 A brązowy, 10 A czerwony, 15 A niebieski, 20 A żółty, 25 A bezbarwny, 30 A zielony. Uwaga: w tabeli OM94 opisy obwodów są w druku przesunięte między wierszami CTSY, PARK LP, P. LPS i STOP/HAZ — sprawdź na pokrywie skrzynki. Linia oświetlenia pod maską ma osobny bezpiecznik w przewodzie (OM94). Źródło: instrukcja obsługi GM 1994 Chevrolet C/K Pickup, s. 6-95–6-96.</>}
      table={<CadCodeTable heading="Oznaczenia gniazd 1994 (pełne opisy w tabeli poniżej)" rows={rows.map(r => ({ code: r.pos, label: r.name, note: r.amps }))} />}
    >
      <g>
        <rect x="10" y="62" width="380" height="296" rx="6" fill={CAD_SURFACE} fillOpacity="0.45" stroke="rgba(255,255,255,0.3)" strokeWidth="1.4" />
        {Array.from({ length: 5 }, (_, r) => Array.from({ length: 7 }, (_, c) => {
          const pos = `R${r + 1}·K${c + 1}`;
          const row = byPos.get(pos);
          const x = x0 + c * cw;
          const y = y0 + r * ch;
          if (!row) return <BladeFuse key={pos} x={x} y={y} w={cw - 6} h={ch - 6} code="" empty />;
          const breaker = row.amps.includes('wyłącznik');
          return (
            <BladeFuse key={pos} x={x} y={y} w={cw - 6} h={ch - 6} code={row.name}
              sub={row.amps.replace(' (wyłącznik)', breaker ? ' WYŁ.' : '').replace(' (OM94 nie podaje)', '')}
              kind={breaker ? 'breaker' : 'ato'} />
          );
        }))}
      </g>
    </CadDiagramFrame>
  );
}

/* ===== 6. Pod maską 1996–1999: układ wg rysunku OM99 (1:1 ze starego
   SVG): przekaźniki z lewej (2 kol. × 3), AUX B/A + zapas/szczypce
   u góry środka, Mini w środku, MAXI w prawej kolumnie.
   Zgodność z tabelą PR16: 1996 = 46 bezpieczników + 12 przekaźników,
   1999 = 48 + 10 (liczone w tabeli PR16, roczniki osobno). ===== */

const UH_RELAYS: string[][] = [
  ['ROZRUSZNIK', 'ŚWIATŁA STOP'],
  ['A/C', 'A.I.R.'],
  ['POMPA PALIWA', 'KLAKSON'],
];
const UH_MINI: (string | null)[][] = [
  ['ECM-B', 'HORN', 'A/C'],
  ['RR DEFOG', 'AUX FAN', 'HTD MIR'],
  ['IGN-E', 'ECM-1', 'ENG-1'],
  ['FUEL SOL', 'HTD ST-FR', 'HTD ST-RR'],
  ['GLOW PLUG', null, 'DIODE-I'],
  [null, null, 'DIODE-II'],
];
const UH_MAXI = ['LIGHTING', 'BATT', 'IGN-A', 'IGN-B', 'ABS', 'BLOWER', 'STOP/HAZ', 'HEATED SEATS'];

export function UnderhoodFuseDiagram() {
  const rows = fuseRows('uh-1996-1999');
  return (
    <CadDiagramFrame
      id="pr17-underhood" testId="cad-fuse-underhood" height={560}
      title="SKRZYNKA POD MASKĄ 1996–1999" right="UKŁAD WG OM99"
      sub="RZUT Z GÓRY · PRZEKAŹNIKI | MINI | MAXI · ŹRÓDŁO: OM GM 1996–1999"
      ariaLabel="Skrzynka bezpieczników i przekaźników pod maską 1996–1999 według rysunku OM99: z lewej przekaźniki rozrusznika, świateł stop, A/C, A.I.R., pompy paliwa i klaksonu; w środku gniazda Mini i diody; z prawej kolumna MAXI."
      legend={[
        { swatch: 'box', label: 'PRZEKAŹNIK' },
        { swatch: 'amber', label: 'MAXI (PRAWA)' },
        { swatch: 'empty', label: 'BEZ OPISU' },
      ]}
      caption={<>Rozmieszczenie poglądowe wg OM99 (Suburban 1999) — w C/K 1996–1998 sprawdź z pokrywą. Amperaż odczytaj z bezpiecznika; wartości dla 1996 i 1999 osobno (SM GM) są w tabeli PR16 niżej: 1996 = 46 bezpieczników + 12 przekaźników, 1999 = 48 + 10. Na rysunku OM99 są też gniazda AUX A i AUX B, diody DIODE-I/II, 3 zapasowe (SPARE) i szczypce (FUSE PULLER); przekaźnik A.I.R. — silniki z oznaczeniem. Ramka przerywana = gniazdo bez opisu na rysunku. Źródło: instrukcje obsługi GM C/K 1996–1998 i Suburban 1999, „Underhood Fuse/Relay Center”; rysunek wg OM99.</>}
      table={<CadCodeTable heading="Oznaczenia gniazd pod maską (pełne opisy w tabeli poniżej)" rows={[
        ...rows.map(r => ({ code: r.pos, label: r.variants.map(v => v.text).join(' · ') })),
        { code: 'AUX A / B', label: 'gniazda dodatkowe (stud) wg rysunku OM99' },
        { code: 'DIODE-I/II', label: 'diody w skrzynce wg rysunku OM99' },
        { code: 'SPARE ×3', label: 'bezpieczniki zapasowe + szczypce (FUSE PULLER)' },
      ]} />}
    >
      <g>
        <rect x="10" y="62" width="380" height="420" rx="6" fill={CAD_SURFACE} fillOpacity="0.45" stroke="rgba(255,255,255,0.3)" strokeWidth="1.4" />
        {/* przekaźniki: 2 kolumny × 3, lewa strona */}
        {UH_RELAYS.map((row, r) => row.map((name, c) => (
          <BladeFuse key={name} x={16 + c * 64} y={72 + r * 138} w={58} h={128} code={name} sub="PRZEKAŹNIK" kind="relay" />
        )))}
        {/* AUX B / AUX A + zapas/szczypce u góry środka */}
        <BladeFuse x={150} y={72} w={158} h={40} code="AUX B" kind="maxi" />
        <BladeFuse x={150} y={118} w={158} h={40} code="AUX A" kind="maxi" />
        {['ZAPAS', 'SZCZYP.', 'ZAPAS', 'ZAPAS'].map((label, i) => (
          <BladeFuse key={i} x={150 + i * 40} y={164} w={36} h={44} code={label} kind="mini" />
        ))}
        {/* Mini: 3 kolumny × 6 rzędów */}
        {UH_MINI.map((row, r) => row.map((name, c) => (
          name
            ? <BladeFuse key={name} x={150 + c * 54} y={216 + r * 44} w={48} h={38} code={name} kind="mini" />
            : <BladeFuse key={`e-${r}-${c}`} x={150 + c * 54} y={216 + r * 44} w={48} h={38} code="" empty />
        )))}
        {/* MAXI: prawa kolumna */}
        {UH_MAXI.map((name, i) => (
          <BladeFuse key={name} x={316} y={72 + i * 51} w={66} h={45} code={name} sub="MAXI" kind="maxi" />
        ))}
      </g>
    </CadDiagramFrame>
  );
}

/* ===== 7. Zapłon HEI-EST vs Enhanced — schematy blokowe 1:1 ze
   starego SVG (ECM/moduł A–D/Set Timing; CKP/CMP/VCM/ICM/cewka/
   aparat; tabela różnic) + rzut silnika z góry (układ V) z numeracją
   cylindrów i pasem kolejności zapłonu z danych PR16 (SM 1996/1999).
   Mapy wieżyczek kopułki NIE rysujemy — manuale jej nie podają. ===== */

function CadBlock({ x, y, w, h, code, sub, amber = false }: { x: number; y: number; w: number; h: number; code: string; sub?: string; amber?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="4" fill="#0a1830" stroke={amber ? CAD_AMBER : 'rgba(255,255,255,0.4)'} strokeWidth={amber ? 1.7 : 1.2} />
      <CadText x={x + w / 2} y={y + h / 2 + (sub ? -1 : 4)} size={code.length > 9 ? 8.2 : 9.5} fill={amber ? CAD_AMBER : CAD_INK}>{code}</CadText>
      {sub && <CadText x={x + w / 2} y={y + h / 2 + 12} size={7.4} fill={CAD_STEEL} weight={400}>{sub}</CadText>}
    </g>
  );
}

const arrow = (x1: number, y1: number, x2: number, y2: number, color = CAD_STEEL, dash?: string) => (
  <g key={`${x1}-${y1}-${x2}-${y2}`} stroke={color} strokeWidth="1.6" strokeDasharray={dash}>
    <line x1={x1} y1={y1} x2={x2} y2={y2} />
    <polygon points={x2 > x1 ? `${x2},${y2} ${x2 - 7},${y2 - 3.6} ${x2 - 7},${y2 + 3.6}` : `${x2},${y2} ${x2 + 7},${y2 - 3.6} ${x2 + 7},${y2 + 3.6}`}
      fill={color} stroke="none" />
  </g>
);

export function IgnitionDiagram() {
  const modulePins: [string, string][] = [
    ['A', 'REF LOW — masa odniesienia'],
    ['B', 'BYPASS — 5 V z ECM'],
    ['C', 'REF HI — obroty / położenie'],
    ['D', 'EST — sygnał wyzwalania'],
  ];
  return (
    <CadDiagramFrame
      id="pr17-ignition" testId="cad-ignition" height={656}
      title="ZAPŁON HEI-EST vs ENHANCED" right="1988–1995 / 1996+"
      sub="A: TBI 5.7 1995 · B: VORTEC 5.0/5.7/7.4 1996 · ŹRÓDŁO: SM GM"
      ariaLabel="Zapłon: A 1988–1995 HEI-EST, ECM steruje modułem w aparacie przez złącze A B C D i złącze Set Timing TAN BLK, cewka, kopułka i świece. B 1996 plus Enhanced: czujniki CKP i CMP, VCM, moduł cewki ICM, cewka, kopułka i świece. Rzut silnika z góry: bank lewy kierowcy 1 3 5 7, prawy pasażera 2 4 6 8, kolejność zapłonu V8 1-8-4-3-6-5-7-2."
      legend={[
        { swatch: 'amber', label: 'STEROWANIE' },
        { swatch: 'steel', label: 'SYGNAŁ / WN' },
        { swatch: 'dashed', label: 'SET TIMING' },
      ]}
      caption={<>A: ECM liczy wyprzedzenie z obrotów, MAP i temperatury płynu; ok. 400 obr/min daje 5 V na B (bypass) i przejmuje sterowanie z modułu. Kąt bazowy 0° (TDC), silnik 454: 4° przed GMP — przy rozłączonym złączu „Set Timing” (TAN/BLK, 1 przewód; wg instrukcji 1987–1995 pod obudową nagrzewnicy po stronie pasażera, zależy od rocznika). Test sterowania: przy 2000 obr/min rozłączenie „Set Timing” zmienia kąt. Przerwa/zwarcie do masy na B → kod 42 i zapłon na kącie bazowym (plus trochę wyprzedzenia z modułu); przerwa na A → słabe osiągi; brak REF → silnik nie pracuje. Po ustawieniu kąta podłącz „Set Timing” z powrotem. B: zasilanie cewki (A) i ICM (A) powyżej 10 V przy zapłonie ON; sygnał IC: VCM C3 → ICM pin B, ICM pin D → cewka pin C, na B przy kręceniu 1,0–4,0 V AC; tester iskry min. 25 000 V (J 26792), przewód cewki ok. 1000 Ω/cal; aparat w stałym położeniu — kąta nie da się regulować; kody np. P0336–P0339, P1345, P1351/P1361. Mapy wieżyczek kopułki manuale nie podają — celowo jej nie rysujemy. Źródło: opis IC 1995 C 1500 5.7 TBI; instrukcja GM „Set Timing” 1987–1995; GM Service Manual 1996 C/K.</>}
      table={<>
        <CadCodeTable heading="Złącze modułu zapłonu A–D (1988–1995) i różnice" rows={[
          ...modulePins.map(([code, label]) => ({ code, label })),
          { code: 'Sterownik', label: '1988–1995: ECM · 1996+: VCM' },
          { code: 'Wyzwalanie', label: '1988–1995: sygnał REF z aparatu · 1996+: czujnik CKP na wale' },
          { code: 'Moduł', label: '1988–1995: w aparacie, 4 przewody A–D · 1996+: osobny moduł cewki (ICM)' },
          { code: 'Kąt', label: '1988–1995: tak (Set Timing) · 1996+: nie' },
          { code: 'Kody', label: '1988–1995: 2-cyfrowe (np. 12, 42) · 1996+: kody P (OBD-II)' },
        ]} />
      </>}
    >
      <g>
        <CadText x={16} y={76} size={10} fill={CAD_AMBER} anchor="start">A. 1988–1995 TBI: HEI-EST (4 PRZEWODY)</CadText>
        <CadBlock x={16} y={86} w={76} h={44} code="ECM" sub="wyprzedzenie" />
        <CadBlock x={122} y={86} w={104} h={44} code="MODUŁ W APARACIE" sub="złącze 4-pin A–B–C–D" amber />
        <CadBlock x={256} y={86} w={58} h={44} code="CEWKA" />
        <CadBlock x={330} y={86} w={56} h={44} code="KOPUŁKA" sub="+ palec" />
        {arrow(92, 108, 120, 108, CAD_AMBER)}
        {arrow(226, 108, 254, 108)}
        {arrow(314, 108, 328, 108)}
        <CadText x={358} y={146} size={8} fill={CAD_STEEL}>→ ŚWIECE</CadText>
        {/* złącze modułu A-D */}
        {modulePins.map(([code], i) => (
          <g key={code}>
            <rect x={122 + i * 27} y={142} width="23" height="26" rx="3" fill="#0a1830" stroke={CAD_AMBER} strokeWidth="1.3" />
            <CadText x={133.5 + i * 27} y={159} size={11} fill={CAD_AMBER}>{code}</CadText>
          </g>
        ))}
        <CadBlock x={16} y={142} w={92} h={26} code="SET TIMING" sub="TAN/BLK · 1 przew." />
        <line x1="108" y1="155" x2="120" y2="155" stroke={CAD_STEEL} strokeDasharray="4 3" strokeWidth="1.4" />

        <CadText x={16} y={198} size={10} fill={CAD_AMBER} anchor="start">B. 1996+ VORTEC: ENHANCED (OBD-II)</CadText>
        <CadBlock x={16} y={208} w={70} h={48} code="CKP" sub="4x V8 · 3x V6" />
        <CadBlock x={16} y={264} w={70} h={40} code="CMP" sub="1x · misfire" />
        <CadBlock x={112} y={226} w={58} h={48} code="VCM" sub="sterowanie" amber />
        <CadBlock x={192} y={226} w={62} h={48} code="ICM" sub="moduł cewki" />
        <CadBlock x={276} y={226} w={48} h={48} code="CEWKA" />
        <CadBlock x={338} y={226} w={48} h={48} code="APARAT" sub="kopułka" />
        {arrow(86, 232, 110, 240)}
        {arrow(86, 284, 110, 262)}
        {arrow(170, 250, 190, 250, CAD_AMBER)}
        {arrow(254, 250, 274, 250)}
        {arrow(324, 250, 336, 250)}
        <CadText x={362} y={290} size={8} fill={CAD_STEEL}>→ ŚWIECE</CadText>
        <CadText x={200} y={322} size={8.4} fill={CAD_STEEL}>CKP: PRZEDNIA POKRYWA · CMP: W APARACIE (1 IMPULS / 2 OBROTY)</CadText>

        {/* rzut silnika z góry, układ V — numeracja jak PR16 */}
        <CadText x={16} y={352} size={10} fill={CAD_AMBER} anchor="start">RZUT SILNIKA Z GÓRY · UKŁAD V (V8)</CadText>
        <polygon points="200,362 190,376 210,376" fill={CAD_AMBER} />
        <CadText x={200} y={390} size={9} fill={CAD_AMBER}>PRZÓD SILNIKA</CadText>
        <CadText x={108} y={390} size={8.6} fill={CAD_STEEL}>LEWA (KIEROWCA)</CadText>
        <CadText x={292} y={390} size={8.6} fill={CAD_STEEL}>PRAWA (PASAŻER)</CadText>
        <polygon points="66,400 182,414 182,540 66,554" fill={CAD_SURFACE} fillOpacity="0.8" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" />
        <polygon points="334,400 218,414 218,540 334,554" fill={CAD_SURFACE} fillOpacity="0.8" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" />
        <rect x="182" y="414" width="36" height="126" fill="#0a1830" stroke="rgba(255,255,255,0.18)" />
        <line x1="200" y1="396" x2="200" y2="560" stroke={CAD_STEEL} strokeOpacity="0.4" strokeDasharray="7 3 1.5 3" />
        {[1, 3, 5, 7].map((n, i) => (
          <g key={n}>
            <circle cx="124" cy={432 + i * 34} r="14" fill="#16283f" stroke="#c7d6ea" strokeWidth="1.4" />
            <circle cx="124" cy={432 + i * 34} r="9" fill="#0a1830" stroke="rgba(255,255,255,0.22)" />
            <CadText x={124} y={437 + i * 34} size={12}>{n}</CadText>
          </g>
        ))}
        {[2, 4, 6, 8].map((n, i) => (
          <g key={n}>
            <circle cx="276" cy={432 + i * 34} r="14" fill="#16283f" stroke="#c7d6ea" strokeWidth="1.4" />
            <circle cx="276" cy={432 + i * 34} r="9" fill="#0a1830" stroke="rgba(255,255,255,0.22)" />
            <CadText x={276} y={437 + i * 34} size={12}>{n}</CadText>
          </g>
        ))}
        {/* zarys kopułki z tyłu doliny — bez mapy wieżyczek */}
        <circle cx="200" cy="518" r="14" fill="#0a1830" stroke={CAD_STEEL} strokeWidth="1.3" />
        <circle cx="200" cy="518" r="7.5" fill="none" stroke={CAD_STEEL} strokeOpacity="0.6" />
        <path d="M 200 532 L 200 552" fill="none" stroke={CAD_STEEL} strokeWidth="1.2" />
        <CadText x={200} y={568} size={7.6} fill={CAD_STEEL}>KOPUŁKA (TYŁ DOLINY)</CadText>
        {/* pas kolejności zapłonu */}
        <rect x="16" y="582" width="368" height="30" rx="4" fill="#0c1b30" stroke={CAD_AMBER} strokeWidth="1.2" />
        <CadText x={200} y={601} size={11} fill={CAD_AMBER}>KOLEJNOŚĆ V8: 1-8-4-3-6-5-7-2 · V6 4.3: 1-6-5-4-3-2</CadText>
      </g>
    </CadDiagramFrame>
  );
}

/* ===== 8. Ładowanie CS-130/CS-144 — schemat CAD, przewody tylko
   pod 90°; zasilanie główne bursztyn, sterowanie stal/biel, masa
   odrębnie. Dane 1:1 ze starego SVG (SM 1996). ===== */

function GroundSymbol({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={CAD_GROUND} strokeWidth="1.8">
      <line x1={x} y1={y} x2={x} y2={y + 8} />
      <line x1={x - 11} y1={y + 8} x2={x + 11} y2={y + 8} />
      <line x1={x - 7} y1={y + 13} x2={x + 7} y2={y + 13} />
      <line x1={x - 3.5} y1={y + 18} x2={x + 3.5} y2={y + 18} />
    </g>
  );
}

export function ChargingDiagram() {
  const node = (x: number, y: number, color = CAD_AMBER) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.6" fill={color} />;
  return (
    <CadDiagramFrame
      id="pr17-charging" testId="cad-charging" height={520}
      title="ŁADOWANIE CS-130 / CS-144" right="1996 · SM GM"
      sub="SCHEMAT CAD · PRZEWODY 90° · BENZYNA I DIESEL"
      ariaLabel="Schemat ładowania 1996: akumulator przez bezpiecznik topikowy do zacisku BAT alternatora CS-130 CS-144; stacyjka RUN START przez bezpiecznik GAUGES numer 4 20 A i zestaw wskaźników z lampką, pin 22 do 19, obwód 25 do zacisku L; zaciski P do obrotomierza w dieslu, I S opcjonalne; masy G101 G102 G105."
      legend={[
        { swatch: 'amber', label: 'ZASILANIE B+' },
        { swatch: 'steel', label: 'STEROWANIE' },
        { swatch: 'ground', label: 'MASA G101/2/5' },
      ]}
      caption={<>Lampka: zapłon ON i silnik stoi — świeci (test żarówki i obwodu); silnik pracuje i ładowanie OK — gaśnie; świeci przy pracy — za niskie/wysokie napięcie albo alternator nie kręci się (stoi pasek). Diagnoza (SM 1996): najpierw bezpiecznik GAUGES nr 4, złącze i zacisk BAT, klemy, pasek, bezpiecznik topikowy, masy G101/G102/G105. Obwód 25: zapłon ON, wtyczka zdjęta — ma być napięcie akumulatora (B+). Powyżej 16 V przy 2500 obr/min (odbiorniki OFF) = wymień alternator; wydajność przy 2500 obr/min i min. 13 V w granicach 15 A od znamionowej. Lampka stale: zdejmij wtyczkę — gaśnie = alternator, dalej świeci = zwarcie do masy przewodu 25 lub zestaw wskaźników. Przewód 25 zwieraj do masy tylko zworką z bezpiecznikiem 5 A (J 36169-A). SM 1996 podaje kolor obwodu 25 raz jako BRN, raz BLK — sprawdź w swoim aucie. CS-130 nie jest naprawialny (nie rozbierać). Źródło: GM Service Manual 1996 C/K — Engine Electrical.</>}
      table={<CadCodeTable heading="Zaciski alternatora (SM 1996)" rows={[
        { code: 'BAT', label: 'wyjście prądu ładowania (przez bezpiecznik topikowy do akumulatora)' },
        { code: 'L', label: 'przez lampkę albo rezystor — włącza regulator (obwód 25)' },
        { code: 'P', label: 'połączony ze stojanem; może iść do obrotomierza (diesel: WHT 121 → pin 6)' },
        { code: 'I', label: 'wprost do + lub przez rezystor (opcjonalny)' },
        { code: 'S', label: 'pomiar napięcia w innym miejscu; nieużywany = pomiar wewnętrzny' },
        { code: 'PLI/FS', label: 'regulator/złącze może mieć napis PLI/FS lub PLFS' },
      ]} />}
    >
      <g>
        {/* akumulator */}
        <rect x="16" y="96" width="84" height="74" rx="4" fill="#0a1830" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" />
        <rect x="28" y="86" width="16" height="10" fill="#16283f" stroke={CAD_AMBER} />
        <rect x="72" y="86" width="16" height="10" fill="#16283f" stroke={CAD_GROUND} />
        <CadText x={36} y={82} size={11} fill={CAD_AMBER}>+</CadText>
        <CadText x={80} y={82} size={11} fill={CAD_GROUND}>−</CadText>
        <CadText x={58} y={128} size={9.5}>AKUMULATOR</CadText>
        <CadText x={58} y={144} size={8} fill={CAD_STEEL} weight={400}>12 V</CadText>
        <line x1="80" y1="170" x2="80" y2="196" stroke={CAD_GROUND} strokeWidth="1.8" />
        <GroundSymbol x={80} y={196} />
        <CadText x={104} y={210} size={8} fill={CAD_GROUND} anchor="start">G101 · G102 · G105</CadText>

        {/* alternator */}
        <circle cx="300" cy="140" r="52" fill="#10243e" fillOpacity="0.8" stroke="#c7d6ea" strokeWidth="1.6" />
        <circle cx="300" cy="140" r="40" fill="none" stroke={CAD_STEEL} strokeOpacity="0.55" />
        <circle cx="300" cy="140" r="13" fill="#16283f" stroke={CAD_STEEL} />
        <CadText x={300} y={137} size={9}>ALT.</CadText>
        <CadText x={300} y={150} size={7.6} fill={CAD_STEEL}>CS-130/144</CadText>
        <CadText x={300} y={206} size={8} fill={CAD_STEEL}>LEWY PRZÓD SILNIKA</CadText>
        {/* zaciski alternatora */}
        <CadText x={242} y={104} size={9.5} fill={CAD_AMBER}>BAT</CadText>
        <CadText x={356} y={112} size={10} fill={CAD_INK}>L</CadText>
        <CadText x={356} y={142} size={10} fill={CAD_INK}>P</CadText>
        <CadText x={356} y={172} size={10} fill={CAD_INK}>I/S</CadText>
        {node(252, 100)}{node(346, 108, CAD_INK)}{node(346, 138, CAD_INK)}{node(346, 168, CAD_INK)}

        {/* B+: akumulator + -> topik -> BAT (tylko 90°) */}
        <path d="M 36 86 L 36 74 L 252 74 L 252 100" fill="none" stroke={CAD_AMBER} strokeWidth="3" />
        <rect x="128" y="66" width="44" height="16" rx="2" fill="#0a1830" stroke={CAD_AMBER} strokeWidth="1.4" />
        <CadText x={150} y={62} size={8.4} fill={CAD_AMBER}>BEZPIECZNIK TOPIKOWY</CadText>
        <path d="M 136 74 L 144 68 L 152 80 L 160 68 L 164 74" fill="none" stroke={CAD_AMBER} strokeWidth="1.4" />
        {node(36, 74)}

        {/* stacyjka -> GAUGES 4 -> zestaw wskaźników -> L */}
        <CadBlock x={16} y={252} w={84} h={42} code="STACYJKA" sub="RUN / START" />
        <CadBlock x={128} y={252} w={84} h={42} code="GAUGES nr 4" sub="20 A · kabina" amber />
        <CadBlock x={240} y={252} w={128} h={42} code="ZESTAW WSKAŹNIKÓW" sub="lampka VOLTS/BAT" />
        {arrow(100, 273, 126, 273, CAD_AMBER)}
        {arrow(212, 273, 238, 273, CAD_AMBER)}
        <CadText x={304} y={310} size={8.4} fill={CAD_STEEL}>PIN 22 → LAMPKA → PIN 19</CadText>
        <circle cx="354" cy="273" r="7.5" fill="#0a1830" stroke={CAD_AMBER} strokeWidth="1.4" />
        <path d="M 349 268 L 359 278 M 359 268 L 349 278" stroke={CAD_AMBER} strokeWidth="1.2" />
        {/* zasilanie stacyjki z B+ (90°) */}
        <path d="M 58 252 L 58 228 L 36 228 L 36 96" fill="none" stroke={CAD_AMBER} strokeWidth="2" />
        {node(36, 228)}
        {/* PNK 39 / obwód 25 -> L (90°) */}
        <path d="M 368 273 L 380 273 L 380 108 L 350 108" fill="none" stroke={CAD_INK} strokeWidth="1.8" />
        <CadText x={374} y={200} size={8.4} fill={CAD_INK}>25</CadText>
        <CadText x={170} y={244} size={8.4} fill={CAD_STEEL}>PNK (39)</CadText>
        <CadText x={330} y={244} size={8.4} fill={CAD_STEEL}>BRN/BLK (25) → L</CadText>
        {/* P -> obrotomierz diesel */}
        <path d="M 350 138 L 380 138 L 380 330 L 240 330" fill="none" stroke={CAD_STEEL} strokeWidth="1.5" strokeDasharray="5 3" />
        <CadText x={304} y={346} size={8.4} fill={CAD_STEEL}>P: WHT (121) → PIN 6 · TYLKO DIESEL</CadText>
        {/* I/S opcjonalne */}
        <path d="M 350 168 L 366 168 L 366 196" fill="none" stroke={CAD_STEEL} strokeWidth="1.4" strokeDasharray="4 3" />
        <CadText x={366} y={212} size={8} fill={CAD_STEEL}>OPCJ.</CadText>
        {/* masa alternatora */}
        <path d="M 272 182 L 272 196" stroke={CAD_GROUND} strokeWidth="1.8" />
        <GroundSymbol x={272} y={196} />
        <CadText x={200} y={386} size={8.6} fill={CAD_STEEL}>REGULATOR WBUDOWANY · BEZ DIOD POMOCNICZYCH</CadText>
      </g>
    </CadDiagramFrame>
  );
}

/** Mapa: stary plik SVG -> nowy rysunek CAD (etap 17). Pozostałe
    8 schematów poglądowych obsługuje PR18_DIAGRAMS (etap 18). */
export const PR17_DIAGRAMS: Record<string, ComponentType> = {
  '/schematy/aldl-12pin-obd1.svg': AldlDiagram,
  '/schematy/obd2-dlc-16pin-gmt400.svg': Obd2Diagram,
  '/schematy/bezpieczniki-lokalizacja.svg': FuseLocationsDiagram,
  '/schematy/bezpieczniki-kabina-1995-1999.svg': CabinFuse9599Diagram,
  '/schematy/bezpieczniki-kabina-1994.svg': CabinFuse1994Diagram,
  '/schematy/bezpieczniki-pod-maska-1996-1999.svg': UnderhoodFuseDiagram,
  '/schematy/zaplon-hei-vortec.svg': IgnitionDiagram,
  '/schematy/ladowanie-cs130-cs144.svg': ChargingDiagram,
};
