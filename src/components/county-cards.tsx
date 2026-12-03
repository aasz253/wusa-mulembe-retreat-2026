"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./section-heading";

type MotifProps = { className?: string };

function SunMotif({ className = "" }: MotifProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <circle cx="100" cy="100" r="34" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="100" cy="100" r="54" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 6" />
      {Array.from({ length: 16 }).map((_, index) => (
        <line
          key={index}
          x1="100"
          y1="24"
          x2="100"
          y2="36"
          stroke="currentColor"
          strokeWidth="1.4"
          transform={`rotate(${index * 22.5} 100 100)`}
        />
      ))}
    </svg>
  );
}

function DrumMotif({ className = "" }: MotifProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <ellipse cx="100" cy="70" rx="48" ry="16" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M52 70v60c0 9 21.5 16 48 16s48-7 48-16V70" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M64 138 50 172M136 138l14 34M82 148l-9 28M118 148l9 28" stroke="currentColor" strokeWidth="1" />
      <path d="M66 84c18 10 50 10 68 0M66 100c18 10 50 10 68 0M66 116c18 10 50 10 68 0" fill="none" stroke="currentColor" strokeWidth="0.7" opacity="0.7" />
    </svg>
  );
}

function HillsMotif({ className = "" }: MotifProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <path d="M-10 150c34-58 64-58 98 0M62 170c35-65 74-65 108 0M110 132c26-42 52-42 78 0" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M-10 176c40-38 70-38 110 0M76 188c37-45 72-45 110 0" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.65" />
      <circle cx="144" cy="54" r="10" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

function BasketMotif({ className = "" }: MotifProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <path d="M38 72h124l-14 92H52L38 72Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M48 91h104M52 111h96M56 131h88M60 151h80" stroke="currentColor" strokeWidth="0.8" />
      <path d="M64 72 80 164M88 72l8 92M112 72l-8 92M136 72l-16 92" stroke="currentColor" strokeWidth="0.8" />
      <path d="M62 70c5-28 26-42 46-42s42 14 46 42" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

function MountainMotif({ className = "" }: MotifProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <path d="M8 168 72 54l36 63 26-40 58 91H8Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="m58 78 14 24 12-10 10 18" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.7" />
      <path d="M8 168h184" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="152" cy="48" r="12" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

const COUNTIES = [
  {
    name: "Kakamega",
    nickname: "The heartland",
    note: "Where the forest meets a thriving student spirit.",
    Motif: SunMotif,
    tone: "bg-[#064E32]",
    text: "text-ivory",
    accent: "text-gold",
    muted: "text-ivory/55",
  },
  {
    name: "Bungoma",
    nickname: "The rhythm",
    note: "A proud culture of music, movement and hospitality.",
    Motif: DrumMotif,
    tone: "bg-[#0B5C3D]",
    text: "text-ivory",
    accent: "text-gold",
    muted: "text-ivory/55",
  },
  {
    name: "Vihiga",
    nickname: "The green hills",
    note: "Rolling landscapes and a deep sense of community.",
    Motif: HillsMotif,
    tone: "bg-[#F5C542]",
    text: "text-forest-deep",
    accent: "text-culture-red",
    muted: "text-forest/60",
  },
  {
    name: "Busia",
    nickname: "The crossroads",
    note: "A borderland of enterprise, connection and culture.",
    Motif: BasketMotif,
    tone: "bg-[#0A4A33]",
    text: "text-ivory",
    accent: "text-gold",
    muted: "text-ivory/55",
  },
  {
    name: "Trans Nzoia",
    nickname: "The highlands",
    note: "Wide horizons and a generous, welcoming spirit.",
    Motif: MountainMotif,
    tone: "bg-[#D9A928]",
    text: "text-forest-deep",
    accent: "text-forest-deep/70",
    muted: "text-forest/65",
  },
] as const;

export default function CountyCards() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="counties" aria-labelledby="counties-title" className="relative overflow-hidden bg-ivory-deep py-20 sm:py-28 lg:py-32">
      <div className="pattern-diamond pointer-events-none absolute inset-x-0 top-0 h-40 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Our region"
            title={
              <span id="counties-title">
                One region.
                <br />
                Five counties.
                <span className="font-editorial font-medium italic text-forest"> One community.</span>
              </span>
            }
            description="From the forest heartland to the highlands, every county brings its own story, energy and pride. Together, they make Western Kenya unstoppable."
          />
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex shrink-0 items-center gap-3 self-start rounded-full border border-forest/15 bg-white/60 px-4 py-2.5 lg:self-end"
          >
            <span className="flex -space-x-2" aria-hidden="true">
              {["K", "B", "V", "B", "T"].map((letter, index) => (
                <span
                  key={`${letter}-${index}`}
                  className="grid h-7 w-7 place-items-center rounded-full border-2 border-ivory-deep bg-forest text-[0.55rem] font-bold text-gold"
                >
                  {letter}
                </span>
              ))}
            </span>
            <span className="text-[0.58rem] font-bold uppercase tracking-[0.18em] text-forest/60">
              United by identity
            </span>
          </motion.div>
        </div>

        <div className="relative mt-12 sm:mt-16">
          <div className="county-line absolute left-0 right-0 top-[5.5rem] hidden h-px lg:block" aria-hidden="true" />
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5 lg:gap-3 xl:gap-4">
            {COUNTIES.map((county, index) => {
              const isLast = index === COUNTIES.length - 1;
              return (
                <motion.article
                  key={county.name}
                  initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={`group relative isolate flex min-h-[15.5rem] flex-col justify-between overflow-hidden rounded-[1.4rem] p-4 shadow-card transition duration-500 hover:-translate-y-1.5 hover:shadow-premium sm:min-h-[17rem] sm:p-5 ${
                    county.tone
                  } ${county.text} ${index % 2 === 1 ? "lg:translate-y-7" : ""} ${
                    isLast ? "col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div className="pointer-events-none absolute -right-10 -top-8 h-40 w-40 opacity-[0.22] transition duration-700 group-hover:rotate-6 group-hover:scale-110 sm:h-48 sm:w-48">
                    <county.Motif className="h-full w-full" />
                  </div>
                  <div className="relative flex items-start justify-between">
                    <span className={`font-editorial text-sm italic ${county.muted}`}>
                      0{index + 1}
                    </span>
                    <span
                      className={`grid h-8 w-8 place-items-center rounded-full border border-current/20 opacity-70 transition duration-300 group-hover:opacity-100 ${county.accent}`}
                    >
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="relative mt-12">
                    <p className={`text-[0.55rem] font-bold uppercase tracking-[0.2em] ${county.accent}`}>
                      {county.nickname}
                    </p>
                    <h3 className="mt-1.5 font-display text-[clamp(1.25rem,3vw,1.75rem)] font-black leading-none tracking-[-0.045em]">
                      {county.name}
                    </h3>
                    <p className={`mt-3 max-w-[15rem] text-[0.7rem] leading-5 ${county.muted}`}>
                      {county.note}
                    </p>
                  </div>

                  <div className="relative mt-4 flex items-center gap-2">
                    <span className={`h-1 w-6 rounded-full ${county.accent} bg-current`} />
                    <span className={`h-1 w-1 rounded-full ${county.accent} bg-current opacity-50`} />
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        <div className="mt-14 hidden justify-center lg:flex">
          <p className="flex items-center gap-3 text-[0.6rem] font-bold uppercase tracking-[0.22em] text-forest/40">
            <span className="h-px w-10 bg-forest/20" />
            Different counties · Shared identity · Stronger together
            <span className="h-px w-10 bg-forest/20" />
          </p>
        </div>
      </div>
    </section>
  );
}
