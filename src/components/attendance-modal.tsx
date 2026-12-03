"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Clock3, MapPin, ShieldCheck, X } from "lucide-react";
import { EVENT, IMAGES } from "@/lib/event";

type Props = {
  open: boolean;
  onClose: () => void;
};

const FOCUSABLE =
  'a[href], button:not([disabled]), iframe, input, textarea, select, [tabindex]:not([tabindex="-1"])';

export default function AttendanceModal({ open, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 80);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((element) => element.offsetParent !== null || element.tagName === "IFRAME");

      if (focusable.length === 0) {
        event.preventDefault();
        panelRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      restoreFocusRef.current?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
        >
          <button
            type="button"
            aria-label="Close attendance confirmation"
            className="absolute inset-0 cursor-default bg-[#021d13]/80 backdrop-blur-md"
            onClick={onClose}
            tabIndex={-1}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="attendance-title"
            aria-describedby="attendance-description"
            tabIndex={-1}
            initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.99 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid max-h-[92dvh] w-full max-w-5xl overflow-y-auto overflow-x-hidden rounded-[1.75rem] bg-ivory shadow-[0_40px_120px_-24px_rgba(0,0,0,0.6)] modal-scroll md:grid-cols-[0.82fr_1.18fr] md:overflow-hidden"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close attendance confirmation"
              className="fixed right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-forest-deep/80 text-white shadow-lg transition hover:rotate-90 hover:bg-culture-red focus-visible:outline-gold sm:absolute sm:right-3 sm:top-3"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative isolate overflow-hidden bg-forest px-6 pb-7 pt-8 text-ivory sm:px-8 md:flex md:flex-col md:justify-between md:px-8 md:py-10">
              <div className="absolute inset-0" aria-hidden="true">
                <Image
                  src={IMAGES.busa.src}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/75 via-forest/90 to-forest-deep" />
              </div>
              <div className="pattern-tribal absolute inset-0 opacity-60" aria-hidden="true" />
              <div
                className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-gold/25"
                aria-hidden="true"
              />
              <div
                className="absolute -right-8 -top-12 h-48 w-48 rounded-full border border-gold/20"
                aria-hidden="true"
              />
              <div className="relative">
                <p className="mb-5 flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.26em] text-gold">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  Official WUSA invitation
                </p>

                <h2
                  id="attendance-title"
                  className="font-display text-4xl font-black leading-[0.95] tracking-[-0.04em] sm:text-5xl"
                >
                  YOU&apos;RE
                  <span className="mt-1 block font-editorial font-medium italic text-gold">
                    invited!
                  </span>
                </h2>

                <p
                  id="attendance-description"
                  className="mt-5 max-w-sm text-sm leading-7 text-ivory/78 sm:text-[0.95rem]"
                >
                  Be part of the WUSA Mulembe Retreat 2026. Confirm your attendance and join
                  students from across Western Kenya for a celebration of unity, leadership and
                  empowerment.
                </p>

                <div className="mt-7 space-y-3.5 border-y border-white/12 py-6 text-sm">
                  <p className="flex items-center gap-3">
                    <CalendarDays className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>{EVENT.dateLong}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Clock3 className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>{EVENT.time} · {EVENT.timezone.split(" ")[0]}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>{EVENT.venue}</span>
                  </p>
                </div>
              </div>

              <div className="relative mt-7">
                <a
                  href={EVENT.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-center text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-forest-deep shadow-[0_10px_30px_-10px_rgba(245,197,66,0.6)] transition hover:-translate-y-0.5 hover:bg-[#ffd964]"
                >
                  Confirm my attendance
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <p className="mt-3 text-center text-[0.66rem] leading-5 text-ivory/55">
                  Opens the official Google Form in a new tab. Attendance is confirmed only after
                  you submit the form.
                </p>
              </div>
            </div>

            <div className="bg-ivory p-3 sm:p-5">
              <div className="mb-3 flex items-center justify-between gap-3 px-1">
                <div>
                  <p className="text-[0.66rem] font-bold uppercase tracking-[0.2em] text-forest/50">
                    Official attendance form
                  </p>
                  <p className="mt-1 text-sm font-semibold text-forest-deep">
                    Complete your details below
                  </p>
                </div>
                <a
                  href={EVENT.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden shrink-0 items-center gap-1 text-[0.68rem] font-bold uppercase tracking-wider text-forest/70 underline decoration-gold decoration-2 underline-offset-4 transition hover:text-forest sm:inline-flex"
                >
                  Open in new tab
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-inner">
                <iframe
                  src={EVENT.formEmbedUrl}
                  title="WUSA Mulembe Retreat 2026 attendance confirmation form"
                  className="h-[54vh] min-h-[430px] w-full max-h-[610px] bg-white"
                  loading="lazy"
                >
                  Loading the attendance form…
                </iframe>
              </div>
              <p className="mt-3 px-1 text-center text-[0.64rem] leading-5 text-forest/55">
                Your response is handled securely by Google Forms. You may close this window after
                submitting.
              </p>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
