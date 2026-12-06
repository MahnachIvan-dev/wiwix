import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="overflow-hidden pb-16 pt-32 md:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:px-8 lg:grid-cols-2">
        {/* text */}
        <div>
          <Reveal>
            <span className="inline-block rounded-full border border-line px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gray">
              2D · 3D дизайнер
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 font-display text-5xl font-black leading-none tracking-tight md:text-7xl">
              WIWI<span className="text-blue">W</span>EX
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-gray">
              Рисую <span className="font-semibold text-ink">2D-арт</span> в
              Photoshop и делаю{" "}
              <span className="font-semibold text-ink">3D-модели</span> в
              Blender. Аватарки для телеграм-ботов, логотипы, обложки и
              рендеры.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#works"
                className="rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue"
              >
                Смотреть работы ↓
              </a>
              <a
                href="https://t.me/wiwiwex"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-ink px-7 py-3.5 text-sm font-semibold transition-colors hover:border-blue hover:text-blue"
              >
                Написать в ТГ ↗
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
              {[
                ["300+", "аватарок для ботов"],
                ["150+", "логотипов"],
                ["60+", "3D-моделей"],
              ].map(([n, l]) => (
                <div key={l}>
                  <p className="font-display text-2xl font-extrabold">
                    {n}
                  </p>
                  <p className="mt-0.5 text-sm text-gray">{l}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* characters */}
        <Reveal delay={200} className="relative">
          <div className="relative overflow-hidden rounded-3xl border border-line shadow-[0_24px_60px_-24px_rgba(16,20,24,0.25)]">
            <img
              src="/anime/crew.jpg"
              alt="Аниме-персонажи-талисманы WIWIWEX"
              className="w-full object-cover"
            />
          </div>
          <span className="absolute -left-3 top-6 animate-float rounded-full bg-blue px-4 py-2 text-xs font-bold uppercase tracking-widest text-white shadow-lg">
            2D ✦
          </span>
          <span className="absolute -right-3 bottom-8 animate-float-late rounded-full bg-ink px-4 py-2 text-xs font-bold uppercase tracking-widest text-white shadow-lg">
            3D ✦
          </span>
          <p className="mt-3 text-center text-sm text-gray">
            персонажи-талисманы · аниме-стиль
          </p>
        </Reveal>
      </div>
    </section>
  );
}
