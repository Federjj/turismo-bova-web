import { Reveal } from "./Reveal";

const ZONES = [
  {
    city: "Trujillo",
    region: "La Libertad",
    desc: "Base operativa. Agroindustria, paseos de promoción, eventos corporativos y rutas locales.",
    primary: true,
    icon: "★",
  },
  {
    city: "Cajamarca",
    region: "Cajamarca",
    desc: "Transporte de personal para minería. Coordinación con áreas de SST y accesos restringidos.",
    primary: true,
    icon: "●",
  },
  {
    city: "Lima",
    region: "Lima Metropolitana",
    desc: "Traslados privados, eventos corporativos y conexiones desde el norte hacia la capital.",
    primary: true,
    icon: "●",
  },
  {
    city: "Otras regiones",
    region: "Norte y centro del Perú",
    desc: "Atendemos contratos puntuales a nivel nacional. Cotizamos ruta completa.",
    primary: false,
    icon: "○",
  },
];

export function Coverage() {
  return (
    <section id="cobertura" className="py-24 md:py-32 bg-[var(--color-surface)] border-y border-[var(--color-border)]">
      <div className="container-page">
        <div className="grid gap-14 lg:gap-20 lg:grid-cols-[1.05fr_1fr] items-start">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="display-eyebrow">Cobertura</p>
              <h2 className="display-section mt-4 text-balance">
                Operamos desde Trujillo,{" "}
                <span className="text-[var(--color-brand-700)]">llegamos donde nos contratan</span>.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg text-[var(--color-ink-soft)] max-w-[52ch] leading-relaxed">
                Trabajamos con tres regiones donde tenemos contratos activos. Para
                proyectos en otras zonas, cotizamos la ruta completa y movemos las
                unidades según duración.
              </p>
            </Reveal>
          </div>

          <ol className="relative space-y-2">
            <span
              aria-hidden
              className="absolute left-[19px] top-3 bottom-3 w-px bg-gradient-to-b from-[var(--color-brand-500)] via-[var(--color-border-strong)] to-transparent"
            />
            {ZONES.map((z, i) => (
              <Reveal key={z.city} delay={i * 0.08}>
                <li className="relative pl-14 pb-10 last:pb-0">
                  <span
                    aria-hidden
                    className={`absolute left-0 top-1 h-10 w-10 rounded-full grid place-items-center font-semibold text-base ${
                      z.primary
                        ? "bg-[var(--color-brand-500)] text-white shadow-[0_10px_28px_-8px_oklch(53%_0.14_234_/_0.55)]"
                        : "bg-white border border-[var(--color-border-strong)] text-[var(--color-ink-soft)]"
                    }`}
                  >
                    {z.icon}
                  </span>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">{z.city}</h3>
                    <span className="text-sm text-[var(--color-ink-muted)] uppercase tracking-wider">
                      {z.region}
                    </span>
                  </div>
                  <p className="mt-3 text-[var(--color-ink-soft)] leading-relaxed max-w-[52ch]">
                    {z.desc}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Full-width map below split */}
        <Reveal delay={0.2}>
          <PeruMap />
        </Reveal>
      </div>
    </section>
  );
}

function PeruMap() {
  return (
    <div className="mt-20 md:mt-24 relative w-full bg-white border border-[var(--color-border)] rounded-3xl overflow-hidden">
      <div className="flex items-center justify-between px-5 md:px-7 py-3.5 border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-ink-muted)] font-mono">
          Cobertura · Norte y centro del Perú
        </div>
        <a
          href="https://www.openstreetmap.org/?mlat=-9.19&mlon=-77.5#map=6/-9.19/-77.5"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] font-semibold text-[var(--color-brand-700)] hover:text-[var(--color-brand-800)]"
        >
          Abrir mapa →
        </a>
      </div>
      <div className="relative aspect-[16/9] md:aspect-[21/9] bg-[var(--color-surface)]">
        <iframe
          title="Mapa de cobertura de Turismo Bova: Trujillo, Cajamarca y Lima"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-83.0,-14.5,-72.5,-3.0&layer=mapnik&marker=-8.111,-79.029"
          loading="lazy"
          style={{ border: 0, position: "absolute", inset: 0, width: "100%", height: "100%" }}
        />
        <div
          aria-hidden
          className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-wider pointer-events-none"
        >
          <span className="px-2.5 py-1 rounded-md bg-white/95 backdrop-blur text-[var(--color-brand-800)] font-semibold shadow-sm">★ Trujillo</span>
          <span className="px-2.5 py-1 rounded-md bg-white/95 backdrop-blur text-[var(--color-brand-800)] font-semibold shadow-sm">● Cajamarca</span>
          <span className="px-2.5 py-1 rounded-md bg-white/95 backdrop-blur text-[var(--color-brand-800)] font-semibold shadow-sm">● Lima</span>
        </div>
      </div>
    </div>
  );
}
