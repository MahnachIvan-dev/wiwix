import { useEffect, useMemo, useState } from "react";
import Reveal from "./Reveal";
import {
  CATEGORY_LABELS,
  WORKS,
  type Category,
  type Work,
} from "../data/works";

type Filter = Category | "all";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "2d", label: "2D" },
  { id: "3d", label: "3D" },
];

function Lightbox({
  works,
  index,
  onClose,
  onNav,
}: {
  works: Work[];
  index: number;
  onClose: () => void;
  onNav: (dir: 1 | -1) => void;
}) {
  const work = works[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onNav]);

  if (!work) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={work.title}
    >
      <button
        aria-label="Закрыть"
        onClick={onClose}
        className="absolute inset-0 cursor-zoom-out bg-ink/60 backdrop-blur-sm"
      />
      <div className="relative grid max-h-full w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl md:grid-cols-[1.4fr_1fr]">
        <div className="relative overflow-hidden bg-gray-50">
          <img
            src={work.img}
            alt={work.title}
            className="h-full max-h-[46vh] w-full object-cover md:max-h-[78vh]"
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-ink">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(works.length).padStart(2, "0")}
          </span>
        </div>

        <div className="flex flex-col p-6 md:p-8">
          <span className="w-fit rounded-full bg-blue/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-blue">
            {CATEGORY_LABELS[work.category]} · {work.year}
          </span>
          <h3 className="mt-4 font-display text-3xl font-extrabold uppercase leading-none">
            {work.title}
          </h3>
          <p className="mt-2 text-sm text-gray">{work.client}</p>
          <p className="mt-4 leading-relaxed text-gray">{work.desc}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {work.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-line px-3 py-1 text-xs font-medium text-gray"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-auto flex items-center justify-between gap-3 pt-8">
            <button
              onClick={() => onNav(-1)}
              className="flex size-11 items-center justify-center rounded-full border border-line text-lg transition-colors hover:border-blue hover:text-blue"
              aria-label="Предыдущий проект"
            >
              ←
            </button>
            <a
              href="https://t.me/wiwiwex"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink"
            >
              Хочу так же ↗
            </a>
            <button
              onClick={() => onNav(1)}
              className="flex size-11 items-center justify-center rounded-full border border-line text-lg transition-colors hover:border-blue hover:text-blue"
              aria-label="Следующий проект"
            >
              →
            </button>
          </div>
        </div>

        <button
          onClick={onClose}
          aria-label="Закрыть просмотр"
          className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-white text-lg shadow-md transition-transform hover:rotate-90"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export default function Works() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      filter === "all" ? WORKS : WORKS.filter((w) => w.category === filter),
    [filter],
  );

  return (
    <section id="works" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray">
                портфолио · 2023 — 2026
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-3 font-display text-4xl font-black uppercase tracking-tight md:text-5xl">
                Работы
              </h2>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <div className="flex gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                    filter === f.id
                      ? "bg-ink text-white"
                      : "border border-line text-gray hover:border-ink hover:text-ink"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-x-5 gap-y-10 md:grid-cols-6">
          {filtered.map((w, i) => (
            <Reveal key={w.id} delay={(i % 3) * 70} className={w.span}>
              <button
                onClick={() => setSelected(i)}
                className="group block w-full text-left"
              >
                <div
                  className={`relative overflow-hidden rounded-2xl border border-line bg-gray-50 ${w.ratio}`}
                >
                  <img
                    src={w.img}
                    alt={w.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-blue">
                    {CATEGORY_LABELS[w.category]}
                  </span>
                </div>
                <div className="mt-3 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-base font-bold uppercase leading-tight transition-colors group-hover:text-blue">
                      {w.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray">{w.client}</p>
                  </div>
                  <span className="mt-1 shrink-0 text-sm text-gray transition-transform group-hover:translate-x-1 group-hover:text-blue">
                    ↗
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {selected !== null && (
        <Lightbox
          works={filtered}
          index={selected}
          onClose={() => setSelected(null)}
          onNav={(dir) =>
            setSelected((i) =>
              i === null ? i : (i + dir + filtered.length) % filtered.length,
            )
          }
        />
      )}
    </section>
  );
}
