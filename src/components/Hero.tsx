import { Container } from "./ui/Container.tsx";
import { Eyebrow } from "./ui/Eyebrow.tsx";
import { ArrowRight } from "./icons.tsx";
import { useCallbackModal } from "../context/CallbackModalContext.tsx";

const logo = `${import.meta.env.BASE_URL}fig/logo.png`;

export function Hero() {
  const { open } = useCallbackModal();

  return (
    <section id="top" className="relative isolate min-h-screen overflow-hidden bg-night">
      {/* Тёплая подсветка */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(80% 70% at 78% 30%, rgba(198,169,107,0.12), transparent 60%)," +
            "radial-gradient(100% 90% at 0% 100%, rgba(12,11,13,0.4), #0c0b0d 70%)",
        }}
      />
      {/* Эмблема-вотермарка из макета */}
      <img
        src={logo}
        alt=""
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-[2%] -z-10 hidden w-[clamp(420px,46vw,760px)] -translate-y-[54%] opacity-[0.16] md:block"
      />

      {/* Вертикальная подпись справа */}
      <span
        aria-hidden
        className="absolute top-1/2 right-6 hidden -translate-y-1/2 rotate-90 text-[11px] tracking-[0.4em] text-ash-2/70 uppercase lg:block"
      >
        Est. Владимир · 2026
      </span>

      <Container className="flex min-h-screen flex-col justify-center pt-28 pb-28">
        <div className="max-w-3xl">
          <Eyebrow>Коллекция · Реставрация · Владимир</Eyebrow>
          <h1 className="display mt-8 text-6xl text-paper sm:text-7xl lg:text-[7.5rem]">
            Классика
            <br />с характером
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ash">
            Коллекционные и музейные ретро-автомобили в оригинальной
            комплектации. Подбор, реставрация и сопровождение — от первого
            осмотра до ключей в руках.
          </p>

          <div className="mt-11 flex flex-wrap items-center gap-4">
            <a
              href="#catalog"
              className="inline-flex items-center gap-3 bg-gold px-8 py-4 text-sm font-medium tracking-wide text-night transition-colors hover:bg-gold-light"
            >
              смотреть коллекцию
              <ArrowRight className="size-4" />
            </a>
            <button
              type="button"
              onClick={() => open()}
              className="inline-flex items-center gap-3 border border-mist/40 px-8 py-4 text-sm font-medium tracking-wide text-paper transition-colors hover:border-gold hover:text-gold"
            >
              о центре
            </button>
          </div>
        </div>
      </Container>

      {/* Подсказка прокрутки */}
      <div className="pointer-events-none absolute inset-x-0 bottom-7 flex justify-center">
        <span className="flex flex-col items-center gap-2 text-[11px] tracking-[0.3em] text-ash-2 uppercase">
          Листайте
          <span className="h-8 w-px bg-gradient-to-b from-gold/70 to-transparent" />
        </span>
      </div>
    </section>
  );
}
