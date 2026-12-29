'use client';
import { useState } from 'react';

export default function Calculators() {
 const [width, setWidth] = useState('235');
 const [aspect, setAspect] = useState('75');
 const [rim, setRim] = useState('16');
 const [newWidth, setNewWidth] = useState('265');
 const [newAspect, setNewAspect] = useState('75');
 const [newRim, setNewRim] = useState('16');
 const [axleRatio, setAxleRatio] = useState('3.73');
 const [speed, setSpeed] = useState('100');
 const [result, setResult] = useState<any>(null);
 const [error, setError] = useState('');
 const [loading, setLoading] = useState(false);

 async function calculate(event: React.FormEvent) {
 event.preventDefault();
 setLoading(true);
 setError('');
 setResult(null);
 try {
 const params = new URLSearchParams({
 tool: 'tire',
 width: newWidth,
 aspect: newAspect,
 rim: newRim,
 oldWidth: width,
 oldAspect: aspect,
 oldRim: rim,
 axleRatio,
 speed
 });
 const response = await fetch(`/api/calculators?${params.toString()}`);
 const data = await response.json();
 if (!response.ok) throw new Error(data.error ?? 'Nie udało się wykonać obliczenia.');
 setResult(data);
 } catch (exception) {
 setError(exception instanceof Error ? exception.message : 'Nieznany błąd.');
 } finally {
 setLoading(false);
 }
 }

 return (
 <div className="mx-auto max-w-4xl space-y-4 p-4">
 <section className="rounded-lg border border-white/10 bg-[#0c1b30] p-5">
 <h1 className="text-2xl font-semibold text-neutral-100">Czy większe opony zmienią prędkość?</h1>
 <p className="mt-1 text-sm text-neutral-400">Porównaj obecne opony z planowanymi. Sprawdzisz, jak zmieni się rzeczywista prędkość i efektywne przełożenie osi.</p>

 <form onSubmit={calculate} className="mt-5 space-y-5">
 <div className="rounded-lg border border-white/10 bg-[#10243e] p-4">
 <h2 className="text-sm font-semibold text-neutral-200">Obecne opony</h2>
 <div className="mt-3 grid grid-cols-3 gap-3">
 <label className="text-sm">Szerokość, mm<input className="mt-1 min-h-11 w-full min-w-0 rounded-md border border-white/20 bg-[#0c1b30] px-3 py-2 text-neutral-100" inputMode="numeric" value={width} onChange={event => setWidth(event.target.value)} /></label>
 <label className="text-sm">Profil, %<input className="mt-1 min-h-11 w-full min-w-0 rounded-md border border-white/20 bg-[#0c1b30] px-3 py-2 text-neutral-100" inputMode="numeric" value={aspect} onChange={event => setAspect(event.target.value)} /></label>
 <label className="text-sm">Felga, cal<input className="mt-1 min-h-11 w-full min-w-0 rounded-md border border-white/20 bg-[#0c1b30] px-3 py-2 text-neutral-100" inputMode="decimal" value={rim} onChange={event => setRim(event.target.value)} /></label>
 </div>
 </div>

 <div className="rounded-lg border border-white/10 bg-[#10243e] p-4">
 <h2 className="text-sm font-semibold text-silver-100">Planowane opony</h2>
 <div className="mt-3 grid grid-cols-3 gap-3">
 <label className="text-sm">Szerokość, mm<input className="mt-1 min-h-11 w-full min-w-0 rounded-md border border-white/20 bg-[#0c1b30] px-3 py-2 text-neutral-100" inputMode="numeric" value={newWidth} onChange={event => setNewWidth(event.target.value)} /></label>
 <label className="text-sm">Profil, %<input className="mt-1 min-h-11 w-full min-w-0 rounded-md border border-white/20 bg-[#0c1b30] px-3 py-2 text-neutral-100" inputMode="numeric" value={newAspect} onChange={event => setNewAspect(event.target.value)} /></label>
 <label className="text-sm">Felga, cal<input className="mt-1 min-h-11 w-full min-w-0 rounded-md border border-white/20 bg-[#0c1b30] px-3 py-2 text-neutral-100" inputMode="decimal" value={newRim} onChange={event => setNewRim(event.target.value)} /></label>
 </div>
 </div>

 <div className="grid gap-3 sm:grid-cols-2">
 <label className="text-sm">Przełożenie tylnej osi
            <input className="mt-1 min-h-11 w-full min-w-0 rounded-md border border-white/20 bg-[#0c1b30] px-3 py-2 text-neutral-100" inputMode="decimal" value={axleRatio} onChange={event => setAxleRatio(event.target.value)} />
            <span className="mt-1 block text-xs text-neutral-500">Typowe GMT400: 3.42 (GU6), 3.73 (GT4), 4.10 (GT5)</span>
          </label>
 <label className="text-sm">Wskazanie licznika, km/h<input className="mt-1 min-h-11 w-full min-w-0 rounded-md border border-white/20 bg-[#0c1b30] px-3 py-2 text-neutral-100" inputMode="decimal" value={speed} onChange={event => setSpeed(event.target.value)} /></label>
 </div>

 <button type="submit" disabled={loading} className="w-full rounded-lg bg-silver-600 px-4 py-3 font-semibold text-neutral-950 hover:bg-silver-500 disabled:opacity-50">
 {loading ? 'Obliczam…' : 'Porównaj opony'}
 </button>
 </form>

 {error && <p className="mt-3 rounded bg-danger-950/60 p-3 text-sm text-danger-300">{error}</p>}

 {result && (
 <div className="mt-5 rounded-lg border border-white/10 bg-[#10243e] p-5" role="status">
 <h2 className="text-lg font-semibold text-neutral-100">Wynik</h2>
 <div className="mt-3 grid gap-3 sm:grid-cols-2">
 <div className="min-w-0 break-words rounded-lg border border-white/10 bg-[#0c1b30] p-3">
 <p className="text-xs text-neutral-400">Średnica obecnej opony</p>
 <p className="text-lg font-semibold">{result.oldTireDiameterMm} mm</p>
 </div>
 <div className="min-w-0 break-words rounded-lg border border-white/10 bg-[#0c1b30] p-3">
 <p className="text-xs text-neutral-400">Średnica nowej opony</p>
 <p className="text-lg font-semibold">{result.newTireDiameterMm} mm</p>
 </div>
 <div className="min-w-0 break-words rounded-lg border border-white/10 bg-[#0c1b30] p-3">
 <p className="text-xs text-neutral-400">Zmiana średnicy</p>
 <p className="text-lg font-semibold">{result.diameterChangePercent}%</p>
 </div>
 <div className="min-w-0 break-words rounded-lg border border-white/10 bg-[#0c1b30] p-3">
 <p className="text-xs text-neutral-400">Efektywne przełożenie osi</p>
 <p className="text-lg font-semibold">{result.effectiveAxleRatio ?? '—'}</p>
 </div>
 </div>

 <p className="mt-4 rounded-md border border-amber-500/30 bg-amber-600/10 p-3 text-sm text-amber-100">
 Przy wskazaniu licznika {speed} km/h rzeczywista prędkość wyniesie około <strong>{result.actualSpeedAtIndicatedSpeed ?? '—'} km/h</strong>.
 </p>
 <p className="mt-3 text-xs text-neutral-400">{result.note}</p>
 </div>
 )}
 <p className="mt-4 text-sm text-neutral-300">Chcesz sprawdzić prędkość przy danych obrotach po zmianie opony lub mostu? <a href="/narzedzia/przelozenia-rpm" className="font-semibold text-amber-300 underline underline-offset-2">Kalkulator przełożeń i RPM</a> porówna konfigurację obecną z planowaną.</p>
 </section>
 </div>
 );
}
