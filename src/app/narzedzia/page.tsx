import type { Metadata } from 'next';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import FAQ from '../ui/FAQ';
import AffiliateBox from '../ui/AffiliateBox';
import AccordionSection from '../ui/AccordionSection';
import EntryBadges from '../ui/EntryBadges';

const title = 'Narzędzia GMT400';
const description = 'Dekoder kodów RPO, wyszukiwarka kodów błędów OBD, kalkulator opon, historia VIN i informacje o częściach do GMT400.';
const url = 'https://www.gmt400.pl/narzedzia';

import { buildMetadata } from '@/lib/seo';
import { amazonSearchHref, amazonLinkLabel, amazonRel } from '../../lib/affiliate';

export const metadata: Metadata = buildMetadata({
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: 'website', locale: 'pl_PL', siteName: 'GMT400', title, description, url },
  twitter: { card: 'summary', title, description },
}, { path: '/narzedzia', type: 'website' });

const TOOLS = [
 { href: '/narzedzia/rpo', title: 'Kody RPO', tag: 'Wyposażenie pojazdu', description: 'Odczytaj kody z tabliczki i sprawdź ich znaczenie po polsku. Możesz wpisać kilka kodów naraz.', example: 'Na przykład: G80, Z71, GU6', icon: 'M9 5H6a2 2 0 0 0-2 2v13h16V7a2 2 0 0 0-2-2h-3M9 3h6v4H9zM8 12h8M8 16h6' },
 { href: '/narzedzia/diagnostyka', title: 'Kody błędów OBD', tag: 'Diagnostyka', description: 'Sprawdź znaczenie kodu ze skanera, możliwe przyczyny i pierwsze czynności diagnostyczne.', example: 'Na przykład: P0300 lub P0171', icon: 'M5 4h14v12H5zM9 20h6M12 16v4M8 10h2l1-3 2 6 1-3h2' },
 { href: '/narzedzia/kalkulatory', title: 'Kalkulator opon', tag: 'Opony i przełożenia', description: 'Porównaj obecne i planowane opony. Oblicz zmianę średnicy oraz wpływ na prędkość i przełożenie osi.', example: 'Na przykład: 235/75 R16 → 265/75 R16', icon: 'M4 5h16v14H4zM4 10h16M10 10v9M7 7h1M13 14h4M15 12v4' },
 { href: '/narzedzia/przelozenia-rpm', title: 'Kalkulator przełożeń i RPM', tag: 'Prędkość i obroty', description: 'Prędkość z obrotów silnika, średnicy opony, przełożenia biegu i mostu. Porównaj konfigurację obecną z planowaną.', example: 'Na przykład: 2000 obr./min, opona 31,6 cala, most 3.73', icon: 'M4 5h16v14H4zM4 10h16M10 10v9M7 7h1M13 14h4M15 12v4' },
 { href: '/poradniki/drac-vssb#kalkulator-dip', title: 'Kalkulator DIP DRAC/VSSB', tag: 'Kalibracja prędkościomierza', description: 'Rozmiar opony, przełożenie mostu i impulsy VSS → ustawienie DIP modułu 1992–1995 i procent błędu, z korektą GPS.', example: 'Na przykład: 235/75 R15 + 3.42 → DIP 1011010', icon: 'M4 5h16v14H4zM4 10h16M10 10v9M7 7h1M13 14h4M15 12v4' },
 { href: '/narzedzia/historia-vin', title: 'Historia VIN', tag: 'Akcje serwisowe i aukcje', description: 'Wpisz VIN: liczba akcji serwisowych i skarg w oficjalnej bazie NHTSA oraz linki do archiwów aukcji i raportów historii.', example: 'Bez kopiowania cudzych zdjęć i raportów.', icon: 'M12 8v4l3 2M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5' },
 { href: '/narzedzia/czesci', title: 'Dobór części', tag: 'Wstępna weryfikacja', description: 'Przejrzyj referencyjne informacje według modelu, rocznika, silnika i skrzyni. Przed zakupem potwierdź numer części.', example: 'Wynik nie potwierdza zamienności części.', icon: 'M14 4a6 6 0 0 0-7 8l-4 4a3 3 0 0 0 5 5l4-4a6 6 0 0 0 8-7l-4 3-4-4z' }
];

