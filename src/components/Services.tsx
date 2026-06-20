import { Container } from "./ui/Container.tsx";
import { Eyebrow } from "./ui/Eyebrow.tsx";
import { Reveal } from "./ui/Reveal.tsx";
import { ArrowRight } from "./icons.tsx";
import { useCallbackModal } from "../context/CallbackModalContext.tsx";

const SERVICES = [
  {
    num: "01",
    title: "Реставрация",
    text: "Кузов, агрегаты, салон и хром. Восстанавливаем оригинальный облик с архивной точностью.",
    action: "Обсудить проект",
  },
  {
    num: "02",
    title: "Автозапчасти",
    text: "Поиск и поставка оригинальных и редких деталей для ретро-автомобилей под заказ.",
    action: "Подобрать деталь",
  },
  {
    num: "03",
    title: "Сервис и ТО",
    text: "Плановое обслуживание, диагностика и подготовка к показам и выездам. Запись по телефону.",
    action: "Записаться",
  },
];

export function Services() {
  const { open } = useCallbackModal();

  return (
    <section id="services" className="bg-sand py-24 sm:py-32">
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow>Услуги</Eyebrow>
          <h2 className="display mt-5 text-5xl text-ink sm:text-6xl lg:text-7xl">
            Полный цикл
            <br />
            для классики
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ash-2 sm:text-lg">
            От подбора и реставрации до запчастей и планового обслуживания —
            всё в одном месте.
          </p>
        </Reveal>

        <Reveal as="div" className="mt-16 grid border-t border-ink/15 sm:grid-cols-3">
          {SERVICES.map((s, i) => (
            <div
              key={s.num}
              className={`flex flex-col py-10 sm:px-9 ${
                i === 0 ? "sm:pl-0" : "sm:border-l sm:border-ink/15"
              }`}
            >
              <span className="font-display text-3xl font-semibold text-gold">{s.num}</span>
              <h3 className="display mt-5 text-3xl text-ink">{s.title}</h3>
              <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-ash-2">{s.text}</p>
              <button
                type="button"
                onClick={() => open(s.title)}
                className="group mt-8 inline-flex items-center gap-2 self-start text-sm font-medium text-ink transition-colors hover:text-gold-dark"
              >
                {s.action}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
