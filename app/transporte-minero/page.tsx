import type { Metadata } from "next";
import { SERVICES } from "@/lib/constants";
import { ServiceTemplate, serviceMetadata } from "@/components/ServiceTemplate";

const service = SERVICES.find((s) => s.slug === "transporte-minero")!;

export const metadata: Metadata = serviceMetadata(service);

export default function Page() {
  return (
    <ServiceTemplate
      service={service}
      longCopy={[
        "Atendemos contratos de transporte de personal para minería en Cajamarca y operaciones especiales en el norte del Perú. Hemos trabajado con Minera Tantahuatay y conocemos los procedimientos de acceso a operaciones.",
        "Cada conductor cuenta con SCTR vigente y formación en seguridad. La documentación corporativa está lista para tu área de SST: RUC activo, factura electrónica y pólizas según contrato.",
        "Manejamos cronogramas con turnos rotativos y disponibilidad para campamentos. Para proyectos puntuales, cotizamos por duración del proyecto.",
      ]}
      process={[
        { step: "01", title: "Briefing operativo", desc: "Compartes la ruta, turnos, número de pasajeros y exigencias de tu área de SST." },
        { step: "02", title: "Validación documental", desc: "Verificamos que la documentación cubra los requisitos del proyecto antes de operar." },
        { step: "03", title: "Operación con seguimiento", desc: "Reportes a coordinación, atención directa con gerencia para imprevistos." },
      ]}
    />
  );
}