const DIAGNOSTIC_TOOLS = [
  { title: 'Skaner OBD2 Bluetooth', desc: 'Najtańsza opcja (50–150 zł). Podłączasz do gniazda OBD2 i odczytujesz kody przez aplikację na telefonie. Wystarczy do podstawowej diagnostyki.', search: 'OBD2 scanner Bluetooth' },
  { title: 'Skaner z wyświetlaczem', desc: 'Droższy (150–400 zł), ale nie wymaga telefonu. Pokazuje kody, dane live, pozwala czyścić kody. Wygodniejszy w warsztacie.', search: 'OBD2 scanner handheld' },
  { title: 'Multimetr', desc: 'Niezbędny do pomiarów elektrycznych. Sprawdza napięcie, rezystancję, ciągłość. Do diagnostyki czujników, bezpieczników, przewodów.', search: 'digital multimeter' },
  { title: 'Manometr paliwa', desc: 'Mierzy ciśnienie paliwa. Norma dla Vortec: 60–66 psi. Do diagnostyki pompy paliwa i regulatora.', search: 'fuel pressure gauge' },
  { title: 'Lampa stroboskopowa', desc: 'Do ustawiania zapłonu w starszych modelach (TBI). Pokazuje moment zapłonu względem znaków na kole zamachowym.', search: 'timing light' },
  { title: 'Termometr laserowy', desc: 'Mierzy temperaturę bez kontaktu. Do diagnostyki przegrzewania, sprawdzania termostatu, chłodnicy.', search: 'infrared thermometer' },
  { title: 'Szczelinomierz', desc: 'Do sprawdzania przerwy świec (1.5 mm dla Vortec). Niezbędny przy wymianie świec.', search: 'feeler gauge spark plug' },
  { title: 'Klucz dynamometryczny', desc: 'Do dokręcania śrub odpowiednim momentem. Niezbędny przy hamulcach, zawieszeniu, kołach.', search: 'torque wrench' },
];

const faqItems = [
  {
    question: 'Co to są kody RPO?',
    answer: 'RPO (Regular Production Option) to kody wyposażenia fabrycznego. Znajdują się na naklejce w schowku lub na słupku drzwi. Określają silnik, skrzynię, przełożenie mostu, kolor i inne opcje.',
  },
  {
    question: 'Jak używać kalkulatora opon?',
    answer: 'Wpisz aktualny rozmiar opon i planowany. Kalkulator pokaże różnicę w średnicy, wpływ na prędkość i przełożenie. Ważne przy zmianie rozmiaru — zbyt duża różnica może wpłynąć na działanie ABS i licznika.',
  },
  {
    question: 'Czy narzędzia pokazują dokładne dane?',
    answer: 'Narzędzia pokazują dane referencyjne z dokumentów GM. Zawsze sprawdzaj w swoim aucie — GMT400 ma wiele wariantów. Przed zakupem części potwierdź numer.',
  },
  {
    question: 'Jaki skaner OBD2 do GMT400?',
    answer: 'Do podstawowej diagnostyki wystarczy skaner Bluetooth (50–150 zł). Do zaawansowanej — skaner z wyświetlaczem (150–400 zł). Sprawdź, czy obsługuje protokół GM (J1850 VPW dla starszych, CAN dla nowszych).',
  },
  {
    question: 'Jakie narzędzia do podstawowej diagnostyki?',
    answer: 'Minimum: skaner OBD2, multimetr, szczelinomierz. Do zaawansowanej: manometr paliwa, lampa stroboskopowa, termometr laserowy. Klucz dynamometryczny jest niezbędny przy naprawach.',
  },
];

