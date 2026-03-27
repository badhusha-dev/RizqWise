import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
        halal:
          "border-emerald-500/20 bg-emerald-50 text-emerald-700 shadow-[0_4px_10px_rgba(16,185,129,0.1)] before:content-[''] before:w-1.5 before:h-1.5 before:bg-emerald-500 before:rounded-full before:mr-2",
        doubtful:
          "border-amber-500/20 bg-amber-50 text-amber-700 before:content-[''] before:w-1.5 before:h-1.5 before:bg-amber-500 before:rounded-full before:mr-2",
        haram:
          "border-red-500/20 bg-red-50 text-red-700 before:content-[''] before:w-1.5 before:h-1.5 before:bg-red-500 before:rounded-full before:mr-2",
        outline: "text-emerald-900 border-emerald-500/50 dark:text-gray-100",
        gold: "border-amber-500/20 bg-amber-50/50 text-[#D4AF37] border-[#D4AF37]/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
