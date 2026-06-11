import type { Metadata } from "next";
import { SERVICES } from "@/lib/constants";
import { ServiceTemplate, serviceMetadata } from "@/components/ServiceTemplate";

const service = SERVICES.find((s) => s.slug === "transporte-escolar")!;

export const metadata: Metadata = serviceMetadata(service);

export default function Page() {
  return (
    <ServiceTemplate
      service={service}
      longCopy={[
        "Transportamos a estudiantes y promociones con la responsabilidad que el servicio exige. Trabajamos con direcciones académicas y APAFAS para definir el cronograma del año o del paseo.",
        "Para paseos de promoción, el bus es exclusivo para el grupo. Coordinamos punto de encuentro, ruta, paradas y comunicación constante con padres durante el viaje.",
        "Para rutas escolares regulares, ofrecemos reportes de asistencia y comunicación por WhatsApp con padres. Documentación al día y conductores con experiencia escolar.",
      ]}
      process={[
        { step: "01", title: "Reunión con dirección", desc: "Definimos cronograma, ruta, número de estudiantes y reglas de comunicación." },
        { step: "02", title: "Cotización y autorización", desc: "Enviamos propuesta. La revisas con APAFA y coordinamos firmas." },
        { step: "03", title: "Inicio del servicio", desc: "El bus arranca según calendario. Reportes y atención directa por WhatsApp." },
      ]}
    />
  );
}
