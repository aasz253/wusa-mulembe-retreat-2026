"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { EVENT } from "@/lib/event";
import { useAttendance } from "./attendance-context";

export default function FinalCTA() {
  const { openModal } = useAttendance();
  const reduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="final-cta-title" className="relative overflow-hidden bg-ivory px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-forest-deep px-5 py-14 text-center text-ivory shadow-premium sm:px-10 sm:py-20 lg:py-24">
        <div className="pattern-tribal pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="pattern-diamond pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full border border-gold/20" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-10 -top-10 h-52 w-52 rounded-full border border-gold/15" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full border border-gold/15" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-gold-deep via-gold to-gold-deep" aria-hidden="true" />

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-4xl"
        >
          <p className="mb-5 flex items-center justify-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.28em] text-gold">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            An open invitation
          </p>

          <h2
            id="final-cta-title"
            className="text-balance font-display text-[clamp(2.15rem,6.4vw,5rem)] font-black uppercase leading-[0.92] tracking-[-0.055em] text-white"
          >
            Western Kenya,
            <span className="mt-1 block text-gold">let&apos;s come together!</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-pretty font-editorial text-lg italic leading-relaxed text-ivory/72 sm:text-2xl">
            One region. Different universities. Shared identity. A stronger future.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={openModal}
              className="group inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 text-[0.68rem] font-extrabold uppercase tracking-[0.17em] text-forest-deep shadow-[0_18px_45px_-14px_rgba(245,197,66,0.6)] transition hover:-translate-y-0.5 hover:bg-[#ffd964] sm:w-auto sm:px-9"
            >
              Confirm your attendance
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
            <a
              href="#home"
              className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.045] px-7 py-4 text-[0.66rem] font-bold uppercase tracking-[0.17em] text-white transition hover:border-gold/60 hover:bg-white/10 sm:w-auto sm:px-8"
            >
              Back to the top
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-ivory/45">
            <span>{EVENT.dateShort}</span>
            <span className="h-1 w-1 rounded-full bg-gold/60" aria-hidden="true" />
            <span>{EVENT.time}</span>
            <span className="h-1 w-1 rounded-full bg-gold/60" aria-hidden="true" />
            <span>{EVENT.venue}</span>
          </div>
        </motion.div>

        <div className="relative mt-11 overflow-hidden border-y border-gold/20 py-4">
          <div className={`marquee-track flex w-max items-center gap-8 ${reduceMotion ? "" : "animate-marquee"}`}>
            {Array.from({ length: 4 }).map((_, index) => (
              <p
                key={index}
                className="flex shrink-0 items-center gap-8 font-display text-sm font-black uppercase tracking-[0.32em] text-gold/65 sm:text-base"
              >
                Come one, come all
                <span className="h-1.5 w-1.5 rounded-full bg-culture-red" aria-hidden="true" />
                Unity
                <span className="h-1.5 w-1.5 rounded-full bg-gold/50" aria-hidden="true" />
                Leadership
                <span className="h-1.5 w-1.5 rounded-full bg-gold/50" aria-hidden="true" />
                Empowerment
                <span className="h-1.5 w-1.5 rounded-full bg-culture-red" aria-hidden="true" />
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
