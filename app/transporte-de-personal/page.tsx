import type { Metadata } from "next";
import { SERVICES } from "@/lib/constants";
import { ServiceTemplate, serviceMetadata } from "@/components/ServiceTemplate";

const service = SERVICES.find((s) => s.slug === "transporte-de-personal")!;

export const metadata: Metadata = serviceMetadata(service);

export default function Page() {
  return (
    <ServiceTemplate
      service={service}
      longCopy={[
        "Movemos al personal de tu empresa entre planta, sede y campamento. Tenemos contratos activos con minería en Cajamarca y agroindustria en La Libertad, por lo que conocemos los procedimientos que exige cada sector.",
        "Cada conductor cuenta con SCTR vigente. Las unidades tienen mantenimiento preventivo programado y la documentación corporativa lista para tu área de compras: factura electrónica, RUC activo y pólizas según contrato.",
        "Para contratos mensuales coordinamos un cronograma con tu área de operaciones. Para servicios puntuales bastan 48 horas de anticipación.",
      ]}
      process={[
        { step: "01", title: "Cuéntanos la ruta", desc: "Origen, destino, número de pasajeros, frecuencia y temporada. Por WhatsApp o por formulario." },
        { step: "02", title: "Te enviamos cotización", desc: "El mismo día recibes precio, disponibilidad y propuesta de cronograma. Sin compromisos." },
        { step: "03", title: "Coordinamos el contrato", desc: "Firmamos contrato, validamos documentos y arrancamos. Trato directo con gerencia." },
      ]}
    />
  );
}
