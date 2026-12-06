import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

const TOOLS = ["Photoshop", "Blender", "After Effects", "Figma"];

const STATS = [
  { value: 300, suffix: "+", label: "аватарок для ботов" },
  { value: 150, suffix: "+", label: "логотипов" },
  { value: 60, suffix: "+", label: "3D-моделей" },
  { value: 24, suffix: "ч", label: "средний срок сдачи" },
];

function useCountUp(start: boolean, target: number, duration = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return value;
}

function Stat({
  value,
  suffix,
  label,
  started,
}: {
  value: number;
  suffix: string;
  label: string;
  started: boolean;
}) {
  const n = useCountUp(started, value);
  return (
    <div className="rounded-2xl border border-line p-5">
      <p className="font-display text-3xl font-black leading-none md:text-4xl">
        {n}
        <span className="text-blue">{suffix}</span>
      </p>
      <p className="mt-2 text-sm text-gray">{label}</p>
    </div>
  );
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-line py-16 md:py-24"
    >
      <div ref={ref} className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-line">
              <img
                src="/about/portrait.jpg"
                alt="wiwiwex за работой"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <p className="mt-3 text-center text-sm text-gray">
              wiwiwex · ночная смена
            </p>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray">
                обо мне
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-3 font-display text-3xl font-black uppercase leading-tight tracking-tight md:text-4xl">
                Днём сплю. Ночью рисую<span className="text-blue">.</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <div className="mt-5 space-y-4 leading-relaxed text-gray">
                <p>
                  Я — <span className="font-semibold text-ink">wiwiwex</span>,
                  дизайнер из ночной смены. Моя связка —{" "}
                  <span className="font-semibold text-ink">Photoshop</span> для
                  2D-арта и{" "}
                  <span className="font-semibold text-ink">Blender</span> для
                  3D-моделей.
                </p>
                <p>
                  Больше всего люблю делать{" "}
                  <span className="font-semibold text-ink">
                    аватарки для телеграм-ботов
                  </span>{" "}
                  поддержки и магазинов — маленькая картинка, которая решает,
                  кликнут по боту или пролистают.
                </p>
              </div>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-7 flex flex-wrap gap-2">
                {TOOLS.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-line px-4 py-2 text-sm font-medium text-gray transition-colors hover:border-blue hover:text-blue"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {STATS.map((s) => (
                <Stat key={s.label} {...s} started={started} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
