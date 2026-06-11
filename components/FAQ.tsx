"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FAQS } from "@/lib/constants";
import { Reveal } from "./Reveal";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="container-page grid gap-12 lg:gap-20 lg:grid-cols-[1fr_1.3fr] items-start">
        <div className="lg:sticky lg:top-32">
          <Reveal>
            <p className="display-eyebrow">Preguntas frecuentes</p>
            <h2 className="display-section mt-4 text-balance">
              Lo que suelen preguntarnos antes de contratar.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg text-[var(--color-ink-soft)] max-w-[44ch] leading-relaxed">
              Si tu pregunta no está aquí, escríbenos por WhatsApp y la
              respondemos el mismo día.
            </p>
          </Reveal>
        </div>

        <ul className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.04}>
                <li className="rounded-2xl bg-white border border-[var(--color-border)] overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-6 p-6 text-left transition-colors hover:bg-[var(--color-surface)]"
                  >
                    <span className="text-lg font-semibold tracking-tight text-[var(--color-ink)]">
                      {f.q}
                    </span>
                    <span
                      aria-hidden
                      className={`relative h-6 w-6 shrink-0 rounded-full bg-[var(--color-brand-50)] grid place-items-center transition-transform duration-300 ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                    >
                      <svg viewBox="0 0 16 16" className="h-3 w-3 text-[var(--color-brand-700)]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <path d="M8 3v10M3 8h10" />
                      </svg>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-[var(--color-ink-soft)] leading-relaxed max-w-[60ch]">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
