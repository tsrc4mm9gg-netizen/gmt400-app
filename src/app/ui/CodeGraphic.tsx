import { CODE_FAMILIES } from '@/lib/obd-code-families';

/**
 * Ilustracja techniczna układu dla karty kodu błędu — blueprint granat +
 * bursztyn jak karty silników (public/obd-illustrations/*.svg).
 * To NIE jest zdjęcie; napisy i legenda są w HTML, nie w obrazie.
 */
export function CodeGraphic({ code, familyId }: { code: string; familyId?: string }) {
  const family = familyId ? CODE_FAMILIES[familyId] : undefined;
  if (!family) return null;
  return (
    <figure
      data-testid="code-graphic"
      className="overflow-hidden rounded-2xl border border-amber-400/25 bg-[#071426] shadow-[0_18px_50px_-18px_rgba(0,0,0,0.8)]"
    >
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element -- statyczna ilustracja z public/ */}
        <img
          src={family.graphic}
          alt={family.graphicAlt}
          width={1024}
          height={768}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] h-auto w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-3">
          <span className="whitespace-nowrap rounded-md border border-amber-400/50 bg-[#071426]/85 px-2 py-1 font-mono text-[10px] font-bold tracking-[0.12em] text-amber-300 backdrop-blur-sm sm:px-2.5 sm:text-[11px] sm:tracking-[0.18em]">
            {code} · {family.label.toUpperCase()}
          </span>
          <span className="whitespace-nowrap rounded-md border border-white/15 bg-[#071426]/70 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-neutral-300 backdrop-blur-sm sm:px-2.5 sm:text-[10px] sm:tracking-[0.14em]">
            Układ: widok 3/4
          </span>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[#071426]/90 via-[#071426]/40 to-transparent p-3 pt-8">
          <span className="whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.1em] text-neutral-400 sm:text-[10px] sm:tracking-[0.14em]">
            Rys. techniczny · GMT400
          </span>
          <span className="whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.1em] text-amber-300/90 sm:text-[10px] sm:tracking-[0.14em]">
            Schemat poglądowy
          </span>
        </div>
      </div>
      <figcaption className="border-t border-white/10 px-4 py-3">
        <p className="text-xs leading-relaxed text-neutral-400">
          <span className="font-semibold text-neutral-200">Schemat poglądowy (ilustracja techniczna, nie zdjęcie).</span>{' '}
          Układ, którego dotyczy kod {code}: {family.label.toLowerCase()}.
        </p>
        <ol className="mt-2.5 grid grid-cols-1 gap-x-4 gap-y-1.5 min-[420px]:grid-cols-2">
          {family.legend.map((label, i) => (
            <li key={label} className="flex items-center gap-2 text-xs text-neutral-300">
              <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border border-amber-400/60 font-mono text-[10px] font-bold text-amber-300">
                {i + 1}
              </span>
              {label}
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
