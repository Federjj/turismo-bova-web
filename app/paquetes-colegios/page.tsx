import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { PageHero } from "@/components/PageHero";
import { Paquetes } from "@/components/Paquetes";
import { Contact } from "@/components/Contact";
import { FAQ } from "@/components/FAQ";

export const metadata: Metadata = {
  title: "Paquetes para colegios y promociones",
  description:
    "Paseos de promoción y full days educativos con buses propios. Trabajamos con dirección académica y APAFA. Trujillo, Cajamarca y Lima.",
  alternates: { canonical: "/paquetes-colegios" },
};

export default function Page() {
  return (
    <>
      <Header overlay />
      <main id="main">
        <PageHero
          eyebrow="Paquetes para colegios"
          title={
            <>
              Paseos de promoción que{" "}
              <span className="text-[var(--color-brand-300)]">los padres aprueban</span>.
            </>
          }
          subtitle="Diseñamos el cronograma con dirección y APAFA. Bus exclusivo para el grupo, comunicación con padres y conductores con experiencia escolar."
        />
        <Paquetes />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
