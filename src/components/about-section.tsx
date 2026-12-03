"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, HeartHandshake, Quote, Sprout } from "lucide-react";
import { EVENT, IMAGES } from "@/lib/event";
import SectionHeading from "./section-heading";

const values = [
  {
    icon: HeartHandshake,
    title: "Shared identity",
    copy: "A home for the cultures, stories and ambition that connect Western Kenya.",
  },
  {
    icon: Sprout,
    title: "Lasting connections",
    copy: "New friendships and networks that continue long after the retreat.",
  },
];

export default function AboutSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-ivory py-20 sm:py-28 lg:py-32">
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full border border-forest/8" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-12 top-36 h-40 w-40 rounded-full border border-gold/20" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-forest/15 to-transparent" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-20 lg:px-8">
        <div>
          <SectionHeading
            eyebrow="About the retreat"
            title={
              <span id="about-title">
                More than a retreat.
                <span className="mt-1 block font-editorial font-medium italic tracking-[-0.025em] text-forest">
                  A united student community.
                </span>
              </span>
            }
            description="The WUSA Mulembe Retreat is a gathering designed to bring together university students from across Western Kenya. It provides an opportunity to celebrate our shared cultural identity, develop meaningful connections, exchange ideas and strengthen unity among students."
          />

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.1, duration: 0.55 }}
            className="mt-5 max-w-2xl text-pretty text-sm leading-7 text-forest/68 sm:text-base sm:leading-[1.8]"
          >
            Through cultural interaction, leadership, networking and empowerment, WUSA seeks to
            build stronger relationships among university communities across the region — turning
            five counties into one connected student family.
          </motion.p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: 0.12 + index * 0.08, duration: 0.5 }}
                className="group rounded-2xl border border-forest/10 bg-white/65 p-4 shadow-[0_14px_40px_-30px_rgba(3,59,39,0.4)] transition duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:bg-white"
              >
                <value.icon className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                <h3 className="mt-3 font-display text-sm font-bold text-forest-deep">{value.title}</h3>
                <p className="mt-1.5 text-xs leading-5 text-forest/60">{value.copy}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#highlights"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-white shadow-[0_14px_35px_-16px_rgba(6,78,50,0.75)] transition hover:-translate-y-0.5 hover:bg-forest-deep"
            >
              Discover what to expect
              <ArrowUpRight className="h-4 w-4 text-gold transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-forest/45">
              {EVENT.counties.length} counties · One community
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-xl lg:max-w-none"
        >
          <div className="absolute -left-3 -top-3 h-24 w-24 rounded-tl-[2rem] border-l-2 border-t-2 border-gold sm:-left-4 sm:-top-4 sm:h-32 sm:w-32" aria-hidden="true" />
          <div className="absolute -bottom-3 -right-3 h-28 w-28 rounded-br-[2rem] border-b-2 border-r-2 border-forest/25 sm:-bottom-4 sm:-right-4 sm:h-36 sm:w-36" aria-hidden="true" />

          <figure className="relative overflow-hidden rounded-[1.75rem] shadow-premium">
            <div className="relative aspect-[4/5] sm:aspect-[5/5.3]">
              <Image
                src={IMAGES.culture.src}
                alt={IMAGES.culture.alt}
                fill
                sizes="(max-width: 1024px) 92vw, 46vw"
                className="object-cover transition duration-700 hover:scale-[1.025]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-transparent to-transparent" />
            </div>

            <figcaption className="absolute inset-x-0 bottom-0 p-5 text-ivory sm:p-7">
              <div className="flex items-start gap-3">
                <Quote className="mt-0.5 h-6 w-6 shrink-0 fill-gold/20 text-gold" aria-hidden="true" />
                <div>
                  <p className="font-editorial text-lg italic leading-snug text-white sm:text-xl">
                    Our culture is not a footnote. It is the foundation of who we are.
                  </p>
                  <p className="mt-2 text-[0.58rem] font-bold uppercase tracking-[0.2em] text-gold/80">
                    WUSA · Western Kenya
                  </p>
                </div>
              </div>
            </figcaption>
          </figure>

          <div className="absolute -right-2 top-5 rounded-2xl border border-white/20 bg-forest-deep/90 px-4 py-3 text-center shadow-xl backdrop-blur-md sm:-right-5 sm:top-8 sm:px-5 sm:py-4">
            <p className="font-display text-2xl font-black leading-none text-gold sm:text-3xl">05</p>
            <p className="mt-1 text-[0.48rem] font-bold uppercase tracking-[0.17em] text-ivory/65">
              Dec · 2026
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
