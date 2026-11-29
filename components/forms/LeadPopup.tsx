"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import LeadForm from "@/components/forms/LeadForm";

type Division = "group" | "solar" | "construction";

interface LeadPopupProps {
  division: Division;
}

const shownKey = (division: Division) => `raybuild-${division}-lead-popup-shown`;
const popupEvent = (division: Division) => `raybuild-open-${division}-lead-popup`;

export default function LeadPopup({ division }: LeadPopupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string>("");
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  const isGroup = division === "group";
  const isSolar = division === "solar";

  const markAutoShown = () => {
    try {
      window.sessionStorage.setItem(shownKey(division), "true");
    } catch {
      // Session storage is optional.
    }
  };

  const close = () => {
    markAutoShown();
    setIsOpen(false);
  };

  // Cases 1 & 2 (Solar & Construction): Open 3 seconds after arriving on the division (only once per session)
  useEffect(() => {
    if (isGroup) return;

    try {
      if (window.sessionStorage.getItem(shownKey(division))) return;
    } catch {
      // Continue normally if sessionStorage is unavailable.
    }

    const timer = window.setTimeout(() => {
      try {
        if (window.sessionStorage.getItem(shownKey(division))) return;
        window.sessionStorage.removeItem("raybuild-pending-division-popup");
      } catch {
        // Ignore storage errors.
      }
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      markAutoShown();
      setSelectedProject("");
      setSubmitted(false);
      setIsOpen(true);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [division, isGroup]);

  // Case 3 (Group): Open 3 seconds after the user clicks the cross button on the 2-Division popup (only once per session)
  useEffect(() => {
    if (!isGroup) return;

    let timer: number | undefined;

    const handleScheduleGroupPopup = () => {
      try {
        if (window.sessionStorage.getItem(shownKey("group"))) return;
      } catch {
        // Continue normally if sessionStorage is unavailable.
      }

      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        try {
          if (window.sessionStorage.getItem(shownKey("group"))) return;
        } catch {
          // Ignore storage errors.
        }
        previousFocusRef.current = document.activeElement as HTMLElement | null;
        markAutoShown();
        setSelectedProject("");
        setSubmitted(false);
        setIsOpen(true);
      }, 3000);
    };

    window.addEventListener("raybuild-schedule-group-lead-popup", handleScheduleGroupPopup);
    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener("raybuild-schedule-group-lead-popup", handleScheduleGroupPopup);
    };
  }, [isGroup]);

  // Listen for explicit click triggers from Project Cards, Service Cards, or CTAs (always opens immediately)
  useEffect(() => {
    const handleOpenLeadPopup = (event: Event) => {
      const custom = event as CustomEvent<{ projectTitle?: string }>;
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setSelectedProject(custom.detail?.projectTitle || "");
      setSubmitted(false);
      setIsOpen(true);
    };

    const eventName = popupEvent(division);
    window.addEventListener(eventName, handleOpenLeadPopup);
    return () => window.removeEventListener(eventName, handleOpenLeadPopup);
  }, [division]);

  // Scroll lock, ESC key, and focus trap
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = closeButtonRef.current?.closest<HTMLElement>("[role='dialog']");
      const focusable = dialog?.querySelectorAll<HTMLElement>(
        [
          "a[href]",
          "button:not([disabled])",
          "input:not([disabled])",
          "select:not([disabled])",
          "textarea:not([disabled])",
          "[tabindex]:not([tabindex='-1'])",
        ].join(", ")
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

  const headerGradient = isSolar
    ? "bg-gradient-to-br from-amber-500 via-amber-600 to-orange-600"
    : isGroup
      ? "bg-gradient-to-br from-[#0B1117] via-[#1E293B] to-[#0F172A]"
      : "bg-gradient-to-br from-[#1E3A5F] via-[#172A3A] to-[#0F1E2E]";

  const divisionEyebrow = isSolar
    ? "RAYBUILD SOLAR"
    : isGroup
      ? "RAYBUILD GROUP"
      : "RAYBUILD CONSTRUCTION";

  const headingText = selectedProject
    ? `Enquire About ${selectedProject}`
    : isSolar
      ? "Start your solar journey"
      : isGroup
        ? "Connect with Raybuild Group"
        : "Let’s discuss your project";

  const subheadingText = selectedProject
    ? `Interested in a project like ${selectedProject}? Share your details and our ${
        isSolar ? "solar" : "construction"
      } team will get back to you shortly.`
    : isSolar
      ? "Share a few details and our solar team will contact you."
      : isGroup
        ? "Share your requirement and we will connect you with the right Raybuild division."
        : "Tell us the basics and our construction team will be in touch.";

  const resolvedFormType = selectedProject
    ? `Project Popup Enquiry (${selectedProject})`
    : isGroup
      ? "Group Popup Enquiry Form"
      : "Popup Enquiry Form";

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
            if (event.target === event.currentTarget) close();
          }}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="lead-popup-title"
            initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={modalTransition}
            className="relative max-h-[90vh] w-full max-w-[600px] overflow-y-auto rounded-2xl bg-white shadow-2xl"
          >
            <div className={`relative px-6 py-6 pr-16 text-white sm:px-8 ${headerGradient}`}>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={close}
                aria-label="Close enquiry form"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-all duration-200 hover:rotate-90 hover:bg-white/25"
              >
                <X size={20} />
              </button>

              <span className="block text-[11px] font-bold tracking-[0.16em] text-white/85">
                {divisionEyebrow}
              </span>

              <h2
                id="lead-popup-title"
                className="mt-1.5 font-display text-2xl font-extrabold tracking-tight sm:text-3xl"
              >
                {headingText}
              </h2>

              <p className="mt-1.5 max-w-md text-sm leading-6 text-white/85">{subheadingText}</p>
            </div>

            <div className="px-6 pb-7 pt-3 sm:px-8">
              {submitted ? (
                <div className="py-6 text-center" role="status">
                  <CheckCircle2
                    size={54}
                    className="mx-auto text-emerald-600"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-display text-2xl font-bold text-slate-900">
                    Thank you
                  </h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-600">
                    Your enquiry has been received. Our team will contact you shortly.
                  </p>
                  <button
                    type="button"
                    className={`mt-6 btn ${
                      isSolar ? "btn-solar" : isGroup ? "btn-primary" : "btn-construction"
                    }`}
                    onClick={close}
                  >
                    Close
                  </button>
                </div>
              ) : (
                <LeadForm
                  division={division}
                  formType={resolvedFormType}
                  compact
                  onSuccess={() => {
                    markAutoShown();
                    setSubmitted(true);
                  }}
                />
              )}
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
