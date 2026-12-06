import { useEffect, useState } from "react";

const NAV = [
  { href: "#works", label: "Работы" },
  { href: "#services", label: "Услуги" },
  { href: "#about", label: "Обо мне" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white/90 backdrop-blur transition-all duration-300 ${
        scrolled ? "border-b border-line py-3" : "py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 md:px-8">
        <a
          href="#top"
          className="font-display text-lg font-extrabold tracking-tight"
        >
          WIWI<span className="text-blue">W</span>EX
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-gray transition-colors hover:text-blue"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <a
          href="https://t.me/wiwiwex"
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue"
        >
          @wiwiwex ↗
        </a>
      </div>
    </header>
  );
}
