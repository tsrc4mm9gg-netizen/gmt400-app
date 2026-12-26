import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-sm border px-1.5 py-0.5 font-mono text-[11px] leading-4 tracking-wide",
  {
    variants: {
      variant: {
        default: "border-white/15 bg-[#10243e] text-[#a9bcd4]",
        accent: "border-[#ffb340]/40 bg-[#ffb340]/10 text-[#ffd98a]",
        danger: "border-red-400/40 bg-red-400/10 text-red-300",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
