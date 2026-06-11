import { TESTIMONIOS } from "@/lib/constants";
import { Reveal } from "./Reveal";

export function Testimonios() {
  return (
    <section className="py-24 md:py-32 bg-[var(--color-surface)] border-y border-[var(--color-border)]">
      <div className="container-page">
        <div className="max-w-2xl">
          <Reveal>
            <p className="display-eyebrow">Clientes</p>
            <h2 className="display-section mt-4 text-balance">
              Lo que cuentan quienes ya{" "}
              <span className="text-[var(--color-brand-700)]">trabajan con nosotros</span>.
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 md:mt-20 grid gap-6 md:grid-cols-3">
          {TESTIMONIOS.map((t, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <figure className="relative h-full rounded-3xl bg-white border border-[var(--color-border)] p-8 md:p-9 flex flex-col">
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="h-8 w-8 text-[var(--color-brand-300)] mb-5"
                  fill="currentColor"
                >
                  <path d="M9.4 6C5.3 8 3 11.4 3 15.7c0 2.6 1.5 4.3 3.7 4.3 1.9 0 3.3-1.3 3.3-3.2 0-1.7-1.1-2.9-2.6-3-.2 0-.4-.2-.3-.5.4-1.8 1.6-3.4 3.3-4.5.3-.2.3-.5.1-.8L9.8 6c-.1-.1-.3-.1-.4 0zm10 0c-4 2-6.4 5.4-6.4 9.7 0 2.6 1.5 4.3 3.7 4.3 1.9 0 3.3-1.3 3.3-3.2 0-1.7-1.1-2.9-2.6-3-.2 0-.4-.2-.3-.5.4-1.8 1.6-3.4 3.3-4.5.3-.2.3-.5.1-.8L19.8 6c-.1-.1-.3-.1-.4 0z" />
                </svg>
                <blockquote className="text-lg text-[var(--color-ink)] leading-relaxed flex-1">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 pt-6 border-t border-[var(--color-border)]">
                  <div className="font-semibold text-[var(--color-ink)]">{t.author}</div>
                  <div className="text-sm text-[var(--color-ink-muted)]">
                    {t.company} · {t.sector}
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
