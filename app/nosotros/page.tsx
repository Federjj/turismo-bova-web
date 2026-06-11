import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Contact } from "@/components/Contact";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Transportes TurismoBova E.I.R.L. — 5 años moviendo personal de minería y agroindustria desde Trujillo a Cajamarca, Lima y el resto del Perú.",
  alternates: { canonical: "/nosotros" },
};

const VALORES = [
  {
    title: "Trato directo",
    desc: "Hablas con gerencia. Sin tickets, sin call centers, sin intermediarios. Las decisiones se toman rápido.",
  },
  {
    title: "Flota propia",
    desc: "No subcontratamos. Cuando contratas Bova, viajas en un bus Bova. Mantenimiento por nuestro equipo.",
  },
  {
    title: "Documentación al día",
    desc: "SCTR vigente, RUC activo, factura electrónica y pólizas listas para tu área de compras.",
  },
];

export default function Page() {
  return (
    <>
      <Header overlay />
      <main id="main">
        <PageHero
          eyebrow="Nosotros"
          title={
            <>
              5 años moviendo a quienes{" "}
              <span className="text-[var(--color-brand-300)]">construyen el norte del Perú</span>.
            </>
          }
          subtitle="Empezamos en agroindustria en La Libertad. Hoy también trabajamos con minería en Cajamarca y eventos corporativos en Lima. Operamos con flota propia."
        />

        <section className="py-20 md:py-28">
          <div className="container-page grid gap-12 lg:gap-20 lg:grid-cols-[1.1fr_1fr] items-center">
            <Reveal>
              <div className="space-y-5 max-w-[58ch]">
                <p className="text-lg text-[var(--color-ink-soft)] leading-relaxed">
                  Transportes TurismoBova E.I.R.L. nació en {SITE.foundedYear} en Trujillo
                  con un objetivo claro: mover personal de empresas con la
                  responsabilidad que el rubro exige.
                </p>
                <p className="text-lg text-[var(--color-ink-soft)] leading-relaxed">
                  Crecimos atendiendo agroindustria en La Libertad. Cuando una
                  minera de Cajamarca nos pidió cumplir con su área de SST,
                  ajustamos procesos, sumamos SCTR y entramos a operaciones
                  especiales. Hoy compartimos esa misma rigurosidad con cada
                  cliente, sea un colegio o una mina.
                </p>
                <p className="text-lg text-[var(--color-ink-soft)] leading-relaxed">
                  Tenemos tres buses propios mantenidos por nuestro equipo, y
                  preferimos crecer despacio antes que tercerizar. Nuestros
                  clientes saben con qué unidad y con qué conductor van a
                  trabajar.
                </p>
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
                  src="/buses/bus-celeste.png"
                  alt="Bus Turismo Bova"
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

        <section className="py-20 md:py-28 bg-[var(--color-surface)] border-y border-[var(--color-border)]">
          <div className="container-page">
            <Reveal>
              <p className="display-eyebrow">Nuestros valores</p>
              <h2 className="display-section mt-4 text-balance max-w-[20ch]">
                Tres principios que no negociamos.
              </h2>
            </Reveal>
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {VALORES.map((v, i) => (
                <Reveal key={v.title} delay={i * 0.08}>
                  <div className="rounded-3xl bg-white border border-[var(--color-border)] p-7 md:p-8 h-full">
                    <div className="text-3xl md:text-4xl font-semibold tracking-tight text-[var(--color-brand-700)]">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <h3 className="mt-4 text-xl md:text-2xl font-semibold tracking-tight">{v.title}</h3>
                    <p className="mt-3 text-[var(--color-ink-soft)] leading-relaxed">{v.desc}</p>
                  </div>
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
