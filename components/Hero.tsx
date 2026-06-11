"use client";

import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { CONTACT } from "@/lib/constants";
import { HeroSlider } from "./HeroSlider";

const ROTATING = [
  "tu empresa",
  "tu promoción",
  "tu evento",
  "tu paseo",
  "tu mina",
];

export function Hero() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % ROTATING.length), 2400);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <section
      aria-label="Inicio"
      className="relative isolate overflow-hidden bg-[var(--color-brand-950)] text-white min-h-[min(100dvh,860px)] flex flex-col"
    >
      {/* Atmospheric backdrop with photo slider */}
      <HeroSlider />

      <div className="container-wide flex-1 flex flex-col justify-center pt-[120px] md:pt-[140px] pb-16 md:pb-24">
        <div className="grid items-center gap-10 lg:gap-16 lg:grid-cols-[1.15fr_1fr]">
          {/* Left — copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[640px]"
          >
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 text-xs font-medium text-white/85 bg-white/10 backdrop-blur border border-white/15 px-3 py-1.5 rounded-full"
            >
              <span className="relative flex h-2 w-2">
                <span className="pulse-soft absolute inline-flex h-full w-full rounded-full bg-[var(--color-success)]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-success)]" />
              </span>
              Trujillo · Cajamarca · Lima · Disponibles a nivel nacional
            </motion.div>

            <h1 className="display-hero mt-6 text-white">
              Buses propios para
              <br className="hidden sm:block" />{" "}
              <span className="relative inline-block align-baseline">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={index}
                    initial={{ y: 24, opacity: 0, filter: "blur(8px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: -24, opacity: 0, filter: "blur(8px)" }}
                    transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                    className="inline-block bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(180deg, oklch(95% 0.05 232) 0%, oklch(70% 0.13 232) 100%)",
                    }}
                  >
                    {ROTATING[index]}
                  </motion.span>
                </AnimatePresence>
              </span>
              .
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-lg sm:text-xl text-white/75 leading-relaxed max-w-[54ch]"
            >
              Operamos desde Trujillo con flota propia. Movemos personal de minas
              y agro, paseos de promoción y eventos corporativos a nivel nacional.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href={CONTACT.whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                  <path d="M20.52 3.48A11.94 11.94 0 0012.04 0C5.5 0 .2 5.3.2 11.84c0 2.08.55 4.11 1.6 5.9L0 24l6.4-1.68a11.86 11.86 0 005.64 1.44h.01c6.54 0 11.84-5.3 11.84-11.84a11.8 11.8 0 00-3.37-8.44z" />
                </svg>
                Cotizar por WhatsApp
              </a>
              <a href="#servicios" className="btn-ghost-white">
                Ver servicios
              </a>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 grid grid-cols-3 gap-6 max-w-md"
            >
              <Stat label="Operando" value="5 años" />
              <Stat label="Buses propios" value="3+" />
              <Stat label="Sectores" value="Mina · Agro" />
            </motion.dl>
          </motion.div>

          {/* Right — hero asset */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[5/4] lg:aspect-[6/5]"
          >
            <div
              aria-hidden
              className="absolute inset-x-4 bottom-6 top-12 lg:top-8 rounded-[2.5rem] border border-white/15 bg-white/[0.04] backdrop-blur-[2px]"
            />
            <div
              aria-hidden
              className="absolute inset-x-12 bottom-2 top-20 lg:top-14 rounded-[2.5rem]"
              style={{
                background:
                  "radial-gradient(ellipse 70% 80% at 50% 30%, oklch(78% 0.13 232 / 0.35), transparent 70%)",
              }}
            />
            <Image
              src="/buses/flota.png"
              alt="Flota de Turismo Bova: bus celeste, bus blanco y bus de doble piso"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 50vw"
              className="object-contain drop-shadow-2xl"
            />
            {/* Floating contact card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -bottom-3 left-4 right-4 sm:left-10 sm:right-10 bg-white text-[var(--color-ink)] rounded-2xl border border-white/30 shadow-[0_30px_60px_-20px_oklch(14%_0.04_240_/_0.6)] px-5 py-3.5 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-[var(--color-success)] grid place-items-center text-white shadow-[0_8px_18px_-4px_oklch(60%_0.16_152_/_0.45)]">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-5 w-5">
                    <path d="M20.52 3.48A11.94 11.94 0 0012.04 0C5.5 0 .2 5.3.2 11.84c0 2.08.55 4.11 1.6 5.9L0 24l6.4-1.68a11.86 11.86 0 005.64 1.44h.01c6.54 0 11.84-5.3 11.84-11.84a11.8 11.8 0 00-3.37-8.44z" />
                  </svg>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[var(--color-ink-muted)] font-medium">
                    WhatsApp directo
                  </div>
                  <div className="text-sm font-semibold num-tabular">
                    +51 976 388 076
                  </div>
                </div>
              </div>
              <a
                href={CONTACT.whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[var(--color-brand-700)] hover:text-[var(--color-brand-800)] whitespace-nowrap"
              >
                Chatear →
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#servicios"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="absolute left-1/2 -translate-x-1/2 bottom-5 text-[11px] uppercase tracking-[0.22em] text-white/60 hover:text-white/90 transition-colors flex flex-col items-center gap-1.5"
        aria-label="Saltar a servicios"
      >
        <span>Explorar</span>
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="block h-3 w-px bg-white/40"
        />
      </motion.a>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[11px] uppercase tracking-wider text-white/55 font-medium">{label}</dt>
      <dd className="mt-1.5 text-2xl md:text-3xl font-semibold tracking-tight num-tabular">{value}</dd>
    </div>
  );
}
