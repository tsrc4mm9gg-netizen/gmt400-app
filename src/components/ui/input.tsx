import type { InputHTMLAttributes } from "react";
import { cn } from "../../lib/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  mono?: boolean;
}

export function Input({ className, mono, placeholder, id, "aria-label": ariaLabel, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "min-h-11 w-full rounded-md border border-white/15 bg-[#060f1e] px-3 py-2 text-base text-[#f2f6fc] placeholder:text-[#7e93ad] focus:border-[#ffb340]/60 focus:outline-none focus:ring-2 focus:ring-[#ffb340]/25 disabled:opacity-50",
        mono && "tech-num font-mono uppercase tracking-wider",
        className,
      )}
      id={id}
      placeholder={placeholder}
      aria-label={ariaLabel ?? (id ? undefined : placeholder)}
      {...props}
    />
  );
}
