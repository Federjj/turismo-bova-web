import Image from "next/image";
import { CLIENTS } from "@/lib/constants";

export function Clients() {
  const loop = [...CLIENTS, ...CLIENTS, ...CLIENTS, ...CLIENTS];

  return (
    <section
      aria-label="Empresas que confían en nosotros"
      className="border-y border-[var(--color-border)] bg-[var(--color-surface)] py-12 md:py-16 relative overflow-hidden"
    >
      <div className="container-wide">
        <div className="grid gap-10 md:grid-cols-[auto_1fr] items-center">
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-muted)] md:max-w-[220px] text-balance">
            Empresas que ya nos eligieron en minería y agroindustria
          </p>

          <div className="relative overflow-hidden mask-fade-x">
            <div className="marquee-track flex gap-14 md:gap-20 w-max items-center">
              {loop.map((c, i) => (
                <div
                  key={`${c.name}-${i}`}
                  className="flex flex-col items-center gap-2 shrink-0 w-[140px] md:w-[170px]"
                  title={c.name}
                >
                  <div className="relative h-14 md:h-16 w-full">
                    <Image
                      src={c.logo}
                      alt={c.name}
                      fill
                      sizes="170px"
                      className="object-contain"
                    />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink-muted)] font-medium">
                    {c.sector}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
