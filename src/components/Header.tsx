import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Container } from "./ui/Container.tsx";
import { Logo } from "./ui/Logo.tsx";
import { useCallbackModal } from "../context/CallbackModalContext.tsx";
import { cn } from "../lib/cn.ts";

const NAV = [
  { label: "Ретро-авто", href: "/#catalog" },
  { label: "Автозапчасти", href: "/#services" },
  { label: "О нас", href: "/#about" },
  { label: "Услуги", href: "/#services" },
  { label: "Как добраться", href: "/#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { open: openModal } = useCallbackModal();

  const isHome = pathname === "/";
  const solid = scrolled || open || !isHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        solid ? "border-b border-white/5 bg-ink/90 backdrop-blur-md" : "border-b border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-[88px] items-center justify-between gap-6">
        <Logo />

        <nav className="hidden items-center gap-9 xl:flex">
          {NAV.map((item, i) => (
            <Link
              key={item.label}
              to={item.href}
              className={cn(
                "text-sm tracking-wide transition-colors hover:text-gold",
                i === 0 ? "text-paper" : "text-ash",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <a
            href="tel:+74922362418"
            className="hidden text-sm font-medium tracking-wide text-paper transition-colors hover:text-gold lg:block"
          >
            8 (4922) 36-24-18
          </a>
          <button
            type="button"
            onClick={() => openModal()}
            className="hidden bg-gold px-6 py-3 text-sm font-medium text-night transition-colors hover:bg-gold-light sm:inline-flex"
          >
            Заказать звонок
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Меню"
            className="grid size-10 place-items-center text-paper xl:hidden"
          >
            <span className="space-y-1.5">
              <span className={cn("block h-px w-6 bg-current transition", open && "translate-y-[7px] rotate-45")} />
              <span className={cn("block h-px w-6 bg-current transition", open && "opacity-0")} />
              <span className={cn("block h-px w-6 bg-current transition", open && "-translate-y-[7px] -rotate-45")} />
            </span>
          </button>
        </div>
      </Container>

      {open && (
        <div className="border-t border-white/5 bg-ink xl:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {NAV.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => setOpen(false)}
                className="py-2.5 text-base text-ash transition-colors hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openModal();
              }}
              className="mt-2 bg-gold px-6 py-3 text-center text-sm font-medium text-night"
            >
              Заказать звонок
            </button>
          </Container>
        </div>
      )}
    </header>
  );
}
