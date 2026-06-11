import type { Metadata } from "next";
import { SERVICES } from "@/lib/constants";
import { ServiceTemplate, serviceMetadata } from "@/components/ServiceTemplate";

const service = SERVICES.find((s) => s.slug === "transporte-turistico")!;

export const metadata: Metadata = serviceMetadata(service);

export default function Page() {
  return (
    <ServiceTemplate
      service={service}
      longCopy={[
        "Llevamos a tu grupo a recorrer el norte y el centro del Perú. Trabajamos con agencias de turismo y con grupos cerrados que organizan sus propios viajes.",
        "Cotizamos por destino y duración. Nuestros conductores conocen las rutas y paraderos seguros. Coordinamos paradas, horarios y comunicación con el coordinador del grupo durante el viaje.",
        "Tenemos buses con aire acondicionado, asientos reclinables y espacios para equipaje. Para viajes largos, el bus de doble piso es ideal.",
      ]}
      process={[
        { step: "01", title: "Define destino y fechas", desc: "Cuéntanos a dónde van, cuántos son y cuándo. Si tienes itinerario, mejor." },
        { step: "02", title: "Recibes el plan", desc: "Te enviamos cotización con ruta, horarios y unidad recomendada según el tamaño del grupo." },
        { step: "03", title: "Listos para viajar", desc: "Confirmamos punto de encuentro y coordinador. El día del viaje el conductor llega con anticipación." },
      ]}
    />
  );
}
