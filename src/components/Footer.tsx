import { Container } from "./ui/Container.tsx";

const logo = `${import.meta.env.BASE_URL}fig/logo.png`;

const COLUMNS = [
  { title: "Каталог", links: ["Ретро-авто", "Новые", "Подбор"] },
  { title: "Услуги", links: ["Реставрация", "Автозапчасти", "Сервис и ТО"] },
];

export function Footer() {
  return (
    <footer className="bg-night pt-20 pb-10">
      <Container>
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <a href="#top" className="inline-block">
              <img src={logo} alt="AUTO33 · Vintage Automobiles" className="h-20 w-auto" />
            </a>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ash">
              Коллекция, реставрация и сервис ретро-автомобилей музейного
              хранения.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-medium tracking-[0.18em] text-gold uppercase">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#catalog" className="text-sm text-ash transition-colors hover:text-paper">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-medium tracking-[0.18em] text-gold uppercase">
              Контакты
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ash">
              <li>
                <a href="tel:+74922362418" className="transition-colors hover:text-paper">
                  8 (4922) 36-24-18
                </a>
              </li>
              <li>ул. Электрозаводская, 6а</li>
              <li>Владимир</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-sm text-ash-2 sm:flex-row sm:items-center">
          <p>© 2026 Автоцентр Владимир. Все права защищены</p>
          <a href="#top" className="transition-colors hover:text-paper">
            Политика конфиденциальности
          </a>
        </div>
      </Container>
    </footer>
  );
}
