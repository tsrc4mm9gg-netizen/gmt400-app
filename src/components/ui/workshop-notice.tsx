import type { HTMLAttributes, ReactNode } from "react";
import { Wrench } from "lucide-react";
import { cn } from "../../lib/cn";

/**
 * Oznaczenie treści spoza fabrycznych manuali GM (etap 15).
 * Ciemna karta z bursztynowym akcentem wg DESIGN.md — użytkownik od razu
 * widzi różnicę między praktyką warsztatową a dokumentacją GM.
 */
export function WorkshopNotice({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { children?: ReactNode }) {
  return (
    <div
      data-testid="workshop-notice"
      role="note"
      className={cn(
        "rounded-lg border border-white/10 border-l-4 border-l-[#ffb340] bg-[#0c1b30] p-4 text-sm leading-relaxed text-[#c7d5e8]",
        className,
      )}
      {...props}
    >
      <p className="m-0 flex items-start gap-2 font-semibold text-[#ffd98a]">
        <Wrench aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
        <span>Praktyka warsztatowa — doświadczenia eksploatacyjne (poza fabrycznym manualem GM)</span>
      </p>
      {children ? <div className="mt-2">{children}</div> : null}
    </div>
  );
}
