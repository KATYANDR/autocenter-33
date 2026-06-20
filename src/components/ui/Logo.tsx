import { Link } from "react-router-dom";
import { cn } from "../../lib/cn.ts";

/** Логотип AUTO33 — засечный знак + подпись «vintage automobiles». */
export function Logo({
  className,
  withEmblem = false,
}: {
  className?: string;
  withEmblem?: boolean;
}) {
  return (
    <Link to="/" className={cn("inline-flex items-center gap-3 select-none", className)}>
      {withEmblem && (
        <span
          aria-hidden
          className="grid size-11 place-items-center rounded-full border border-gold/40 font-display text-sm font-semibold tracking-tight text-gold"
        >
          АВ
        </span>
      )}
      <span className="flex flex-col leading-none">
        <span className="font-display text-2xl font-semibold tracking-[0.18em] text-gold">
          AUTO<span className="text-paper">33</span>
        </span>
        <span className="mt-1 text-[10px] font-medium tracking-[0.34em] text-ash-2 uppercase">
          vintage automobiles
        </span>
      </span>
    </Link>
  );
}
