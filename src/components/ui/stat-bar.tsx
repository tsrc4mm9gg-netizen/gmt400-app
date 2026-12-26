import { cn } from "../../lib/cn";

export interface StatItem {
  value: string;
  label: string;
}

export function StatBar({ items, className, ariaLabel }: { items: StatItem[]; className?: string; ariaLabel?: string }) {
  return (
    <dl aria-label={ariaLabel}
      className={cn(
        "grid grid-cols-2 divide-white/10 rounded-lg border border-white/10 bg-[#0c1b30] sm:grid-cols-4 sm:divide-x",
        className,
      )}
    >
      {items.map((item) => (
        <div key={item.label} className="min-w-0 px-3 py-2.5">
          <dd className="tech-num truncate text-lg font-bold text-[#f2f6fc]">{item.value}</dd>
          <dt className="truncate text-[11px] tracking-wide text-[#a9bcd4] uppercase">{item.label}</dt>
        </div>
      ))}
    </dl>
  );
}
