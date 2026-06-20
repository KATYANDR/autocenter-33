import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

/** Центрирующий контейнер с боковыми отступами как в макете (≈160px на 1920). */
export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1600px] px-6 sm:px-10 lg:px-20", className)}>
      {children}
    </div>
  );
}
