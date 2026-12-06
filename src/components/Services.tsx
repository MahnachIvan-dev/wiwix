import Reveal from "./Reveal";

/** Crop of one character from the crew key visual. */
function CharCrop({
  pos,
  alt,
  className = "",
}: {
  pos: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={`bg-cover ${className}`}
      style={{
        backgroundImage: "url(/anime/crew.jpg)",
        backgroundSize: "300% auto",
        backgroundPosition: pos,
      }}
    />
  );
}

const SERVICES = [
  {
    title: "2D-дизайн",
    tool: "Photoshop",
    desc: "Всё, что рисуется в 2D: аватарки для телеграм-ботов, логотипы, обложки, стикеры и постеры. Аниме-стиль, неон или строгий минимализм.",
    items: [
      "Аватарки для ТГ-ботов",
      "Логотипы",
      "Обложки и баннеры",
      "Стикеры",
      "Постеры",
    ],
    price: "от 800 ₽",
    term: "1–3 дня",
    imgPos: "50% 0%",
    imgAlt: "Персонаж-талисман для 2D-дизайна",
    badge: "2D",
    badgeClass: "bg-blue",
  },
  {
    title: "3D-дизайн",
    tool: "Blender",
    desc: "Модели и рендеры в Blender: 3D-логотипы, персонажи, предметка и сцены. От блокаута до финального рендера.",
    items: [
      "3D-логотипы",
      "Модели и рендеры",
      "Персонажи",
      "Предметка",
      "Сцены",
    ],
    price: "от 3 000 ₽",
    term: "3–7 дней",
    imgPos: "100% 0%",
    imgAlt: "Персонаж-талисман для 3D-дизайна",
    badge: "3D",
    badgeClass: "bg-ink",
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 border-t border-line py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray">
            что я делаю
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-3 font-display text-4xl font-black uppercase tracking-tight md:text-5xl">
            Услуги
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-shadow duration-300 hover:shadow-[0_24px_60px_-24px_rgba(16,20,24,0.25)]">
                <div className="relative">
                  <CharCrop
                    pos={s.imgPos}
                    alt={s.imgAlt}
                    className="aspect-[16/9] w-full"
                  />
                  <span
                    className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest text-white ${s.badgeClass}`}
                  >
                    {s.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight">
                      {s.title}
                    </h3>
                    <span className="text-sm font-semibold text-blue">
                      {s.tool}
                    </span>
                  </div>
                  <p className="mt-3 leading-relaxed text-gray">{s.desc}</p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-7">
                    <div className="flex gap-6">
                      <div>
                        <p className="text-xs uppercase tracking-widest text-gray">
                          цена
                        </p>
                        <p className="font-display text-xl font-extrabold">
                          {s.price}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-widest text-gray">
                          срок
                        </p>
                        <p className="font-display text-xl font-extrabold">
                          {s.term}
                        </p>
                      </div>
                    </div>
                    <a
                      href="https://t.me/wiwiwex"
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink"
                    >
                      Заказать ↗
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-8 text-center text-sm text-gray">
            Предоплата 50% · исходники отдаю · правки включены. Пиши сразу с
            референсами — так быстрее.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
