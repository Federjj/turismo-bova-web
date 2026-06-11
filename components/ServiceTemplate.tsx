import Image from "next/image";
import Link from "next/link";
import { CONTACT, SERVICES, SITE } from "@/lib/constants";
import { Reveal } from "./Reveal";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppFloat } from "./WhatsAppFloat";
import { Contact } from "./Contact";
import { PageHero } from "./PageHero";

type Service = (typeof SERVICES)[number];

export function ServiceTemplate({
  service,
  longCopy,
  process,
}: {
  service: Service;
  longCopy: string[];
  process: { step: string; title: string; desc: string }[];
}) {
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <Header overlay />
      <main id="main">
        <PageHero
          eyebrow={service.tag}
          title={service.title}
          subtitle={service.description}
          primaryHref={CONTACT.whatsappLink(`Hola Turismo Bova, quisiera cotizar ${service.title.toLowerCase()}.`)}
        />

        {/* Long form intro + image */}
        <section className="py-20 md:py-28">
          <div className="container-page grid gap-12 lg:gap-20 lg:grid-cols-[1.1fr_1fr] items-center">
            <Reveal>
              <div className="space-y-5 max-w-[58ch]">
                {longCopy.map((p, i) => (
                  <p key={i} className="text-lg text-[var(--color-ink-soft)] leading-relaxed">
                    {p}
                  </p>
                ))}
                <ul className="grid gap-3 pt-4">
                  {service.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-1 grid place-items-center h-5 w-5 rounded-full bg-[var(--color-brand-50)] text-[var(--color-brand-700)] shrink-0">
                        <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 10l4 4 8-9" />
                        </svg>
                      </span>
                      <span className="text-[var(--color-ink)]">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative aspect-[5/4] rounded-3xl bg-white border border-[var(--color-border)] overflow-hidden">
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 70% 60% at 50% 40%, oklch(95% 0.025 232 / 0.5), transparent 70%)",
                  }}
                />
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
              </div>
            </Reveal>
          </div>
        </section>

        {/* Process */}
        <section className="py-20 md:py-28 bg-[var(--color-surface)] border-y border-[var(--color-border)]">
          <div className="container-page">
            <Reveal>
              <p className="display-eyebrow">Cómo trabajamos</p>
              <h2 className="display-section mt-4 max-w-[20ch] text-balance">
                Tres pasos para tener el bus operando.
              </h2>
            </Reveal>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {process.map((p, i) => (
                <Reveal key={p.step} delay={i * 0.08}>
                  <div className="rounded-3xl bg-white border border-[var(--color-border)] p-7 md:p-8 h-full">
                    <div className="text-5xl md:text-6xl font-semibold tracking-tighter text-[var(--color-brand-200)] num-tabular">
                      {p.step}
                    </div>
                    <h3 className="mt-3 text-xl md:text-2xl font-semibold tracking-tight">{p.title}</h3>
                    <p className="mt-3 text-[var(--color-ink-soft)] leading-relaxed">{p.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Other services */}
        <section className="py-20 md:py-28">
          <div className="container-page">
            <Reveal>
              <p className="display-eyebrow">Otros servicios</p>
              <h2 className="display-section mt-4 text-balance">
                También trabajamos otras líneas con la misma flota.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {others.map((o, i) => (
                <Reveal key={o.slug} delay={i * 0.08}>
                  <Link
                    href={`/${o.slug}`}
                    className="group block h-full rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] p-7 transition-colors hover:bg-white hover:border-[var(--color-border-strong)]"
                  >
                    <p className="display-eyebrow">{o.tag}</p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-tight">{o.title}</h3>
                    <p className="mt-3 text-[var(--color-ink-soft)] leading-relaxed">{o.shortLine}</p>
                    <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-brand-700)] group-hover:gap-2.5 transition-all">
                      Ver detalles
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

export function serviceMetadata(service: Service) {
  return {
    title: `${service.title} en Trujillo, Cajamarca y Lima`,
    description: `${service.description.slice(0, 155)}…`,
    alternates: { canonical: `/${service.slug}` },
    openGraph: {
      title: `${service.title} | ${SITE.name}`,
      description: service.description,
      url: `${SITE.url}/${service.slug}`,
      images: [{ url: service.image, width: 1200, height: 900, alt: service.title }],
    },
    keywords: service.keywords as unknown as string[],
  };
}
