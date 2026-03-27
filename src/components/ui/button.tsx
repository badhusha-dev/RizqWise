import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary: "bg-[#0F9D58] text-white shadow-lg shadow-[#0F9D58]/20 hover:bg-[#0BA65A] hover:shadow-xl hover:shadow-[#0F9D58]/30",
        secondary: "bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20 hover:bg-[#E5C158] hover:shadow-xl hover:shadow-[#D4AF37]/30",
        outline: "border-2 border-emerald-500/20 bg-transparent text-emerald-600 hover:bg-emerald-50/50 hover:border-emerald-500/50",
        ghost: "hover:bg-emerald-50 text-emerald-700",
        link: "text-[#0F9D58] underline-offset-4 hover:underline",
        destructive: "bg-red-500 text-white shadow-lg shadow-red-500/20 hover:bg-red-600",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-10 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
