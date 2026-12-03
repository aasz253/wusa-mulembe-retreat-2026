"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Clock3, MapPin } from "lucide-react";
import { EVENT, IMAGES } from "@/lib/event";
import { useAttendance } from "./attendance-context";
import SectionHeading from "./section-heading";

const details = [
  {
    label: "Date",
    value: EVENT.dateLong,
    note: "One day. One region. One shared celebration.",
    icon: CalendarDays,
    accent: "text-gold",
  },
  {
    label: "Time",
    value: EVENT.time,
    note: EVENT.timezone,
    icon: Clock3,
    accent: "text-gold",
  },
  {
    label: "Venue",
    value: EVENT.venue,
    note: "Directions will be shared by the official WUSA team.",
    icon: MapPin,
    accent: "text-gold",
  },
] as const;

export default function EventDetails() {
  const { openModal } = useAttendance();
  const reduceMotion = useReducedMotion();

  return (
    <section id="venue" aria-labelledby="details-title" className="relative isolate overflow-hidden bg-forest-deep py-20 text-ivory sm:py-28 lg:py-32">
      <div className="pattern-tribal pointer-events-none absolute inset-0 opacity-55" aria-hidden="true" />
      <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-gold/7 blur-3xl" aria-hidden="true" />
      <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-forest/50 to-transparent" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="absolute -left-3 -top-3 h-24 w-24 rounded-tl-[2rem] border-l border-t border-gold/60" aria-hidden="true" />
          <figure className="relative overflow-hidden rounded-[1.75rem] shadow-[0_35px_80px_-30px_rgba(0,0,0,0.65)]">
            <div className="relative aspect-[4/4.6] sm:aspect-[4/3.4] lg:aspect-[4/4.5]">
              <Image
                src={IMAGES.venue.src}
                alt={IMAGES.venue.alt}
                fill
                sizes="(max-width: 1024px) 92vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#02291b]/90 via-transparent to-[#02291b]/10" />
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.22em] text-gold">
                The setting
              </p>
              <p className="mt-2 max-w-sm font-editorial text-xl italic leading-snug text-white sm:text-2xl">
                Green lawns. Open skies. Room to connect.
              </p>
              <p className="mt-3 text-[0.58rem] leading-4 text-ivory/45">
                Representative outdoor garden setting. Official venue: {EVENT.venue}.
              </p>
            </figcaption>
          </figure>

          <div className="absolute -bottom-5 -right-2 rounded-2xl border border-gold/20 bg-[#021d13]/90 px-4 py-3 shadow-xl backdrop-blur-md sm:-right-4 sm:px-5">
            <p className="text-[0.5rem] font-bold uppercase tracking-[0.18em] text-gold/70">
              Venue
            </p>
            <p className="mt-1 font-display text-sm font-bold text-white">{EVENT.venue}</p>
          </div>
        </motion.div>

        <div>
          <SectionHeading
            light
            eyebrow="Event details"
            title={
              <span id="details-title">
                The essentials.
                <span className="block font-editorial font-medium italic tracking-[-0.02em] text-gold">
                  Everything you need.
                </span>
              </span>
            }
            description="Mark the date, set your alarm for 10:00 AM EAT and make your way to The Farm Hotel. The rest is connection, culture and community."
          />

          <div className="mt-8 grid gap-3 sm:mt-10">
            {details.map((detail, index) => (
              <motion.div
                key={detail.label}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: index * 0.07, duration: 0.5 }}
                className="group flex items-start gap-4 rounded-2xl border border-white/12 bg-white/[0.045] p-4 backdrop-blur-sm transition duration-300 hover:border-gold/35 hover:bg-white/[0.07] sm:items-center sm:p-5"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/25 bg-gold/10 text-gold">
                  <detail.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[0.56rem] font-bold uppercase tracking-[0.23em] text-gold/65">
                    {detail.label}
                  </p>
                  <p className="mt-1 font-display text-base font-bold leading-snug text-white sm:text-lg">
                    {detail.value}
                  </p>
                  <p className="mt-1 text-[0.68rem] leading-5 text-ivory/45">{detail.note}</p>
                </div>
                <span className="hidden font-editorial text-sm italic text-ivory/20 sm:block">
                  0{index + 1}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={openModal}
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-forest-deep shadow-[0_16px_36px_-15px_rgba(245,197,66,0.7)] transition hover:-translate-y-0.5 hover:bg-[#ffd964]"
            >
              Confirm attendance
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
            <p className="max-w-[16rem] text-[0.62rem] leading-5 text-ivory/40">
              Attendance is completed through the official WUSA Google Form.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
