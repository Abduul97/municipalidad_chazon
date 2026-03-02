import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube } from "lucide-react";
import { SITE, CONTACT, SOCIAL, EXTERNAL_LINKS } from "@/lib/constants";

const footerLinks = [
  { label: "Consulta de Deuda", href: "/servicios/consulta-deuda" },
  { label: "Adhesión Electrónica", href: "/servicios/adhesion-direccion-electronica" },
  { label: "Ejecución Presupuestaria", href: "/servicios/ejecucion-presupuestaria" },
  { label: "Digesto de Ordenanzas", href: EXTERNAL_LINKS.digesto, external: true },
  { label: "Jurisprudencia IA", href: EXTERNAL_LINKS.jurisprudencia, external: true },
];

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white">
      <div className="section-container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Servicios */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4 text-accent-400">
              Servicios
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-300 hover:text-white transition-colors text-sm"
                    >
                      {link.label} ↗
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-neutral-300 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4 text-accent-400">
              Contacto
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-neutral-300">
                <MapPin size={16} className="mt-0.5 shrink-0 text-accent-400" />
                <span>{CONTACT.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT.phone}`}
                  className="flex items-center gap-3 text-sm text-neutral-300 hover:text-white transition-colors"
                >
                  <Phone size={16} className="shrink-0 text-accent-400" />
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-3 text-sm text-neutral-300 hover:text-white transition-colors"
                >
                  <Mail size={16} className="shrink-0 text-accent-400" />
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-neutral-300">
                <Clock size={16} className="mt-0.5 shrink-0 text-accent-400" />
                <span>{CONTACT.horarios}</span>
              </li>
            </ul>
          </div>

          {/* Redes + Logo */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4 text-accent-400">
              Seguinos
            </h4>
            <div className="flex items-center gap-3 mb-6">
              <a
                href={SOCIAL.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-accent-500 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={SOCIAL.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-accent-500 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href={SOCIAL.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-accent-500 transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>
            </div>
            <div className="p-4 rounded-lg bg-white/5 border border-white/10">
              <div className="flex items-center gap-3">
                <img
                  src="/escudo-chazon.png"
                  alt="Escudo de Chazón"
                  className="w-10 h-10 object-contain"
                />
                <div>
                  <p className="font-heading font-bold text-sm">{SITE.name}</p>
                  <p className="text-xs text-neutral-400">Córdoba, Argentina</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="section-container py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-400">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-white transition-colors">
              Política de Privacidad
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Términos y Condiciones
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
