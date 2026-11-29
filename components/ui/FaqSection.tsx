"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, HelpCircle } from "lucide-react";
import { useState } from "react";
import Reveal from "@/components/animations/Reveal";
import { constructionFaqs, solarFaqs } from "@/content/faqs";

export default function FaqSection({ type }: { type: "solar" | "construction" }) {
  const isSolar = type === "solar";
  const faqs = isSolar ? solarFaqs : constructionFaqs;
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faqs"
      className={`section border-t ${
        isSolar
          ? "border-amber-200/60 bg-gradient-to-b from-[#FFFDF7] to-white"
          : "border-slate-200 bg-gradient-to-b from-[#F4F7FA] to-white"
      }`}
    >
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Header & CTA */}
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <Reveal>
              <span
                className={`inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] ${
                  isSolar ? "text-amber-700" : "text-sky-700"
                }`}
              >
                <HelpCircle size={15} aria-hidden="true" />
                <span>FREQUENTLY ASKED QUESTIONS</span>
              </span>

              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-4xl">
                {isSolar ? "Raybuild Solar FAQs" : "Raybuild Construction FAQs"}
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                {isSolar
                  ? "Clear answers about rooftop solar systems, PM Surya Ghar Muft Bijli Yojana, installation timelines, net metering, and maintenance."
                  : "Practical answers about our civil construction, structural rehabilitation, waterproofing, land development, and quotation process."}
              </p>

              <div
                className={`mt-8 rounded-2xl border p-6 ${
                  isSolar
                    ? "border-amber-200/80 bg-amber-50/60"
                    : "border-slate-200 bg-white shadow-sm"
                }`}
              >
                <h3 className="font-display text-lg font-bold text-slate-950">
                  Have More Questions?
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">
                  {isSolar
                    ? "Speak with our solar engineers for a tailored rooftop assessment and quotation."
                    : "Connect with our engineering team to discuss your site and project requirements."}
                </p>
                <Link
                  href={`/${type}/contact`}
                  className={`group mt-5 btn w-full ${
                    isSolar ? "btn-solar" : "btn-construction"
                  }`}
                >
                  <span>Have More Questions? Contact Us</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Accordion List */}
          <div className="lg:col-span-8">
            <div className="grid gap-3">
              {faqs.map((item, index) => {
                const isOpen = openIndex === index;
                const panelId = `faq-panel-${type}-${index}`;
                const buttonId = `faq-btn-${type}-${index}`;

                return (
                  <div
                    key={item.question}
                    className={`overflow-hidden rounded-xl border bg-white transition-colors duration-200 ${
                      isOpen
                        ? isSolar
                          ? "border-amber-300 shadow-sm"
                          : "border-sky-300 shadow-sm"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <h3 className="m-0">
                      <button
                        id={buttonId}
                        type="button"
                        suppressHydrationWarning
                        onClick={() => toggle(index)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                      >
                        <span className="flex items-start gap-3.5">
                          <span
                            className={`mt-0.5 font-mono text-xs font-semibold tabular-nums ${
                              isOpen
                                ? isSolar
                                  ? "text-amber-600"
                                  : "text-sky-700"
                                : "text-slate-400"
                            }`}
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="font-display text-[15px] font-bold leading-snug text-slate-950 sm:text-base">
                            {item.question}
                          </span>
                        </span>

                        <ChevronDown
                          size={19}
                          aria-hidden="true"
                          className={`shrink-0 transition-transform duration-200 ${
                            isOpen
                              ? isSolar
                                ? "rotate-180 text-amber-600"
                                : "rotate-180 text-sky-700"
                              : "text-slate-400"
                          }`}
                        />
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.24,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-slate-100 px-5 pb-5 pt-3.5 text-sm leading-7 text-slate-600 sm:px-6 sm:pl-[52px] sm:text-[15px]">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
