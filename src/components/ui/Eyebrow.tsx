import { cn } from "../../lib/cn.ts";

/** Надзаголовок секции: золотая линия + текст вразрядку. */
export function Eyebrow({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <span className={cn("eyebrow eyebrow-line inline-flex items-center text-gold", className)}>
      {children}
    </span>
  );
}
