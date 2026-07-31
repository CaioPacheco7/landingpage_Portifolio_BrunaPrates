"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { forwardRef } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "light";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  variant?: ButtonVariant;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-navy-dark text-white hover:bg-navy shadow-[0_0_0_0_rgba(58,110,165,0)] hover:shadow-[0_8px_30px_-4px_rgba(58,110,165,0.45)]",
  secondary:
    "bg-white text-navy-dark border border-black/10 hover:border-navy-dark/30 shadow-soft",
  ghost: "bg-transparent text-navy-dark hover:bg-beige",
  light:
    "bg-white text-navy-dark hover:bg-white/90 shadow-[0_8px_30px_-4px_rgba(15,42,74,0.25)]",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", children, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.035 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 22 }}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 font-display text-[18px] font-medium tracking-tight transition-colors duration-300 cursor-pointer",
          variantStyles[variant],
          className
        )}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);
Button.displayName = "Button";
