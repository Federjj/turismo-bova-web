import Image from "next/image";
import Link from "next/link";
import { SERVICES, CONTACT } from "@/lib/constants";
import { Reveal } from "./Reveal";

export function Services() {
  return (
    <section id="servicios" className="py-24 md:py-32 relative">
      <div className="container-page mb-16 md:mb-24">
        <Reveal>
          <p className="display-eyebrow">Servicios</p>
          <h2 className="display-section mt-4 max-w-[18ch] text-balance">
            Cuatro líneas de servicio,{" "}
            <span className="text-[var(--color-brand-700)]">una sola flota propia</span>.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 text-lg text-[var(--color-ink-soft)] max-w-[60ch] leading-relaxed">
            Lo que ofrecemos depende de quién contrata: una mina, una empresa de agro,
            un colegio o una agencia de turismo. Las unidades son las mismas, los
            procedimientos cambian. Cotizamos por ruta y temporada.
          </p>
        </Reveal>
      </div>

      <div className="space-y-24 md:space-y-32">
        {SERVICES.map((service, i) => (
          <ServiceRow key={service.slug} service={service} reversed={i % 2 === 1} index={i} />
        ))}
      </div>
    </section>
  );
}

function ServiceRow({
  service,
  reversed,
  index,
}: {
  service: (typeof SERVICES)[number];
  reversed: boolean;
  index: number;
}) {
  return (
    <div id={service.slug} className="container-wide">
      <div
        className={`grid gap-10 lg:gap-20 items-center ${
          reversed ? "lg:grid-cols-[1fr_1.05fr]" : "lg:grid-cols-[1.05fr_1fr]"
        }`}
      >
        {/* Visual */}
        <Reveal
          delay={0.05}
          className={`relative aspect-[5/4] lg:aspect-[6/5] order-1 ${reversed ? "lg:order-2" : "lg:order-1"}`}
        >
          <div
            aria-hidden
            className="absolute inset-0 rounded-3xl bg-white"
          />
          <div
            aria-hidden
            className="absolute inset-0 rounded-3xl"
            style={{
              background:
                "radial-gradient(ellipse 70% 60% at 50% 40%, oklch(95% 0.025 232 / 0.6), transparent 70%)",
            }}
          />
          <div
            aria-hidden
            className="absolute inset-0 rounded-3xl border border-[var(--color-border)]"
          />
          <div
            aria-hidden
            className="absolute top-6 left-6 text-[8rem] md:text-[10rem] font-semibold tracking-tighter leading-none text-[var(--color-brand-100)] num-tabular pointer-events-none select-none"
          >
            0{index + 1}
          </div>
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(max-width: 1024px) 90vw, 50vw"
            className="object-contain p-6 lg:p-10 mix-blend-multiply"
            style={{
              filter: "brightness(1.06) contrast(1.04)",
              WebkitMaskImage:
                "radial-gradient(ellipse 78% 78% at 50% 55%, black 55%, transparent 95%)",
              maskImage:
                "radial-gradient(ellipse 78% 78% at 50% 55%, black 55%, transparent 95%)",
            }}
          />
        </Reveal>

        {/* Copy */}
        <div className={`order-2 ${reversed ? "lg:order-1" : "lg:order-2"}`}>
          <Reveal>
            <span className="display-eyebrow">{service.tag}</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h3 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.05] text-balance">
              {service.title}
            </h3>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 text-lg text-[var(--color-ink-soft)] leading-relaxed max-w-[52ch]">
              {service.description}
            </p>
          </Reveal>

          <ul className="mt-7 grid gap-3 max-w-[48ch]">
            {service.bullets.map((b, i) => (
              <Reveal key={b} delay={0.15 + i * 0.05}>
                <li className="flex items-start gap-3">
                  <span className="mt-1 grid place-items-center h-5 w-5 rounded-full bg-[var(--color-brand-50)] text-[var(--color-brand-700)] shrink-0">
                    <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 10l4 4 8-9" />
                    </svg>
                  </span>
                  <span className="text-[var(--color-ink)]">{b}</span>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={CONTACT.whatsappLink(
                  `Hola Turismo Bova, quisiera cotizar ${service.title.toLowerCase()}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Cotizar {service.title.toLowerCase()}
              </a>
              <Link
                href={`/${service.slug}`}
                className="btn-secondary"
              >
                Ver detalles
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
