"use client";

import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { EVENT, NAV_LINKS } from "@/lib/event";
import { useAttendance } from "./attendance-context";
import Logo from "./logo";

export default function Footer() {
  const { openModal } = useAttendance();
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative overflow-hidden bg-[#021d13] text-ivory">
      <div className="african-band" aria-hidden="true" />
      <div className="pattern-tribal pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 -top-24 h-96 w-96 rounded-full border border-gold/10" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 sm:pt-16 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1fr] lg:gap-8">
          <div>
            <a href="#home" className="inline-block rounded-lg" aria-label="WUSA home">
              <Logo light />
            </a>
            <p className="mt-5 max-w-xs font-editorial text-lg italic leading-snug text-gold/90">
              {EVENT.theme}
            </p>
            <p className="mt-3 text-[0.6rem] font-bold uppercase tracking-[0.22em] text-ivory/40">
              {EVENT.tagline}
            </p>
            <button
              type="button"
              onClick={openModal}
              className="group mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-gold transition hover:bg-gold hover:text-forest-deep"
            >
              Confirm attendance
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          </div>

          <div>
            <h2 className="text-[0.58rem] font-bold uppercase tracking-[0.24em] text-gold/70">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="animated-underline text-sm text-ivory/65 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[0.58rem] font-bold uppercase tracking-[0.24em] text-gold/70">
              The retreat
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-ivory/65">
              <li>
                <span className="block text-[0.55rem] font-bold uppercase tracking-[0.17em] text-ivory/35">
                  Date
                </span>
                <span className="mt-1 block">{EVENT.dateLong}</span>
              </li>
              <li>
                <span className="block text-[0.55rem] font-bold uppercase tracking-[0.17em] text-ivory/35">
                  Time
                </span>
                <span className="mt-1 block">{EVENT.time}</span>
              </li>
              <li>
                <span className="block text-[0.55rem] font-bold uppercase tracking-[0.17em] text-ivory/35">
                  Venue
                </span>
                <span className="mt-1 block">{EVENT.venue}</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[0.58rem] font-bold uppercase tracking-[0.24em] text-gold/70">
              Contact
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-6 text-ivory/60">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold/70" aria-hidden="true" />
                <span>
                  {EVENT.venue}
                  <span className="mt-0.5 block text-xs text-ivory/35">Western Kenya, Kenya</span>
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold/70" aria-hidden="true" />
                <span>
                  For official event enquiries, contact your university&apos;s WUSA
                  representative.
                </span>
              </p>
              <p className="rounded-xl border border-white/10 bg-white/[0.035] px-3.5 py-3 text-[0.68rem] leading-5 text-ivory/40">
                Official WUSA phone, email and social media handles will be published by the
                association. No unofficial contact details are listed here.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.62rem] leading-5 text-ivory/35">
            © {year} Western Kenya University Students Association (WUSA). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.58rem] font-bold uppercase tracking-[0.16em] text-ivory/30">
            <span>{EVENT.slogan}</span>
            <span className="h-1 w-1 rounded-full bg-gold/40" aria-hidden="true" />
            <span>Mulembe Retreat 2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
