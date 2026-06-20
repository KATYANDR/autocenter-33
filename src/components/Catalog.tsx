import { useMemo, useState } from "react";
import { Container } from "./ui/Container.tsx";
import { Eyebrow } from "./ui/Eyebrow.tsx";
import { Reveal } from "./ui/Reveal.tsx";
import { CarCard } from "./CarCard.tsx";
import { Filters, type FilterState } from "./Filters.tsx";
import { cars, carTypes, carBrands, carBodies } from "../data/cars.ts";

const PAGE = 12;
const INITIAL: FilterState = { type: "Все типы", brand: "Все марки", body: "Любой кузов" };

export function Catalog() {
  const [filters, setFilters] = useState<FilterState>(INITIAL);
  const [visible, setVisible] = useState(PAGE);

  const filtered = useMemo(
    () =>
      cars.filter((c) => {
        if (filters.type !== "Все типы" && c.type !== filters.type) return false;
        if (filters.brand !== "Все марки" && c.brand !== filters.brand) return false;
        if (filters.body !== "Любой кузов" && c.body !== filters.body) return false;
        return true;
      }),
    [filters],
  );

  const shown = filtered.slice(0, visible);
  const hasMore = visible < filtered.length;

  const reset = () => {
    setFilters(INITIAL);
    setVisible(PAGE);
  };

  return (
    <section id="catalog" className="bg-night py-24 sm:py-32">
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow>Коллекция</Eyebrow>
          <h2 className="display mt-5 text-5xl text-paper sm:text-6xl lg:text-7xl">
            Автомобили
            <br />в продаже
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ash sm:text-lg">
            Каждый экземпляр — оригинал музейного хранения. Подберите по марке,
            типу кузова или эпохе.
          </p>
        </Reveal>

        <div className="mt-12">
          <Filters
            state={filters}
            onChange={(s) => {
              setFilters(s);
              setVisible(PAGE);
            }}
            onReset={reset}
            types={carTypes}
            brands={carBrands}
            bodies={carBodies}
          />
        </div>

        <p className="mt-6 text-sm text-ash">
          Показано <span className="font-medium text-paper">{shown.length}</span> из{" "}
          {filtered.length}
        </p>

        <Reveal className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </Reveal>

        {filtered.length === 0 && (
          <p className="py-16 text-center text-ash">
            По выбранным фильтрам ничего не найдено.
          </p>
        )}

        {hasMore && (
          <div className="mt-14 flex justify-center">
            <button
              type="button"
              onClick={() => setVisible((v) => v + PAGE)}
              className="bg-gold px-9 py-4 text-sm font-medium tracking-wide text-night transition-colors hover:bg-gold-light"
            >
              Показать ещё
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
