import type { MetadataRoute } from "next";
import { SITE, SERVICES } from "@/lib/constants";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = [
    { url: `${SITE.url}/`, lastModified: now, changeFrequency: "weekly" as const, priority: 1.0 },
    { url: `${SITE.url}/nosotros/`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${SITE.url}/contacto/`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${SITE.url}/paquetes-colegios/`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${SITE.url}/politicas/`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.3 },
  ];
  const services = SERVICES.map((s) => ({
    url: `${SITE.url}/${s.slug}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));
  return [...base, ...services];
}
