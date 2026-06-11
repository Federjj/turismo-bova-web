import { CONTACT } from "@/lib/constants";
import { HeroSlider } from "./HeroSlider";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  primaryHref = CONTACT.whatsappLink(),
  primaryLabel = "Cotizar por WhatsApp",
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  primaryHref?: string;
  primaryLabel?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-brand-950)] text-white pt-[140px] md:pt-[180px] pb-16 md:pb-24">
      <HeroSlider />

      <div className="container-page max-w-4xl">
        <p className="text-[11px] uppercase tracking-[0.22em] text-white/55 font-medium">{eyebrow}</p>
        <h1 className="display-hero mt-4 text-white text-balance">{title}</h1>
        <p className="mt-6 text-lg md:text-xl text-white/75 leading-relaxed max-w-[60ch]">{subtitle}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href={primaryHref}
            target={primaryHref.startsWith("http") ? "_blank" : undefined}
            rel={primaryHref.startsWith("http") ? "noopener noreferrer" : undefined}
            className="btn-primary"
          >
            {primaryLabel}
          </a>
          <a href="/#servicios" className="btn-ghost-white">
            Ver otros servicios
          </a>
        </div>
      </div>
    </section>
  );
}
