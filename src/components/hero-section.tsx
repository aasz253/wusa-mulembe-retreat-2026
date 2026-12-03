"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, ArrowUpRight, CalendarDays, Clock3, MapPin } from "lucide-react";
import { EVENT, IMAGES } from "@/lib/event";
import { useAttendance } from "./attendance-context";

const reveal = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0 },
};

export default function HeroSection() {
  const { openModal } = useAttendance();
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.25]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate flex min-h-[100svh] overflow-hidden bg-forest-deep"
      aria-labelledby="hero-title"
    >
      <motion.div
        className="absolute inset-0 -z-10"
        style={reduceMotion ? undefined : { y: imageY }}
      >
        <Image
          src={IMAGES.hero.src}
          alt={IMAGES.hero.alt}
          fill
          priority
          sizes="100vw"
          className="scale-[1.06] object-cover object-[58%_42%]"
        />
        <div className="hero-vignette absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_18%,rgba(245,197,66,0.18),transparent_34%)]" />
      </motion.div>

      <div className="pattern-diamond pointer-events-none absolute inset-y-0 right-0 -z-[5] w-1/2 opacity-30" aria-hidden="true" />

      <motion.div
        className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pb-10 pt-32 sm:px-6 sm:pb-14 sm:pt-36 lg:px-8 lg:pb-20"
        style={reduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14">
          <motion.div
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.1, delayChildren: 0.15 }}
            className="max-w-4xl"
          >
            <motion.div
              variants={reveal}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 flex items-center gap-3 sm:mb-7"
            >
              <span className="h-px w-10 bg-gold sm:w-14" />
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.25em] text-gold sm:text-[0.67rem] sm:tracking-[0.3em]">
                Official WUSA regional gathering · 2026
              </p>
            </motion.div>

            <motion.p
              variants={reveal}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 font-editorial text-lg italic tracking-wide text-ivory/78 sm:text-2xl"
            >
              Western Kenya University Students Association
            </motion.p>

            <motion.h1
              id="hero-title"
              variants={reveal}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-black uppercase leading-[0.81] tracking-[-0.055em] text-white drop-shadow-[0_10px_40px_rgba(0,0,0,0.32)]"
            >
              <span className="block text-[clamp(3.3rem,12vw,9.4rem)]">Wusa</span>
              <span className="block text-[clamp(3.35rem,12.2vw,9.6rem)] text-gold">Mulembe</span>
              <span className="mt-1 flex items-center gap-3 text-[clamp(1.45rem,4.3vw,3.45rem)] leading-none tracking-[0.16em] text-ivory sm:gap-5">
                Retreat
                <span className="inline-block h-[2px] flex-1 bg-gradient-to-r from-gold/80 to-transparent" />
                2026
              </span>
            </motion.h1>

            <motion.div
              variants={reveal}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.58rem] font-bold uppercase tracking-[0.26em] text-gold sm:mt-5 sm:text-[0.68rem]"
            >
              {EVENT.tagline.split(" • ").map((word, index) => (
                <span key={word} className="flex items-center gap-3">
                  {index > 0 ? <span className="h-1 w-1 rounded-full bg-culture-red" /> : null}
                  {word}
                </span>
              ))}
            </motion.div>

            <motion.p
              variants={reveal}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-2xl text-pretty text-sm leading-6 text-ivory/78 sm:mt-7 sm:text-base sm:leading-7 lg:max-w-xl"
            >
              Bringing together university students from Kakamega, Bungoma, Vihiga, Busia and
              Trans Nzoia to celebrate culture, strengthen connections and build a united Western
              Kenya.
            </motion.p>

            <motion.div
              variants={reveal}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center"
            >
              <button
                type="button"
                onClick={openModal}
                className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-forest-deep shadow-[0_18px_45px_-14px_rgba(245,197,66,0.75)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#ffd964] sm:px-8"
              >
                Confirm your attendance
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
              <a
                href="#about"
                className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-white/28 bg-white/[0.055] px-6 py-4 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md transition duration-300 hover:border-gold/70 hover:bg-white/10 sm:px-8"
              >
                Explore the retreat
                <ArrowDown className="h-4 w-4 text-gold transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
              </a>
            </motion.div>

            <motion.div
              variants={reveal}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 grid max-w-2xl grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/15 bg-white/15 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ivory/85 sm:mt-10 sm:grid-cols-3 sm:text-[0.66rem]"
            >
              <div className="flex items-center gap-2.5 bg-forest-deep/55 px-3.5 py-3 backdrop-blur-md">
                <CalendarDays className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                {EVENT.dateShort}
              </div>
              <div className="flex items-center gap-2.5 bg-forest-deep/55 px-3.5 py-3 backdrop-blur-md">
                <Clock3 className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                {EVENT.time}
              </div>
              <div className="flex items-center gap-2.5 bg-forest-deep/55 px-3.5 py-3 backdrop-blur-md">
                <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                {EVENT.venue}
              </div>
            </motion.div>
          </motion.div>

          <motion.aside
            initial={reduceMotion ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block"
          >
            <div className="glass-panel relative overflow-hidden rounded-[1.65rem] p-6">
              <div className="pattern-dots absolute inset-0 opacity-30" aria-hidden="true" />
              <div className="relative">
                <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-5">
                  <div>
                    <p className="text-[0.6rem] font-bold uppercase tracking-[0.25em] text-gold">
                      The date
                    </p>
                    <p className="mt-2 font-display text-5xl font-black leading-none tracking-[-0.06em] text-white">
                      05
                    </p>
                    <p className="mt-1 text-[0.65rem] font-bold uppercase tracking-[0.24em] text-ivory/65">
                      December 2026
                    </p>
                  </div>
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/35 bg-gold/10 font-editorial text-lg italic text-gold">
                    &apos;26
                  </span>
                </div>
                <p className="mt-5 text-[0.6rem] font-bold uppercase tracking-[0.22em] text-gold/75">
                  Five counties. One community.
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {EVENT.counties.map((county) => (
                    <span
                      key={county}
                      className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[0.58rem] font-semibold text-ivory/80"
                    >
                      {county}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4">
                  <span className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-ivory/50">
                    {EVENT.slogan}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-culture-red shadow-[0_0_0_4px_rgba(217,35,35,0.14)]" />
                </div>
              </div>
            </div>
          </motion.aside>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-8 flex items-center justify-between gap-4 border-t border-white/12 pt-4 sm:mt-10"
        >
          <a
            href="#countdown"
            className="group flex items-center gap-2 text-[0.58rem] font-bold uppercase tracking-[0.22em] text-ivory/50 transition hover:text-gold"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full border border-white/20 transition group-hover:border-gold/60">
              <ArrowDown className="h-3 w-3" aria-hidden="true" />
            </span>
            Scroll to discover
          </a>
          <p className="hidden font-editorial text-sm italic text-ivory/45 sm:block">
            {EVENT.theme}
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
