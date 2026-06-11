import { CONTACT } from "@/lib/constants";
import { Reveal } from "./Reveal";

const PAQUETES = [
  {
    title: "Paseo de promoción",
    target: "Quinto de secundaria",
    desc: "Cronograma de un día completo: punto de encuentro, ruta segura, paradas con anticipación y retorno al colegio.",
    bullets: [
      "Bus exclusivo para la promoción",
      "Conductor con experiencia escolar",
      "Coordinación con APAFA",
      "Reportes a padres en tiempo real",
    ],
    featured: true,
  },
  {
    title: "Full day educativo",
    target: "Primaria y secundaria",
    desc: "Visitas a museos, parques temáticos y rutas culturales con base en Trujillo o Lima.",
    bullets: [
      "Itinerarios planificados",
      "Documentación al día",
      "Apoyo en compras de entradas",
      "Cotización por número de alumnos",
    ],
    featured: false,
  },
];

export function Paquetes() {
  return (
    <section
      id="paquetes"
      className="paquetes-fixed-bg relative isolate py-28 md:py-40 text-white"
      style={{
        backgroundImage: "url('/imagenes/picchu.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Transparent dark overlay — solo oscuro, sin tinte azul */}
      <div aria-hidden className="absolute inset-0 bg-black/55" />

      <div className="container-page relative">
        <Reveal>
          <p className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-brand-300)]">
            Paquetes para colegios
          </p>
          <h2 className="display-section mt-4 max-w-[20ch] text-balance text-white">
            Paseos de promoción con{" "}
            <span className="text-[var(--color-brand-300)]">tranquilidad para los padres</span>.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 text-lg text-white/85 max-w-[60ch] leading-relaxed">
            Diseñamos el cronograma con dirección y APAFA. Coordinamos paradas
            seguras, comunicación constante con padres y unidades dedicadas al
            grupo. Sin tercerizar, sin sorpresas.
          </p>
        </Reveal>

        <div className="mt-14 md:mt-20 grid gap-6 lg:grid-cols-2">
          {PAQUETES.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <article
                className={`relative h-full rounded-3xl p-8 md:p-10 flex flex-col backdrop-blur-md shadow-[0_30px_70px_-20px_oklch(8%_0.02_240_/_0.6)] ${
                  p.featured
                    ? "bg-[var(--color-brand-950)]/85 text-white border border-white/10"
                    : "bg-white/95 border border-white/20"
                }`}
              >
                {p.featured && (
                  <span className="absolute top-6 right-6 text-[10px] font-semibold uppercase tracking-wider bg-[var(--color-brand-500)] text-white px-2.5 py-1 rounded-md">
                    Más solicitado
                  </span>
                )}
                <div>
                  <p
                    className={`text-[11px] uppercase tracking-[0.22em] font-medium ${
                      p.featured ? "text-white/55" : "text-[var(--color-brand-700)]"
                    }`}
                  >
                    {p.target}
                  </p>
                  <h3
                    className={`mt-3 text-2xl md:text-3xl font-semibold tracking-tight leading-tight ${
                      p.featured ? "text-white" : "text-[var(--color-ink)]"
                    }`}
                  >
                    {p.title}
                  </h3>
                  <p
                    className={`mt-4 leading-relaxed max-w-[48ch] ${
                      p.featured ? "text-white/75" : "text-[var(--color-ink-soft)]"
                    }`}
                  >
                    {p.desc}
                  </p>
                </div>
                <ul className="mt-6 space-y-2.5 flex-1">
                  {p.bullets.map((b) => (
                    <li
                      key={b}
                      className={`flex items-start gap-3 ${
                        p.featured ? "text-white/85" : "text-[var(--color-ink)]"
                      }`}
                    >
                      <span
                        className={`mt-1 grid place-items-center h-5 w-5 rounded-full shrink-0 ${
                          p.featured ? "bg-white/15" : "bg-[var(--color-brand-50)]"
                        }`}
                      >
                        <svg viewBox="0 0 20 20" className={`h-3 w-3 ${p.featured ? "text-white" : "text-[var(--color-brand-700)]"}`} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 10l4 4 8-9" />
                        </svg>
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={CONTACT.whatsappLink(
                      `Hola Turismo Bova, quiero cotizar un ${p.title.toLowerCase()}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={p.featured ? "btn-ghost-white" : "btn-primary"}
                  >
                    Cotizar este paquete
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-14 flex items-center justify-center gap-3 text-sm text-white/60">
            <span className="h-px w-12 bg-white/30" />
            <span className="uppercase tracking-[0.2em] text-xs font-medium">
              Destinos · Machu Picchu · Costa norte · Sierra
            </span>
            <span className="h-px w-12 bg-white/30" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
