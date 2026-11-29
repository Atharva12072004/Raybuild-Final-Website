"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Building2, Sun, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const SHOWN_KEY = "raybuild-division-popup-shown";

function markShown() {
  try {
    window.sessionStorage.setItem(SHOWN_KEY, "true");
  } catch {
    // Session storage is optional.
  }
}

export default function DivisionPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  // Case 3: Closing the division selector schedules the Raybuild Group lead form 3 seconds later (once)
  const dismissAndScheduleGroupLead = () => {
    markShown();
    setIsOpen(false);
    window.dispatchEvent(new Event("raybuild-schedule-group-lead-popup"));
  };

  // Case 1 & 2: Selecting Solar or Construction marks selector shown and redirects to that division
  const handleSelectDivision = (target: "solar" | "construction") => {
    markShown();
    try {
      window.sessionStorage.setItem("raybuild-pending-division-popup", target);
    } catch {
      // Session storage is optional.
    }
    setIsOpen(false);
  };

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SHOWN_KEY)) return;
    } catch {
      // Fall through if sessionStorage is unavailable.
    }

    const timer = window.setTimeout(() => {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      markShown();
      setIsOpen(true);
    }, 350);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dismissAndScheduleGroupLead();
        return;
      }

      if (event.key !== "Tab") return;
      const dialog = closeButtonRef.current?.closest<HTMLElement>("[role='dialog']");
      const focusable = dialog?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])"
      );
      if (!focusable?.length) return;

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
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  const modalTransition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.28, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="popup-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={modalTransition}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) dismissAndScheduleGroupLead();
          }}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="division-popup-title"
            initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={modalTransition}
            className="relative max-h-[90vh] w-full max-w-[740px] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-9"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={dismissAndScheduleGroupLead}
              aria-label="Close division selector"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-all duration-200 hover:rotate-90 hover:bg-slate-200"
            >
              <X size={20} />
            </button>

            <div className="max-w-lg pr-10">
              <span className="eyebrow">RAYBUILD GROUP</span>
              <h2
                id="division-popup-title"
                className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl"
              >
                Where should we start?
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
                Choose the Raybuild team best placed to support your project.
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Link
                href="/solar"
                onClick={() => handleSelectDivision("solar")}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-amber-500 via-amber-600 to-orange-600 p-6 text-white shadow-md transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white">
                    <Sun size={24} aria-hidden="true" />
                  </div>
                  <span className="mt-5 block text-[11px] font-bold tracking-[0.16em] text-white/80">
                    DIVISION 01
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-extrabold">Raybuild Solar</h3>
                  <p className="mt-2 text-sm leading-6 text-white/85">
                    Clean-energy systems for homes, business, farms, and infrastructure.
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold">
                  <span>Explore Solar</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>

              <Link
                href="/construction"
                onClick={() => handleSelectDivision("construction")}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#1E3A5F] via-[#172A3A] to-[#0F1E2E] p-6 text-white shadow-md transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white">
                    <Building2 size={24} aria-hidden="true" />
                  </div>
                  <span className="mt-5 block text-[11px] font-bold tracking-[0.16em] text-sky-200/80">
                    DIVISION 02
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-extrabold">
                    Raybuild Construction
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-200/85">
                    Engineering-led civil, repair, waterproofing, and land-development work.
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold">
                  <span>Explore Construction</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
