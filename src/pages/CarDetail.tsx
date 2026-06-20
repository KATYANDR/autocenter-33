import { Link, useParams } from "react-router-dom";
import { Container } from "../components/ui/Container.tsx";
import { Eyebrow } from "../components/ui/Eyebrow.tsx";
import { CarCard } from "../components/CarCard.tsx";
import { ArrowRight } from "../components/icons.tsx";
import { cars, getCarById, statusLabel } from "../data/cars.ts";
import { useCallbackModal } from "../context/CallbackModalContext.tsx";
import { cn } from "../lib/cn.ts";

export function CarDetail() {
  const { id } = useParams();
  const car = getCarById(id);
  const { open } = useCallbackModal();

  if (!car) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-night px-6 text-center">
        <h1 className="display text-5xl text-paper">Автомобиль не найден</h1>
        <p className="text-ash">Возможно, он уже продан или ссылка устарела.</p>
        <Link to="/#catalog" className="bg-gold px-7 py-3.5 text-sm font-medium text-night transition-colors hover:bg-gold-light">
          В каталог
        </Link>
      </div>
    );
  }

  const sold = car.status === "sold";
  const specs: Array<[string, string]> = [
    ["Год выпуска", String(car.year)],
    ["Кузов", car.body],
    ["Мощность", car.power],
    ["Марка", car.brand],
  ];
  const related = cars.filter((c) => c.id !== car.id).slice(0, 3);

  return (
    <div className="bg-night">
      <Container className="pt-32 pb-24">
        {/* Хлебные крошки */}
        <nav className="flex items-center gap-2 text-sm text-ash-2">
          <Link to="/" className="transition-colors hover:text-gold">Главная</Link>
          <span>/</span>
          <Link to="/#catalog" className="transition-colors hover:text-gold">Каталог</Link>
          <span>/</span>
          <span className="text-ash">{car.model}</span>
        </nav>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Фото */}
          <div className="relative overflow-hidden border border-white/10">
            <span
              className={cn(
                "absolute left-5 top-5 z-10 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase",
                sold ? "bg-maroon text-paper" : "bg-gold text-night",
              )}
            >
              {statusLabel[car.status]}
            </span>
            <img
              src={car.image}
              alt={car.model}
              className={cn("aspect-[16/10] w-full object-cover", sold && "grayscale-[0.35]")}
            />
          </div>

          {/* Информация */}
          <div className="flex flex-col">
            <Eyebrow>{car.brand}</Eyebrow>
            <h1 className="display mt-4 text-4xl text-paper sm:text-5xl">{car.model}</h1>
            <p className="mt-3 font-mono text-sm text-ash">
              {car.year} · {car.body} · {car.power}
            </p>

            <p className="mt-6 text-[15px] leading-relaxed text-ash">{car.description}</p>

            <div className="mt-8 border-t border-white/10 pt-6">
              <span className="text-xs tracking-[0.18em] text-ash-2 uppercase">Стоимость</span>
              <p className="mt-1 font-display text-3xl font-semibold text-gold">{car.price}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => open(car.model)}
                className="inline-flex items-center gap-3 bg-gold px-8 py-4 text-sm font-medium tracking-wide text-night transition-colors hover:bg-gold-light"
              >
                Заказать звонок
                <ArrowRight className="size-4" />
              </button>
              <a
                href="tel:+74922362418"
                className="inline-flex items-center gap-3 border border-mist/40 px-8 py-4 text-sm font-medium tracking-wide text-paper transition-colors hover:border-gold hover:text-gold"
              >
                8 (4922) 36-24-18
              </a>
            </div>
          </div>
        </div>

        {/* Характеристики */}
        <div className="mt-16">
          <h2 className="font-display text-2xl font-semibold text-paper">Характеристики</h2>
          <dl className="mt-6 grid grid-cols-1 gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {specs.map(([k, v]) => (
              <div key={k} className="flex flex-col gap-2 bg-night px-6 py-6">
                <dt className="text-xs tracking-[0.12em] text-ash-2 uppercase">{k}</dt>
                <dd className="text-base font-medium text-paper">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>

      {/* Похожие авто */}
      <section className="border-t border-white/10 bg-night py-20 sm:py-24">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <h2 className="display text-4xl text-paper sm:text-5xl">Другие авто коллекции</h2>
            <Link
              to="/#catalog"
              className="hidden items-center gap-2 text-sm font-medium text-gold transition-colors hover:text-gold-light sm:inline-flex"
            >
              Весь каталог
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((c) => (
              <CarCard key={c.id} car={c} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
