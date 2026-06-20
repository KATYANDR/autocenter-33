import type { ElementType, ReactNode } from "react";
import { useReveal } from "../../lib/useReveal.ts";
import { cn } from "../../lib/cn.ts";

/**
 * Обёртка с плавным появлением (fade + сдвиг вверх) при попадании во вьюпорт.
 * delay — задержка в мс для каскадного появления.
 */
export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  className,
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useReveal<HTMLElement>();

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "transition-all duration-700 ease-out will-change-transform motion-reduce:transition-none",
        inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
