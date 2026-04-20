"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-full text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vd-accent-cyan)]/70 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-cyan-500 to-cyan-400 text-zinc-950 shadow-[0_8px_28px_-6px_rgba(34,211,238,0.45)] ring-1 ring-white/10 hover:shadow-[0_12px_32px_-6px_rgba(34,211,238,0.55)]",
        ghost:
          "bg-cyan-400/10 text-cyan-200 ring-1 ring-cyan-400/35 hover:bg-cyan-400/15",
        link: "text-zinc-300 underline-offset-4 hover:text-white hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-10 px-5",
        lg: "h-11 px-7 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

type ButtonBaseProps = VariantProps<typeof buttonVariants> & {
  className?: string;
  children: ReactNode;
  motionSafe?: boolean;
};

type LinkButtonProps = ButtonBaseProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, "className" | "href"> & {
    href: string;
  };

type ButtonProps = ButtonBaseProps & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  className,
  variant,
  size,
  children,
  motionSafe = true,
  ...props
}: ButtonProps) {
  const reduce = useReducedMotion();
  const classes = cn(buttonVariants({ variant, size }), className);

  if (!motionSafe || reduce) {
    return (
      <button className={classes} {...props}>
        {children}
      </button>
    );
  }

  return (
    <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} className="inline-flex">
      <button className={classes} {...props}>
        {children}
      </button>
    </motion.div>
  );
}

export function LinkButton({
  className,
  variant,
  size,
  children,
  motionSafe = true,
  ...props
}: LinkButtonProps) {
  const reduce = useReducedMotion();
  const classes = cn(buttonVariants({ variant, size }), className);

  if (!motionSafe || reduce) {
    return (
      <Link {...props} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} className="inline-flex">
      <Link {...props} className={classes}>
        {children}
      </Link>
    </motion.div>
  );
}

export { buttonVariants };
