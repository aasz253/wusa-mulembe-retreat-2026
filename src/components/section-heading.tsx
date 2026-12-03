"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className = "",
}: Props) {
  const reduceMotion = useReducedMotion();
  const centered = align === "center";

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`${centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} ${className}`}
    >
      <p
        className={`mb-4 flex items-center gap-3 text-[0.62rem] font-bold uppercase tracking-[0.27em] ${
          centered ? "justify-center" : ""
        } ${light ? "text-gold" : "text-forest/55"}`}
      >
        <span className={`h-px w-7 ${light ? "bg-gold/75" : "bg-gold-deep"}`} />
        {eyebrow}
        {centered ? <span className={`h-px w-7 ${light ? "bg-gold/75" : "bg-gold-deep"}`} /> : null}
      </p>
      <h2
        className={`text-balance font-display text-[clamp(1.95rem,5vw,3.5rem)] font-black uppercase leading-[1.02] tracking-[-0.045em] ${
          light ? "text-white" : "text-forest-deep"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-pretty text-sm leading-7 sm:text-base sm:leading-[1.8] ${
            light ? "text-ivory/65" : "text-forest/68"
          }`}
        >
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
