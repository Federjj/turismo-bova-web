"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { FLEET } from "@/lib/constants";
import { Reveal } from "./Reveal";

export function Fleet() {
  const reduce = useReducedMotion();

  return (
    <section
      id="flota"
      className="py-24 md:py-32 bg-[var(--color-brand-950)] text-white relative overflow-hidden"
    >
      <div aria-hidden className="absolute inset-0 -z-0">
        <div className="absolute top-20 -right-20 w-[500px] h-[500px] hero-orb-1 blur-3xl opacity-40 rounded-full" />
        <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] hero-orb-2 blur-3xl opacity-30 rounded-full" />
        <div className="absolute inset-0 bg-grain opacity-[0.04]" />
      </div>

      <div className="container-page relative">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14 md:mb-20">
          <div className="max-w-2xl">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/55 font-medium">Flota</p>
              <h2 className="display-section mt-4 text-balance text-white">
                3 unidades propias, mantenidas en nuestra base de Trujillo.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-lg text-white/70 max-w-[55ch] leading-relaxed">
                Cada bus recibe mantenimiento preventivo y revisión técnica anual.
                Aire acondicionado, asientos reclinables y conductor con SCTR vigente.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Desktop: 3-col grid. Mobile: horizontal scroll-snap. */}
        <div className="hidden md:grid md:grid-cols-3 gap-5 lg:gap-7">
          {FLEET.map((bus, i) => (
            <motion.article
              key={bus.name}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`group rounded-3xl bg-white text-[var(--color-ink)] overflow-hidden transition-transform duration-300 hover:-translate-y-1 ${
                bus.highlight ? "ring-1 ring-[var(--color-brand-400)]" : ""
              }`}
            >
              <div className="relative aspect-[5/4] bg-white overflow-hidden">
                <Image
                  src={bus.src}
                  alt={bus.alt}
                  fill
                  sizes="(max-width: 1024px) 33vw, 420px"
                  className="object-contain p-4 lg:p-6 mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.04]"
                  style={{
                    filter: "brightness(1.06) contrast(1.04)",
                    WebkitMaskImage:
                      "radial-gradient(ellipse 80% 78% at 50% 55%, black 55%, transparent 95%)",
                    maskImage:
                      "radial-gradient(ellipse 80% 78% at 50% 55%, black 55%, transparent 95%)",
                  }}
                />
                {bus.highlight && (
                  <span className="absolute top-5 left-5 text-[10px] font-semibold uppercase tracking-wider bg-[var(--color-brand-500)] text-white px-2.5 py-1 rounded-md">
                    Más solicitado
                  </span>
                )}
              </div>
              <div className="p-6 lg:p-7 border-t border-[var(--color-border)]">
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
                  {bus.code}
                </div>
                <div className="mt-1.5 flex items-baseline justify-between gap-4">
                  <h3 className="text-xl md:text-2xl font-semibold tracking-tight">{bus.name}</h3>
                  <span className="text-sm font-semibold text-[var(--color-brand-700)] num-tabular shrink-0">
                    {bus.capacity}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[var(--color-ink-muted)]">{bus.use}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Mobile only: horizontal scroll-snap */}
      <div className="md:hidden mt-4">
        <div className="overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-4">
          <div className="flex gap-4 px-5">
            {FLEET.map((bus) => (
              <article
                key={bus.name}
                className={`snap-center shrink-0 w-[85vw] rounded-3xl bg-white text-[var(--color-ink)] overflow-hidden ${
                  bus.highlight ? "ring-1 ring-[var(--color-brand-400)]" : ""
                }`}
              >
                <div className="relative aspect-[5/4] bg-white">
                  <Image
                    src={bus.src}
                    alt={bus.alt}
                    fill
                    sizes="85vw"
                    className="object-contain p-5 mix-blend-multiply"
                    style={{
                      filter: "brightness(1.06) contrast(1.04)",
                      WebkitMaskImage:
                        "radial-gradient(ellipse 80% 78% at 50% 55%, black 55%, transparent 95%)",
                      maskImage:
                        "radial-gradient(ellipse 80% 78% at 50% 55%, black 55%, transparent 95%)",
                    }}
                  />
                  {bus.highlight && (
                    <span className="absolute top-4 left-4 text-[10px] font-semibold uppercase tracking-wider bg-[var(--color-brand-500)] text-white px-2.5 py-1 rounded-md">
                      Más solicitado
                    </span>
                  )}
                </div>
                <div className="p-6 border-t border-[var(--color-border)]">
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
                    {bus.code}
                  </div>
                  <div className="mt-1.5 flex items-baseline justify-between gap-4">
                    <h3 className="text-xl font-semibold tracking-tight">{bus.name}</h3>
                    <span className="text-sm font-semibold text-[var(--color-brand-700)] num-tabular shrink-0">
                      {bus.capacity}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[var(--color-ink-muted)]">{bus.use}</p>
                </div>
              </article>
            ))}
            <div aria-hidden className="shrink-0 w-1" />
          </div>
        </div>
      </div>
    </section>
  );
}