const s: Record<string, CSSProperties> = {
 page: { boxSizing:'border-box', width:'100%', maxWidth:1000, minWidth:0, margin:'0 auto', padding:'20px 16px calc(100px + env(safe-area-inset-bottom, 0px))', color:'#f2f6fc', fontFamily:'var(--font-geist-sans), system-ui, sans-serif' },
 header: { position:'static', display:'block', width:'100%', minWidth:0, margin:'0 0 22px', padding:0, border:0, background:'transparent' },
 back: { display:'inline-flex', alignItems:'center', minHeight:44, margin:'0 0 14px', color:'var(--accent-soft)', fontSize:14, lineHeight:1.5, textDecoration:'underline' },
 eyebrow: { display:'block', margin:'0 0 8px', color:'var(--accent)', fontSize:11, fontWeight:700, lineHeight:1.5, letterSpacing:'.1em' },
 title: { display:'block', margin:'0 0 10px', color:'#fafafa', fontSize:'clamp(26px, 5vw, 36px)', fontWeight:750, lineHeight:1.2 },
 intro: { display:'block', maxWidth:650, margin:0, color:'#c7ccd3', fontSize:14, lineHeight:1.65 },
 grid: { display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', alignItems:'stretch', gap:14, width:'100%', minWidth:0, margin:0, padding:0 },
 card: { boxSizing:'border-box', position:'relative', display:'flex', flexDirection:'column', alignItems:'flex-start', justifyContent:'flex-start', width:'100%', maxWidth:'100%', minWidth:0, margin:0, padding:20, color:'#f2f6fc', textAlign:'left', textDecoration:'none', whiteSpace:'normal', overflowWrap:'anywhere' },
 icon: { display:'flex', alignItems:'center', justifyContent:'center', flex:'0 0 auto', width:36, height:36, margin:'0 0 10px', border:'1px solid rgba(255,255,255,.22)', borderRadius:8, background:'var(--surface-hi)', color:'var(--accent-soft)' },
 tag: { display:'block', margin:'0 0 5px', color:'#a3a3a3', fontSize:11, fontWeight:650, lineHeight:1.5 },
 cardTitle: { display:'block', width:'100%', margin:'0 0 8px', padding:0, color:'var(--accent-soft)', fontSize:21, fontWeight:700, lineHeight:1.3, textWrap:'initial', whiteSpace:'normal' },
 description: { display:'block', width:'100%', maxWidth:'100%', margin:'0 0 8px', color:'#e0e5ec', fontSize:14, lineHeight:1.65, whiteSpace:'normal', overflowWrap:'anywhere' },
 example: { display:'block', width:'100%', maxWidth:'100%', margin:'0 0 12px', color:'#bdc6d2', fontSize:12, lineHeight:1.6 },
 action: { boxSizing:'border-box', display:'flex', alignItems:'center', justifyContent:'space-between', width:'100%', minHeight:44, margin:'auto 0 0', padding:'10px 0 0', borderTop:'1px solid rgba(255,255,255,.2)', color:'var(--accent-soft)', fontSize:14, fontWeight:650, lineHeight:1.5 },
 notice: { boxSizing:'border-box', display:'block', width:'100%', margin:'18px 0 0', padding:'14px 16px', border:'1px solid rgba(255,255,255,.14)', borderRadius:10, background:'#0d0d0e' },
 noticeTitle: { display:'block', margin:'0 0 6px', color:'#e2e7ed', fontSize:13, fontWeight:650, lineHeight:1.5 },
 noticeText: { display:'block', maxWidth:'100%', margin:0, color:'#bdc6d2', fontSize:12, lineHeight:1.65 }
};

export default function ToolsPage() {
 return <div style={s.page} data-tools-appearance="inline-v1">
 <header style={s.header}>
 <Link href="/" style={s.back}>← Wróć do encyklopedii</Link>
 <p style={s.eyebrow}>TWÓJ WARSZTAT ONLINE</p>
 <h1 style={s.title}>Narzędzia GMT400</h1>
 <p style={s.intro}>Wybierz, co chcesz sprawdzić. Proste formularze, polskie opisy i informacje w jednym miejscu.</p>
 </header>

 <section style={s.grid} aria-label="Dostępne narzędzia">
 {TOOLS.map(tool => <Link key={tool.href} href={tool.href} style={s.card} className="premium-card" data-tool-card>
 <span style={s.icon} aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" focusable="false"><path d={tool.icon} /></svg></span>
 <span style={{ margin:'0 0 8px' }}><EntryBadges label="Kategoria narzędzia" badges={[{ label: tool.tag, tone: 'accent' }]} /></span>
 <h2 style={s.cardTitle}>{tool.title}</h2>
 <p style={s.description}>{tool.description}</p>
 <p style={s.example}>{tool.example}</p>
 <span style={s.action}>Otwórz narzędzie <span aria-hidden="true">→</span></span>
 </Link>)}
 </section>

 <div style={{ marginTop: 24 }}>
 <AccordionSection title="Narzędzia diagnostyczne">
 <div style={{ display: 'grid', gap: 12 }}>
 {DIAGNOSTIC_TOOLS.map(item => (
 <div key={item.title} style={{ padding: 12, border: '1px solid rgba(255,255,255,.16)', borderRadius: 8, background: '#10243e' }}>
 <a
 href={amazonSearchHref(item.search)}
 target="_blank"
 rel={amazonRel('de')}
 style={{ display: 'inline-flex', alignItems: 'center', gap: 4, minHeight: 44, color: '#f59e0b', fontSize: 15, fontWeight: 600, textDecoration: 'none' }}
 >
 {item.title} <span style={{ fontSize: 12, fontWeight: 400, opacity: 0.7 }}>{amazonLinkLabel({ search: item.search })}</span> <span style={{ fontSize: 12, opacity: 0.6 }}>↗</span>
 </a>
 <p style={{ margin: '6px 0 0', color: '#c7ccd3', fontSize: 13, lineHeight: 1.5 }}>{item.desc}</p>
 </div>
 ))}
 </div>
 <AffiliateBox
 title="Polecane narzędzia"
 items={DIAGNOSTIC_TOOLS.map(t => ({ name: t.title, search: t.search }))}
 />
 </AccordionSection>

 <AccordionSection title="Częste pytania">
 <FAQ items={faqItems} />
 </AccordionSection>
 </div>

 {/* Sekcja premium-paper po etapie 15 jest ciemna (DESIGN.md); linki jako paper-link. */}
 <section className="premium-paper" style={{ margin:'18px 0 0', padding:'18px 20px', borderRadius:12 }} aria-label="Ważne informacje">
 <p style={{ margin:'0 0 12px', fontSize:14, color:'#c7d5e8' }} data-tools-data-links>Dane z dokumentów GM:</p>
 <p style={{ display:'flex', flexWrap:'wrap', gap:8, margin:'0 0 16px' }}>
 <Link href="/pojemnosci" className="paper-link" style={{ display:'inline-flex', alignItems:'center', minHeight:44, padding:'8px 16px', borderRadius:8, fontSize:14, fontWeight:650, textDecoration:'none' }}>Pojemności i płyny</Link>
 <Link href="/momenty-dokrecania" className="paper-link" style={{ display:'inline-flex', alignItems:'center', minHeight:44, padding:'8px 16px', borderRadius:8, fontSize:14, fontWeight:650, textDecoration:'none' }}>Momenty dokręcania</Link>
 </p>
 <h2 style={{ margin:'0 0 6px', fontSize:15, fontWeight:700 }}>Informacje pomocnicze, nie instrukcja naprawy</h2>
 <p style={{ margin:0, fontSize:13, lineHeight:1.65, color:'#c7d5e8' }}>Przed zakupem części lub serwisem potwierdź dane dla konkretnego auta, rocznika i zamontowanych podzespołów. Brak wyniku nie oznacza braku usterki ani niezgodności części.</p>
 </section>
 </div>;
}
