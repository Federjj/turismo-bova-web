"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";

const FLEET_LIST = [
  { code: "Unidad 01", name: "Coach Ejecutivo", capacity: "55 pasajeros" },
  { code: "Unidad 02", name: "Coach Turístico", capacity: "45 pasajeros" },
  { code: "Unidad 03", name: "Doble Piso 1800 DD", capacity: "65 pasajeros" },
];

export function WhyUs() {
  return (
    <section id="por-que-nosotros" className="py-24 md:py-32">
      <div className="container-page">
        <div className="max-w-3xl">
          <Reveal>
            <p className="display-eyebrow">Por qué Bova</p>
            <h2 className="display-section mt-4 text-balance">
              Empresas con turnos rotativos y rutas exigentes{" "}
              <span className="text-[var(--color-brand-700)]">contratan Bova por estas razones</span>.
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 md:mt-20 grid gap-5 md:grid-cols-12 md:grid-rows-[auto_auto]">
          {/* Big card — flota propia (no bus image, fleet manifest instead) */}
          <Reveal className="md:col-span-7 md:row-span-2">
            <div className="relative overflow-hidden rounded-3xl bg-[var(--color-brand-950)] text-white min-h-[420px] md:min-h-[520px] p-8 md:p-12 flex flex-col justify-between h-full">
              <div aria-hidden className="absolute -top-20 -right-20 w-[380px] h-[380px] hero-orb-1 blur-3xl opacity-50 rounded-full" />
              <div aria-hidden className="absolute bottom-0 left-1/3 w-[260px] h-[260px] hero-orb-2 blur-3xl opacity-40 rounded-full" />
              <div aria-hidden className="absolute inset-0 bg-grain opacity-[0.05]" />

              <div className="relative z-10 max-w-[34ch]">
                <p className="text-[11px] uppercase tracking-[0.22em] text-white/55 font-medium">
                  Flota propia
                </p>
                <h3 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.05]">
                  No subcontratamos. Cuando contratas Bova, viaja en un bus Bova.
                </h3>
                <p className="mt-5 text-white/70 text-lg leading-relaxed max-w-[40ch]">
                  3 buses propios mantenidos por nuestro equipo. Mantenimiento
                  preventivo, revisión técnica al día y disponibilidad real.
                </p>
              </div>

              {/* Fleet manifest */}
              <ul className="relative z-10 mt-10 space-y-3 max-w-[34rem]">
                {FLEET_LIST.map((u) => (
                  <li
                    key={u.name}
                    className="flex items-center justify-between gap-4 py-3 border-t border-white/15 first:border-t-0"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/40 shrink-0">
                        {u.code}
                      </span>
                      <span className="text-base md:text-lg font-medium text-white truncate">
                        {u.name}
                      </span>
                    </div>
                    <span className="text-sm text-white/55 num-tabular shrink-0">
                      {u.capacity}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Counter — 5 años */}
          <Reveal delay={0.1} className="md:col-span-5">
            <div className="rounded-3xl bg-[var(--color-brand-50)] p-8 md:p-10 min-h-[200px] h-full flex flex-col justify-between">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-brand-700)] font-medium">Experiencia</p>
              <div className="mt-2">
                <Counter to={5} suffix=" años" className="text-6xl md:text-7xl font-semibold tracking-tight text-[var(--color-brand-800)] num-tabular" />
                <p className="mt-3 text-[var(--color-ink-soft)] leading-relaxed">
                  Empezamos en agroindustria. Hoy también atendemos minería en
                  Cajamarca y eventos corporativos en Lima.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Trato directo */}
          <Reveal delay={0.18} className="md:col-span-5">
            <div className="rounded-3xl bg-white border border-[var(--color-border)] p-8 md:p-10 min-h-[200px] h-full">
              <div className="flex items-start gap-4">
                <div className="h-11 w-11 rounded-full bg-[var(--color-success)] grid place-items-center text-white shrink-0 shadow-[0_8px_20px_-4px_oklch(60%_0.16_152_/_0.45)]">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
                    <path d="M20.52 3.48A11.94 11.94 0 0012.04 0C5.5 0 .2 5.3.2 11.84c0 2.08.55 4.11 1.6 5.9L0 24l6.4-1.68a11.86 11.86 0 005.64 1.44h.01c6.54 0 11.84-5.3 11.84-11.84a11.8 11.8 0 00-3.37-8.44z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold tracking-tight leading-tight">
                    Hablas con gerencia, no con un call center
                  </h3>
                  <p className="mt-3 text-[var(--color-ink-soft)] leading-relaxed">
                    Coordinas directo por WhatsApp con quien toma las decisiones.
                    Imprevistos resueltos en el momento, no en 48 horas.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Documentación corporativa */}
          <Reveal delay={0.24} className="md:col-span-7">
            <div className="rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] p-8 md:p-10 min-h-[200px] h-full grid sm:grid-cols-2 gap-6 items-center">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-ink-muted)] font-medium">Documentación</p>
                <h3 className="mt-3 text-xl md:text-2xl font-semibold tracking-tight leading-tight">
                  Choferes con SCTR, facturación electrónica y documentación lista para tu área de compras.
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm text-[var(--color-ink-soft)]">
                {["SCTR vigente", "RUC activo", "Factura electrónica", "Pólizas según contrato"].map((d) => (
                  <li key={d} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-brand-500)]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Counter({
  to,
  suffix = "",
  className,
  duration = 1.2,
}: {
  to: number;
  suffix?: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(eased * to));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration, reduce]);

  return (
    <span ref={ref} className={className}>
      {n}
      {suffix}
    </span>
  );
}
