import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { Eyebrow } from "./Eyebrow.tsx";
import { Reveal } from "./Reveal.tsx";

/** Шапка секции: эйбрау + дисплейный заголовок + подзаголовок. */
export function SectionHeading({
  eyebrow,
  title,
  children,
  tone = "dark",
  className,
  titleClassName,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  tone?: "dark" | "light";
  className?: string;
  titleClassName?: string;
}) {
  return (
    <Reveal className={cn("max-w-2xl", className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          "display mt-5 text-5xl sm:text-6xl lg:text-7xl",
          tone === "dark" ? "text-paper" : "text-ink",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {children && (
        <p
          className={cn(
            "mt-6 max-w-xl text-base leading-relaxed sm:text-lg",
            tone === "dark" ? "text-ash" : "text-ash-2",
          )}
        >
          {children}
        </p>
      )}
    </Reveal>
  );
}
