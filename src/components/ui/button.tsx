import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-[#ffb340] text-[#241503] hover:bg-[#ffc24d]",
        secondary: "bg-[#10243e] text-[#f2f6fc] border border-white/10 hover:bg-[#18314f]",
        outline: "bg-transparent text-[#f2f6fc] border border-white/15 hover:border-white/30 hover:bg-white/5",
        ghost: "bg-transparent text-[#a9bcd4] hover:text-[#f2f6fc] hover:bg-white/5",
      },
      size: {
        sm: "min-h-11 px-3 sm:min-h-9",
        md: "min-h-11 px-4",
        lg: "min-h-12 px-6 text-base",
      },
    },
    defaultVariants: { variant: "secondary", size: "md" },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { buttonVariants };
