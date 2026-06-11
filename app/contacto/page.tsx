import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { PageHero } from "@/components/PageHero";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Cotiza tu servicio de transporte con Turismo Bova por WhatsApp o formulario. Respondemos el mismo día. Trujillo, Cajamarca, Lima y todo el Perú.",
  alternates: { canonical: "/contacto" },
};

export default function Page() {
  return (
    <>
      <Header overlay />
      <main id="main">
        <PageHero
          eyebrow="Contacto"
          title={
            <>
              Cuéntanos qué necesitas{" "}
              <span className="text-[var(--color-brand-300)]">y cotizamos hoy mismo</span>.
            </>
          }
          subtitle="Te respondemos por WhatsApp con disponibilidad y precio. Si es un contrato de personal, coordinamos una visita."
        />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
