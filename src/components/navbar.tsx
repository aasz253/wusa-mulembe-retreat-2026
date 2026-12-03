"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { EVENT, NAV_LINKS } from "@/lib/event";
import { useAttendance } from "./attendance-context";
import Logo from "./logo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { openModal } = useAttendance();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.querySelector<HTMLElement>(link.href),
    ).filter(Boolean) as HTMLElement[];

    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0.01, 0.2, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleConfirm = () => {
    setMenuOpen(false);
    openModal();
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || menuOpen
            ? "border-b border-white/10 bg-forest-deep/95 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.5)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          className="mx-auto flex h-[4.75rem] max-w-7xl items-center justify-between gap-5 px-4 sm:h-[5.25rem] sm:px-6 lg:px-8"
          aria-label="Main navigation"
        >
          <a
            href="#home"
            aria-label="WUSA Mulembe Retreat 2026 home"
            className="rounded-lg focus-visible:outline-gold"
            onClick={() => setMenuOpen(false)}
          >
            <Logo light />
          </a>

          <div className="hidden items-center gap-6 xl:flex xl:gap-8">
            {NAV_LINKS.map((link) => {
              const active = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`animated-underline relative py-2 text-[0.67rem] font-bold uppercase tracking-[0.17em] transition-colors ${
                    active ? "text-gold" : "text-ivory/76 hover:text-white"
                  }`}
                  aria-current={active ? "true" : undefined}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <button
              type="button"
              onClick={handleConfirm}
              className="group inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-gold px-5 py-2.5 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-forest-deep shadow-[0_10px_28px_-12px_rgba(245,197,66,0.9)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#ffd964]"
            >
              Confirm attendance
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/5 text-white transition hover:border-gold/60 hover:bg-white/10 xl:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-forest-deep px-6 pb-8 pt-[6.25rem] text-ivory xl:hidden"
            initial={reduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <div className="pattern-tribal pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
            <div className="relative flex flex-1 flex-col">
              <p className="mb-6 text-[0.62rem] font-bold uppercase tracking-[0.26em] text-gold/80">
                Retreat 2026 · Menu
              </p>
              <div className="flex flex-col divide-y divide-white/10 border-y border-white/10">
                {NAV_LINKS.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-center justify-between py-4 font-display text-xl font-bold tracking-tight text-white transition hover:text-gold"
                    initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index, duration: 0.3 }}
                  >
                    <span className="flex items-center gap-4">
                      <span className="text-[0.6rem] font-bold tracking-[0.15em] text-gold/55">
                        0{index + 1}
                      </span>
                      {link.label}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-gold/45 transition group-hover:text-gold"
                      aria-hidden="true"
                    />
                  </motion.a>
                ))}
              </div>

              <div className="mt-auto pt-8">
                <div className="mb-5 rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.19em] text-gold">
                    {EVENT.dateShort} · {EVENT.time}
                  </p>
                  <p className="mt-2 font-display text-lg font-bold">{EVENT.venue}</p>
                  <p className="mt-1 text-xs text-ivory/55">{EVENT.tagline}</p>
                </div>
                <button
                  type="button"
                  onClick={handleConfirm}
                  className="flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-forest-deep"
                >
                  Confirm your attendance
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
