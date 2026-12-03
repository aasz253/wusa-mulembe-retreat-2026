"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Clock3, Sparkles } from "lucide-react";
import { EVENT, TARGET_TIME } from "@/lib/event";
import { useAttendance } from "./attendance-context";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
};

const UNITS = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
] as const;

function getTimeLeft(): TimeLeft {
  const total = Math.max(0, TARGET_TIME - Date.now());
  return {
    total,
    days: Math.floor(total / 86_400_000),
    hours: Math.floor((total / 3_600_000) % 24),
    minutes: Math.floor((total / 60_000) % 60),
    seconds: Math.floor((total / 1_000) % 60),
  };
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const { openModal } = useAttendance();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const tick = () => setTimeLeft(getTimeLeft());
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const expired = timeLeft !== null && timeLeft.total <= 0;

  return (
    <section
      id="countdown"
      aria-labelledby="countdown-title"
      className="relative isolate overflow-hidden bg-forest py-16 text-ivory sm:py-20 lg:py-24"
    >
      <div className="pattern-tribal pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="absolute -left-32 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-gold/8 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -right-24 top-10 h-80 w-80 rounded-full border border-gold/12"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 flex items-center justify-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.28em] text-gold">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            The countdown is on
          </p>
          <h2
            id="countdown-title"
            className="text-balance font-display text-3xl font-black uppercase leading-[1.02] tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.4rem]"
          >
            The countdown to <span className="text-gold">Mulembe Retreat!</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-6 text-ivory/65 sm:text-base sm:leading-7">
            The moment is approaching. Get ready to celebrate unity, leadership and empowerment.
          </p>
        </motion.div>

        {timeLeft === null ? (
          <div
            className="mx-auto mt-9 grid max-w-4xl grid-cols-4 gap-2 sm:mt-12 sm:gap-4"
            aria-hidden="true"
          >
            {UNITS.map((unit) => (
              <div
                key={unit.key}
                className="rounded-2xl border border-white/12 bg-white/[0.055] px-1 py-5 text-center backdrop-blur-sm sm:rounded-3xl sm:px-4 sm:py-7"
              >
                <span className="block font-display text-[clamp(1.7rem,7vw,4.6rem)] font-black leading-none tracking-[-0.05em] text-gold/35">
                  --
                </span>
                <span className="mt-2 block text-[0.5rem] font-bold uppercase tracking-[0.24em] text-ivory/35 sm:text-[0.62rem]">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        ) : expired ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mt-10 max-w-3xl rounded-[1.75rem] border border-gold/35 bg-gold/10 p-6 text-center shadow-[0_20px_60px_-20px_rgba(0,0,0,0.3)] sm:p-9"
            role="status"
          >
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.26em] text-gold">
              The wait is over
            </p>
            <p className="mt-3 font-display text-2xl font-black uppercase leading-tight tracking-[-0.03em] text-white sm:text-4xl">
              Mulembe Retreat 2026 is here!
            </p>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-ivory/75">
              The Farm Hotel is alive with culture, connection and possibility. Join us at 10:00 AM
              EAT — come one, come all!
            </p>
            <button
              type="button"
              onClick={openModal}
              className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-[0.68rem] font-extrabold uppercase tracking-[0.15em] text-forest-deep transition hover:bg-[#ffd964]"
            >
              Confirm your attendance
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>
        ) : (
          <>
            <div
              className="mx-auto mt-9 grid max-w-4xl grid-cols-4 gap-2 sm:mt-12 sm:gap-4"
              role="timer"
              aria-live="off"
              aria-label={`${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.minutes} minutes and ${timeLeft.seconds} seconds until the WUSA Mulembe Retreat 2026`}
            >
              {UNITS.map((unit, index) => {
                const value = timeLeft[unit.key];
                const display = String(value).padStart(2, "0");
                return (
                  <motion.div
                    key={unit.key}
                    initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ delay: index * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="group relative overflow-hidden rounded-2xl border border-gold/20 bg-white/[0.055] px-1 py-5 text-center shadow-[0_18px_40px_-24px_rgba(0,0,0,0.5)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-gold/45 hover:bg-white/[0.075] sm:rounded-3xl sm:px-4 sm:py-7"
                  >
                    <div
                      className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-gold/80 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="relative flex h-[1.1em] items-center justify-center overflow-hidden font-display text-[clamp(1.85rem,7.7vw,4.8rem)] font-black leading-none tracking-[-0.06em] text-gold number-tabular sm:h-auto">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={display}
                          initial={reduceMotion ? false : { y: "45%", opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={reduceMotion ? { opacity: 0 } : { y: "-45%", opacity: 0 }}
                          transition={{ duration: 0.22, ease: "easeOut" }}
                          className="block"
                          aria-hidden="true"
                        >
                          {display}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                    <span className="mt-2 block text-[0.47rem] font-bold uppercase tracking-[0.18em] text-ivory/55 sm:mt-3 sm:text-[0.64rem] sm:tracking-[0.24em]">
                      {unit.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
            <p className="sr-only" aria-live="off">
              {timeLeft.days} days, {timeLeft.hours} hours, {timeLeft.minutes} minutes and{" "}
              {timeLeft.seconds} seconds until the WUSA Mulembe Retreat 2026.
            </p>
          </>
        )}

        <div className="mt-7 flex flex-col items-center justify-center gap-2 text-center text-[0.62rem] font-semibold uppercase tracking-[0.17em] text-ivory/45 sm:mt-9 sm:flex-row sm:gap-4">
          <span className="flex items-center gap-2">
            <Clock3 className="h-3.5 w-3.5 text-gold/75" aria-hidden="true" />
            {EVENT.dateLong} · {EVENT.time}
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-gold/40 sm:block" aria-hidden="true" />
          <span>{EVENT.timezone}</span>
        </div>
      </div>
    </section>
  );
}
