"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Crown, HeartHandshake, Sparkles, UsersRound, UtensilsCrossed } from "lucide-react";
import { IMAGES } from "@/lib/event";
import SectionHeading from "./section-heading";

const highlights = [
  {
    number: "03",
    title: "Leadership and Empowerment",
    copy: "Encourage collaboration, leadership and personal development.",
    icon: Crown,
    className: "bg-forest text-ivory",
    iconClass: "text-gold",
    titleClass: "text-white",
    copyClass: "text-ivory/60",
  },
  {
    number: "04",
    title: "Unity and Togetherness",
    copy: "Strengthen relationships among Western Kenya university students.",
    icon: HeartHandshake,
    className: "bg-ivory-deep text-forest-deep",
    iconClass: "text-culture-red",
    titleClass: "text-forest-deep",
    copyClass: "text-forest/60",
  },
  {
    number: "05",
    title: "Food and Hospitality",
    copy: "Free food and traditional busa will be served with genuine Western Kenyan warmth.",
    icon: UtensilsCrossed,
    className: "bg-gold text-forest-deep",
    iconClass: "text-forest-deep",
    titleClass: "text-forest-deep",
    copyClass: "text-forest/70",
  },
] as const;

export default function EventHighlights() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="highlights" aria-labelledby="highlights-title" className="relative overflow-hidden bg-ivory py-20 sm:py-28 lg:py-32">
      <div className="pointer-events-none absolute right-0 top-24 h-80 w-80 translate-x-1/3 rounded-full border border-gold/20" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Event highlights"
            title={<span id="highlights-title">What to expect</span>}
            description="A day shaped by culture, conversation and community. Come for the connection; leave with a wider circle and a stronger sense of belonging."
          />
          <p className="hidden max-w-[13rem] text-right text-[0.6rem] font-bold uppercase leading-6 tracking-[0.18em] text-forest/40 lg:block">
            A regional gathering
            <br />
            with purpose
          </p>
        </div>

        <div className="mt-11 grid gap-3 sm:mt-14 sm:gap-4 lg:grid-cols-6">
          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="group relative isolate min-h-[20rem] overflow-hidden rounded-[1.6rem] bg-forest-deep shadow-card sm:min-h-[23rem] lg:col-span-3"
          >
            <Image
              src={IMAGES.networking.src}
              alt={IMAGES.networking.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition duration-700 group-hover:scale-[1.035]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#02291b]/95 via-[#02291b]/30 to-transparent" />
            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
              <span className="rounded-full border border-white/20 bg-black/15 px-3 py-1.5 text-[0.55rem] font-bold uppercase tracking-[0.2em] text-gold backdrop-blur-md">
                Highlight 02
              </span>
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/10 text-gold backdrop-blur-md">
                <UsersRound className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-5 text-ivory sm:p-7">
              <h3 className="font-display text-2xl font-black tracking-[-0.035em] text-white sm:text-3xl">
                Student Networking
              </h3>
              <p className="mt-2 max-w-md text-sm leading-6 text-ivory/70">
                Meet university students from different institutions and counties. Exchange ideas,
                build friendships and grow your network.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-[0.58rem] font-bold uppercase tracking-[0.2em] text-gold">
                Connect beyond campus
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </div>
          </motion.article>

          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="group relative isolate min-h-[20rem] overflow-hidden rounded-[1.6rem] bg-[#3b2619] shadow-card sm:min-h-[23rem] lg:col-span-3"
          >
            <Image
              src={IMAGES.food.src}
              alt={IMAGES.food.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition duration-700 group-hover:scale-[1.035]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#201208]/95 via-[#2e1d0d]/25 to-transparent" />
            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
              <span className="rounded-full border border-white/20 bg-black/15 px-3 py-1.5 text-[0.55rem] font-bold uppercase tracking-[0.2em] text-gold backdrop-blur-md">
                Highlight 05
              </span>
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/10 text-gold backdrop-blur-md">
                <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-5 text-ivory sm:p-7">
              <h3 className="font-display text-2xl font-black tracking-[-0.035em] text-white sm:text-3xl">
                Food and Hospitality
              </h3>
              <p className="mt-2 max-w-md text-sm leading-6 text-ivory/72">
                Free food and traditional busa will be served. Pull up a seat, share a meal and
                experience the warmth that makes Western Kenya feel like home.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-[0.58rem] font-bold uppercase tracking-[0.2em] text-gold">
                Come hungry · Leave full
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </div>
          </motion.article>

          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="group relative overflow-hidden rounded-[1.6rem] bg-forest p-5 text-ivory shadow-card transition duration-500 hover:-translate-y-1 hover:bg-forest-deep sm:p-6 lg:col-span-2"
          >
            <div className="pattern-dots absolute inset-0 opacity-25" aria-hidden="true" />
            <div className="relative flex h-full min-h-[12rem] flex-col justify-between">
              <div className="flex items-start justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-gold/25 bg-gold/10 text-gold">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-editorial text-sm italic text-gold/55">01</span>
              </div>
              <div className="mt-10">
                <h3 className="font-display text-xl font-bold leading-tight text-white">
                  Cultural Celebration
                </h3>
                <p className="mt-2 text-xs leading-5 text-ivory/60">
                  Experience cultural identity, traditions and interaction.
                </p>
              </div>
            </div>
          </motion.article>

          {highlights.map((highlight, index) => (
            <motion.article
              key={highlight.number}
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: 0.16 + index * 0.06, duration: 0.5 }}
              className={`group relative overflow-hidden rounded-[1.6rem] p-5 shadow-card transition duration-500 hover:-translate-y-1 hover:shadow-premium sm:p-6 lg:col-span-2 ${highlight.className}`}
            >
              <div className="pointer-events-none absolute -bottom-8 -right-8 h-32 w-32 rounded-full border border-current/10 opacity-40 transition duration-700 group-hover:scale-110" aria-hidden="true" />
              <div className="relative flex h-full min-h-[12rem] flex-col justify-between">
                <div className="flex items-start justify-between">
                  <span className={`grid h-11 w-11 place-items-center rounded-full border border-current/15 ${highlight.iconClass}`}>
                    <highlight.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className={`font-editorial text-sm italic opacity-55 ${highlight.titleClass}`}>
                    {highlight.number}
                  </span>
                </div>
                <div className="mt-10">
                  <h3 className={`font-display text-xl font-bold leading-tight ${highlight.titleClass}`}>
                    {highlight.title}
                  </h3>
                  <p className={`mt-2 text-xs leading-5 ${highlight.copyClass}`}>{highlight.copy}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
