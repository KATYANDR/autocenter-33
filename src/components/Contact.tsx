import { Container } from "./ui/Container.tsx";
import { Eyebrow } from "./ui/Eyebrow.tsx";
import { Reveal } from "./ui/Reveal.tsx";

const mapImage = `${import.meta.env.BASE_URL}fig/map.png`;

const INFO = [
  { label: "Адрес", value: "г. Владимир,\nул. Электрозаводская, д.6а" },
  { label: "Телефон", value: "8 (4922) 36-24-18", href: "tel:+74922362418" },
  { label: "Режим", value: "Ежедневно по предварительной записи" },
];

export function Contact() {
  return (
    <section id="contact" className="bg-sand py-24 sm:py-32">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Контакты */}
          <Reveal>
            <Eyebrow>Контакты</Eyebrow>
            <h2 className="display mt-5 text-5xl text-ink sm:text-6xl lg:text-7xl">
              Приезжайте
              <br />
              или напишите
            </h2>

            <dl className="mt-12 space-y-8">
              {INFO.map((item) => (
                <div key={item.label} className="border-t border-ink/15 pt-5">
                  <dt className="text-xs tracking-[0.2em] text-gold-dark uppercase">{item.label}</dt>
                  <dd className="mt-2 text-lg whitespace-pre-line text-ink">
                    {item.href ? (
                      <a href={item.href} className="transition-colors hover:text-gold-dark">
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Карта из макета */}
          <Reveal as="div" delay={120} className="overflow-hidden border border-ink/10">
            <img
              src={mapImage}
              alt="Схема проезда: Автоцентр Владимир, ул. Электрозаводская, 6а"
              className="aspect-[4/3] w-full object-cover"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
