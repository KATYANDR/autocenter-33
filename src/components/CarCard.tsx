import { useState } from "react";
import { Link } from "react-router-dom";
import type { Car } from "../data/cars.ts";
import { statusLabel } from "../data/cars.ts";
import { ArrowRight, ImagePlaceholder } from "./icons.tsx";
import { cn } from "../lib/cn.ts";

export function CarCard({ car }: { car: Car }) {
  const sold = car.status === "sold";
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <Link
      to={`/car/${car.id}`}
      className="group flex flex-col border border-white/10 bg-ink transition-colors duration-300 hover:border-gold/40"
    >
      {/* Студийное фото + статус */}
      <div className="relative aspect-[16/10] overflow-hidden bg-night">
        <span
          className={cn(
            "absolute left-4 top-4 z-10 px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase",
            sold ? "bg-maroon text-paper" : "bg-gold text-night",
          )}
        >
          {statusLabel[car.status]}
        </span>

        {imgFailed ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-ash-2">
            <ImagePlaceholder className="size-7" />
            <span className="px-6 text-center font-mono text-xs">{car.brand} {car.model}</span>
          </div>
        ) : (
          <img
            src={car.image}
            alt={`${car.brand} ${car.model}`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className={cn(
              "h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]",
              sold && "grayscale-[0.35]",
            )}
          />
        )}
      </div>

      {/* Текстовая часть */}
      <div className="flex flex-1 flex-col gap-3 px-5 py-5">
        <span className="font-mono text-[11px] tracking-wide text-ash-2">
          {car.year} <span className="px-1 text-mist/40">/</span> {car.body}
          <span className="px-1 text-mist/40">/</span> {car.power}
        </span>
        <h3 className="font-mono text-[15px] font-medium text-paper">{car.model}</h3>
        <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4 text-xs">
          <span className="font-medium text-paper">{car.price}</span>
          <span className="inline-flex items-center gap-1.5 text-gold transition-colors group-hover:text-gold-light">
            Подробнее
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
