"use client";

import { useState } from "react";
import { CONTACT, SERVICES } from "@/lib/constants";
import { Reveal } from "./Reveal";

export function Contact() {
  const [form, setForm] = useState<{
    nombre: string;
    empresa: string;
    servicio: string;
    ruta: string;
    mensaje: string;
  }>({
    nombre: "",
    empresa: "",
    servicio: SERVICES[0].title,
    ruta: "",
    mensaje: "",
  });

  const buildMessage = () => {
    const lines = [
      "Hola Turismo Bova, quisiera una cotización:",
      "",
      `• Nombre: ${form.nombre || "(sin indicar)"}`,
      form.empresa ? `• Empresa: ${form.empresa}` : null,
      `• Servicio: ${form.servicio}`,
      form.ruta ? `• Ruta o destino: ${form.ruta}` : null,
      form.mensaje ? `• Detalles: ${form.mensaje}` : null,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = CONTACT.whatsappLink(buildMessage());
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contacto" className="py-24 md:py-32 relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] hero-orb-1 opacity-30 blur-3xl rounded-full" />
      </div>

      <div className="container-page grid gap-14 lg:gap-20 lg:grid-cols-[1fr_1.2fr] items-start">
        <div>
          <Reveal>
            <p className="display-eyebrow">Contacto</p>
            <h2 className="display-section mt-4 text-balance">
              Cotiza tu servicio{" "}
              <span className="text-[var(--color-brand-700)]">en menos de 5 minutos</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg text-[var(--color-ink-soft)] max-w-[48ch] leading-relaxed">
              Cuéntanos qué necesitas y te respondemos por WhatsApp con
              disponibilidad y precio. Si es un contrato de personal, coordinamos
              una visita.
            </p>
          </Reveal>

          <div className="mt-12 space-y-6">
            <Reveal delay={0.15}>
              <ContactRow
                label="WhatsApp principal"
                value={CONTACT.phoneDisplayPrimary}
                href={CONTACT.whatsappLink()}
              />
            </Reveal>
            <Reveal delay={0.2}>
              <ContactRow
                label="WhatsApp alterno"
                value={CONTACT.phoneDisplaySecondary}
                href={CONTACT.whatsappLinkSecondary()}
              />
            </Reveal>
            <Reveal delay={0.25}>
              <ContactRow
                label="Correo"
                value={CONTACT.email}
                href={`mailto:${CONTACT.email}`}
                hint={`También recibimos en ${CONTACT.emailFallback}`}
              />
            </Reveal>
            <Reveal delay={0.3}>
              <ContactRow
                label="Base operativa"
                value="Trujillo, La Libertad"
                hint="Operamos a nivel nacional según contrato"
              />
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.15}>
          <form
            onSubmit={submit}
            className="rounded-3xl border border-[var(--color-border)] bg-white p-6 md:p-9 lg:p-10 shadow-[0_30px_80px_-30px_oklch(33%_0.10_238_/_0.15)]"
          >
            <div className="grid gap-5">
              <Field label="Nombre" required>
                <input
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  required
                  type="text"
                  className="field"
                  autoComplete="name"
                  placeholder="Tu nombre"
                />
              </Field>
              <Field label="Empresa" hint="Opcional, si cotizas para una empresa">
                <input
                  value={form.empresa}
                  onChange={(e) => setForm({ ...form, empresa: e.target.value })}
                  type="text"
                  className="field"
                  autoComplete="organization"
                  placeholder="Nombre de la empresa"
                />
              </Field>
              <Field label="Servicio" required>
                <select
                  value={form.servicio}
                  onChange={(e) => setForm({ ...form, servicio: e.target.value })}
                  className="field"
                >
                  {SERVICES.map((s) => (
                    <option key={s.slug} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Ruta o destino" hint="Ej: Trujillo → Cajamarca, ida y vuelta">
                <input
                  value={form.ruta}
                  onChange={(e) => setForm({ ...form, ruta: e.target.value })}
                  type="text"
                  className="field"
                  placeholder="¿De dónde a dónde?"
                />
              </Field>
              <Field label="Detalles" hint="Fechas, frecuencia, número de pasajeros">
                <textarea
                  value={form.mensaje}
                  onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                  rows={4}
                  className="field resize-y min-h-[120px]"
                  placeholder="Cuéntanos lo que necesitas"
                />
              </Field>
            </div>

            <button type="submit" className="btn-primary w-full mt-8">
              Enviar cotización por WhatsApp
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                <path d="M20.52 3.48A11.94 11.94 0 0012.04 0C5.5 0 .2 5.3.2 11.84c0 2.08.55 4.11 1.6 5.9L0 24l6.4-1.68a11.86 11.86 0 005.64 1.44h.01c6.54 0 11.84-5.3 11.84-11.84a11.8 11.8 0 00-3.37-8.44z" />
              </svg>
            </button>
            <p className="mt-4 text-xs text-[var(--color-ink-muted)] text-center leading-relaxed">
              Al enviar abrimos WhatsApp con tu mensaje listo. Nada se guarda en este sitio.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function ContactRow({
  label,
  value,
  href,
  hint,
}: {
  label: string;
  value: string;
  href?: string;
  hint?: string;
}) {
  const content = (
    <>
      <div className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink-muted)] font-medium">{label}</div>
      <div className="mt-1.5 text-xl font-semibold text-[var(--color-ink)] num-tabular">{value}</div>
      {hint ? <div className="text-sm text-[var(--color-ink-muted)] mt-1">{hint}</div> : null}
    </>
  );
  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className="block group"
      >
        {content}
        <div className="mt-1.5 inline-flex items-center text-sm font-semibold text-[var(--color-brand-700)] group-hover:text-[var(--color-brand-800)] transition-colors">
          Abrir
          <svg viewBox="0 0 16 16" className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </div>
      </a>
    );
  }
  return <div>{content}</div>;
}

function Field({
  label,
  required,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
        {label}
        {required && <span className="text-[var(--color-brand-700)] ml-1" aria-hidden>*</span>}
      </span>
      {children}
      {hint ? (
        <span className="block text-xs text-[var(--color-ink-muted)] mt-1.5">{hint}</span>
      ) : null}
    </label>
  );
}
