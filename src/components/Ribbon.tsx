import { Container } from "./ui/Container.tsx";
import { Reveal } from "./ui/Reveal.tsx";

const CELLS = [
  { big: "12", gold: true, lines: ["автомобилей", "в продаже"] },
  { big: "Ретро", gold: false, lines: ["коллекционные", "и музейные"] },
  { big: "Сервис", gold: false, lines: ["реставрация", "ТО · запчасти"] },
  { big: "Владимир", gold: false, lines: ["ул. Электрозаводская, 6а"] },
];

export function Ribbon() {
  return (
    <section className="bg-ink py-16 sm:py-20">
      <Container>
        <Reveal as="div" className="grid grid-cols-2 border border-white/10 lg:grid-cols-4">
          {CELLS.map((cell, i) => (
            <div
              key={cell.big}
              className={[
                "flex flex-col items-center justify-center px-6 py-12 text-center",
                "border-white/10",
                i % 2 === 0 ? "border-r" : "",
                i < 2 ? "border-b lg:border-b-0" : "",
                "lg:border-b-0 lg:[&:not(:last-child)]:border-r",
              ].join(" ")}
            >
              <span
                className={`font-display text-5xl font-semibold sm:text-6xl ${
                  cell.gold ? "text-gold" : "text-paper"
                }`}
              >
                {cell.big}
              </span>
              <span className="mt-4 text-sm leading-relaxed text-ash">
                {cell.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
