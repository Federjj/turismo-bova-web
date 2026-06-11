"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CONTACT, SERVICES } from "@/lib/constants";

type NavItem =
  | { kind: "link"; href: string; label: string }
  | { kind: "dropdown"; label: string; items: { href: string; label: string; desc?: string }[] };

const NAV: NavItem[] = [
  {
    kind: "dropdown",
    label: "Servicios",
    items: SERVICES.map((s) => ({
      href: `/${s.slug}`,
      label: s.title,
      desc: s.tag,
    })),
  },
  { kind: "link", href: "/#cobertura", label: "Cobertura" },
  { kind: "link", href: "/#flota", label: "Flota" },
  {
    kind: "dropdown",
    label: "Paquetes",
    items: [
      { href: "/paquetes-colegios", label: "Paquetes para colegios", desc: "Promociones y full days" },
    ],
  },
  { kind: "link", href: "/nosotros", label: "Nosotros" },
  { kind: "link", href: "/contacto", label: "Contacto" },
];

export function Header({ overlay = true }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileSub, setOpenMobileSub] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const isFloating = overlay && !scrolled;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background,backdrop-filter,border-color] duration-300 ${
        scrolled || !overlay
          ? "bg-white/85 backdrop-blur-xl border-b border-[var(--color-border)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container-wide flex h-[68px] md:h-[78px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 shrink-0 relative" aria-label="Turismo Bova inicio">
          <Image
            src="/logos/logo-white.png"
            alt="Turismo Bova"
            width={160}
            height={64}
            priority
            className={`h-9 w-auto md:h-11 transition-opacity duration-300 ${
              isFloating ? "opacity-100" : "opacity-0"
            }`}
          />
          <Image
            src="/logos/logo-color.png"
            alt=""
            aria-hidden
            width={160}
            height={64}
            className={`absolute inset-0 h-9 w-auto md:h-11 transition-opacity duration-300 ${
              isFloating ? "opacity-0" : "opacity-100"
            }`}
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-0.5" aria-label="Principal">
          {NAV.map((item) =>
            item.kind === "link" ? (
              <a
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-md text-[0.92rem] font-medium transition-colors ${
                  isFloating
                    ? "text-white/85 hover:text-white hover:bg-white/10"
                    : "text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface)]"
                }`}
              >
                {item.label}
              </a>
            ) : (
              <DropdownItem
                key={item.label}
                item={item}
                isFloating={isFloating}
                isOpen={openDropdown === item.label}
                onOpen={() => setOpenDropdown(item.label)}
                onClose={() => setOpenDropdown(null)}
              />
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={CONTACT.whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-semibold transition-all ${
              isFloating
                ? "bg-white text-[var(--color-brand-700)] hover:bg-white/95 active:scale-[0.97]"
                : "btn-primary !py-2.5 !px-4"
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
              <path d="M20.52 3.48A11.94 11.94 0 0012.04 0C5.5 0 .2 5.3.2 11.84c0 2.08.55 4.11 1.6 5.9L0 24l6.4-1.68a11.86 11.86 0 005.64 1.44h.01c6.54 0 11.84-5.3 11.84-11.84a11.8 11.8 0 00-3.37-8.44z" />
            </svg>
            Cotizar
          </a>
          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`lg:hidden h-10 w-10 grid place-items-center rounded-md transition-colors ${
              isFloating
                ? "bg-white/10 hover:bg-white/20 backdrop-blur"
                : "border border-[var(--color-border)] hover:bg-[var(--color-surface)]"
            }`}
          >
            <span className="sr-only">{open ? "Cerrar" : "Menú"}</span>
            <div className="relative h-3.5 w-5">
              <span
                className={`absolute left-0 right-0 h-[2px] transition-transform duration-200 ${
                  isFloating ? "bg-white" : "bg-[var(--color-ink)]"
                } ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 right-0 h-[2px] transition-transform duration-200 ${
                  isFloating ? "bg-white" : "bg-[var(--color-ink)]"
                } ${open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"}`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="lg:hidden fixed inset-x-0 top-[68px] md:top-[78px] bottom-0 bg-white overflow-y-auto"
          >
            <nav className="container-page py-6 flex flex-col gap-1" aria-label="Móvil">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.kind === "link" ? item.href : item.label}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: i * 0.04, ease: [0.23, 1, 0.32, 1] }}
                >
                  {item.kind === "link" ? (
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block py-4 text-lg font-semibold text-[var(--color-ink)] border-b border-[var(--color-border)]"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <div className="border-b border-[var(--color-border)]">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMobileSub(openMobileSub === item.label ? null : item.label)
                        }
                        className="w-full flex items-center justify-between py-4 text-lg font-semibold text-[var(--color-ink)]"
                      >
                        {item.label}
                        <span
                          className={`text-[var(--color-brand-700)] transition-transform duration-200 ${
                            openMobileSub === item.label ? "rotate-45" : ""
                          }`}
                          aria-hidden
                        >
                          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            <path d="M8 3v10M3 8h10" />
                          </svg>
                        </span>
                      </button>
                      <AnimatePresence>
                        {openMobileSub === item.label && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                            className="overflow-hidden pb-3"
                          >
                            {item.items.map((s) => (
                              <li key={s.href}>
                                <Link
                                  href={s.href}
                                  onClick={() => setOpen(false)}
                                  className="block py-2.5 pl-4 text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]"
                                >
                                  {s.label}
                                  {s.desc && (
                                    <span className="block text-xs text-[var(--color-ink-muted)]">{s.desc}</span>
                                  )}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </motion.div>
              ))}
              <a
                href={CONTACT.whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-6"
              >
                Cotizar por WhatsApp
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function DropdownItem({
  item,
  isFloating,
  isOpen,
  onOpen,
  onClose,
}: {
  item: Extract<NavItem, { kind: "dropdown" }>;
  isFloating: boolean;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const closeTimer = useRef<NodeJS.Timeout | null>(null);

  const handleEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    onOpen();
  };

  const handleLeave = () => {
    closeTimer.current = setTimeout(onClose, 120);
  };

  return (
    <div
      className="relative"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <button
        type="button"
        className={`flex items-center gap-1.5 px-3.5 py-2 rounded-md text-[0.92rem] font-medium transition-colors ${
          isFloating
            ? "text-white/85 hover:text-white hover:bg-white/10"
            : "text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface)]"
        }`}
        aria-haspopup="menu"
        aria-expanded={isOpen}
      >
        {item.label}
        <svg
          viewBox="0 0 12 12"
          className={`h-3 w-3 opacity-70 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden
        >
          <path d="M3 4.5L6 7.5L9 4.5" />
        </svg>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="absolute left-0 top-full pt-3"
            style={{ transformOrigin: "top left" }}
          >
            <div className="w-[320px] rounded-xl bg-white border border-[var(--color-border)] shadow-[0_24px_60px_-20px_oklch(33%_0.10_238_/_0.2)] p-2.5">
              {item.items.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="flex flex-col gap-0.5 px-3 py-2.5 rounded-md hover:bg-[var(--color-brand-50)] transition-colors group"
                  onClick={onClose}
                >
                  <span className="text-[0.95rem] font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-brand-700)] transition-colors">
                    {s.label}
                  </span>
                  {s.desc && (
                    <span className="text-xs text-[var(--color-ink-muted)]">{s.desc}</span>
                  )}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
