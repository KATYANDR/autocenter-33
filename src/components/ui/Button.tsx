import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

type Variant = "primary" | "outline" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap text-sm font-medium tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

const variants: Record<Variant, string> = {
  primary: "bg-gold text-night hover:bg-gold-light px-7 py-3.5",
  outline:
    "border border-mist/40 text-paper hover:border-gold hover:text-gold px-7 py-3.5",
  ghost: "text-ash-2 hover:text-gold px-0 py-1",
};

export function Button({
  children,
  variant = "primary",
  className,
  href = "#",
}: {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  href?: string;
}) {
  return (
    <a href={href} className={cn(base, variants[variant], className)}>
      {children}
    </a>
  );
}
