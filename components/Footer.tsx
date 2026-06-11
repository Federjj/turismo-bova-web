import Image from "next/image";
import Link from "next/link";
import { CONTACT, SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-[var(--color-brand-950)] text-white relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 opacity-30">
        <div className="absolute -top-32 left-1/3 w-[500px] h-[500px] hero-orb-1 blur-3xl rounded-full" />
      </div>
      <div className="container-wide relative pt-20 pb-14">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="bg-white/10 backdrop-blur rounded-2xl p-3 inline-block">
              <Image src="/logos/logo-color.png" alt="Turismo Bova" width={160} height={64} className="h-10 w-auto" />
            </div>
            <p className="mt-6 text-white/70 max-w-[36ch] leading-relaxed">
              Empresa peruana de transporte con flota propia. Base operativa en
              Trujillo, cobertura en Cajamarca, Lima y nacional.
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-white/50">
              {SITE.legalName}
            </p>
          </div>

          <div className="md:col-span-2">
            <div className="text-xs uppercase tracking-[0.18em] text-white/55 font-medium mb-4">Servicios</div>
            <ul className="space-y-2.5 text-white/75">
              <li><Link className="hover:text-white transition-colors" href="/transporte-de-personal">Personal</Link></li>
              <li><Link className="hover:text-white transition-colors" href="/transporte-turistico">Turístico</Link></li>
              <li><Link className="hover:text-white transition-colors" href="/transporte-escolar">Escolar</Link></li>
              <li><Link className="hover:text-white transition-colors" href="/transporte-minero">Minería</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="text-xs uppercase tracking-[0.18em] text-white/55 font-medium mb-4">Empresa</div>
            <ul className="space-y-2.5 text-white/75">
              <li><Link className="hover:text-white transition-colors" href="/nosotros">Nosotros</Link></li>
              <li><Link className="hover:text-white transition-colors" href="/paquetes-colegios">Paquetes</Link></li>
              <li><Link className="hover:text-white transition-colors" href="/politicas">Políticas</Link></li>
              <li><Link className="hover:text-white transition-colors" href="/contacto">Contacto</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs uppercase tracking-[0.18em] text-white/55 font-medium mb-4">Contacto</div>
            <ul className="space-y-3 text-white/75">
              <li>
                <a className="hover:text-white transition-colors num-tabular font-medium" href={CONTACT.whatsappLink()} target="_blank" rel="noopener noreferrer">
                  WhatsApp · {CONTACT.phoneDisplayPrimary}
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors num-tabular font-medium" href={CONTACT.whatsappLinkSecondary()} target="_blank" rel="noopener noreferrer">
                  WhatsApp · {CONTACT.phoneDisplaySecondary}
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href={`mailto:${CONTACT.email}`}>
                  {CONTACT.email}
                </a>
              </li>
              <li className="text-sm">Trujillo, La Libertad</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-wide py-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-sm text-white/50">
          <span>© {new Date().getFullYear()} {SITE.name}. Todos los derechos reservados.</span>
          <span className="num-tabular">{SITE.domain}</span>
        </div>
      </div>
    </footer>
  );
}
