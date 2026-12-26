import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden="true" className={cn("animate-pulse rounded-md bg-white/10", className)} {...props} />;
}

export function StatusNotice({
  tone = "info",
  children,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { tone?: "info" | "error" | "success"; children: ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-lg border p-3 text-sm",
        tone === "error" && "border-red-400/40 bg-red-400/10 text-red-200",
        tone === "success" && "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
        tone === "info" && "border-white/10 bg-[#0c1b30] text-[#c7d5e8]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
