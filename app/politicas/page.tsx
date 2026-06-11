import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { PageHero } from "@/components/PageHero";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Políticas de privacidad y términos",
  description:
    "Políticas de privacidad, tratamiento de datos personales y términos de servicio de Transportes TurismoBova E.I.R.L.",
  alternates: { canonical: "/politicas" },
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <>
      <Header overlay />
      <main id="main">
        <PageHero
          eyebrow="Políticas"
          title="Privacidad, datos y términos de servicio."
          subtitle="Resumen claro de cómo tratamos tu información y cómo prestamos los servicios contratados."
        />

        <section className="py-20 md:py-28">
          <article className="container-page max-w-3xl prose-policy space-y-10 text-[var(--color-ink-soft)]">
            <Block title="1. Sobre nosotros">
              <p>
                {SITE.legalName} es una empresa peruana con base operativa en
                Trujillo, La Libertad. Prestamos servicios de transporte de
                personal, transporte turístico, transporte escolar y servicios
                especiales en el Perú.
              </p>
            </Block>

            <Block title="2. Datos personales que recolectamos">
              <p>Cuando contactas con nosotros podemos recolectar:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Tu nombre y nombre de tu empresa.</li>
                <li>Datos de contacto: WhatsApp, teléfono, correo.</li>
                <li>Detalles del servicio solicitado (ruta, fechas, pasajeros).</li>
              </ul>
              <p>
                No almacenamos esta información en este sitio web. Los mensajes
                enviados desde el formulario se abren directamente en WhatsApp.
              </p>
            </Block>

            <Block title="3. Uso de los datos">
              <p>
                Usamos tu información únicamente para cotizar, prestar y dar
                seguimiento al servicio contratado. No compartimos datos con
                terceros salvo por exigencia legal.
              </p>
            </Block>

            <Block title="4. Tus derechos">
              <p>
                Puedes solicitar el acceso, rectificación o eliminación de tus
                datos escribiendo a <a className="text-[var(--color-brand-700)] underline" href="mailto:gerencia@turismobova.com">gerencia@turismobova.com</a>.
              </p>
            </Block>

            <Block title="5. Términos de servicio">
              <p>
                Cada servicio se rige por la cotización aceptada y por el
                contrato firmado con la empresa contratante. Los plazos, rutas y
                condiciones específicas se detallan en cada propuesta.
              </p>
            </Block>

            <Block title="6. Cookies">
              <p>
                Este sitio no utiliza cookies de seguimiento. Solo se cargan
                fuentes y estilos desde proveedores estándar de internet.
              </p>
            </Block>

            <p className="text-sm text-[var(--color-ink-muted)] pt-8 border-t border-[var(--color-border)]">
              Última actualización: {new Date().getFullYear()}.
            </p>
          </article>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-ink)] mb-4">{title}</h2>
      <div className="space-y-3 leading-relaxed">{children}</div>
    </section>
  );
}
