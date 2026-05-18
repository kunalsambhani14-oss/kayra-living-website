import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

type Variant = "primary" | "ghost" | "outline";

type ButtonBaseProps = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-[var(--color-charcoal)] text-[var(--color-ivory)] hover:bg-[var(--color-obsidian)]",
  ghost:
    "bg-transparent text-[var(--color-charcoal)] hover:text-[var(--color-gold)]",
  outline:
    "border border-[var(--color-charcoal)] text-[var(--color-charcoal)] hover:bg-[var(--color-charcoal)] hover:text-[var(--color-ivory)]",
};

const baseStyles =
  "inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[0.6875rem] tracking-[0.22em] uppercase font-medium transition-colors duration-500";

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonBaseProps & ComponentProps<"button">) {
  return (
    <button
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  className,
  children,
  href,
  ...props
}: ButtonBaseProps & ComponentProps<typeof Link>) {
  return (
    <Link
      href={href}
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </Link>
  );
}
