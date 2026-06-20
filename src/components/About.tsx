import { Container } from "./ui/Container.tsx";
import { Eyebrow } from "./ui/Eyebrow.tsx";
import { Reveal } from "./ui/Reveal.tsx";
import { ArrowRight } from "./icons.tsx";
import { useCallbackModal } from "../context/CallbackModalContext.tsx";

const aboutImage = `${import.meta.env.BASE_URL}fig/about.jpg`;

export function About() {
  const { open } = useCallbackModal();

  return (
    <section id="about" className="bg-sand py-24 sm:py-32">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Фото мастерской + плашка 100% */}
          <Reveal as="div" className="relative">
            <img
              src={aboutImage}
              alt="Реставрация ретро-автомобиля в мастерской"
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="absolute -bottom-8 -left-2 max-w-[230px] bg-gold px-7 py-6 text-night shadow-xl sm:left-8">
              <p className="font-display text-4xl font-semibold leading-none">100%</p>
              <p className="mt-3 text-sm leading-snug">
                оригинальная комплектация и музейное хранение
              </p>
            </div>
          </Reveal>

          {/* Текст */}
          <Reveal as="div" delay={120}>
            <Eyebrow>О центре</Eyebrow>
            <h2 className="display mt-5 text-5xl text-ink sm:text-6xl lg:text-7xl">
              Сохраняем историю
              <br />
              на ходу
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ash-2 sm:text-lg">
              Мы занимаемся реставрацией и продажей ретро-автомобилей — от
              советской классики до европейских купе середины века.
              Восстанавливаем оригинальную геометрию, агрегаты и салон,
              сохраняя дух эпохи.
            </p>

            <blockquote className="mt-8 border-l-2 border-gold pl-6">
              <p className="font-display text-2xl leading-snug text-ink/80 italic sm:text-[1.7rem]">
                «Ценность такого автомобиля не всегда измеряется деньгами — это
                часть истории, которую можно водить».
              </p>
            </blockquote>

            <button
              type="button"
              onClick={() => open()}
              className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-gold-dark"
            >
              Как мы работаем
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
