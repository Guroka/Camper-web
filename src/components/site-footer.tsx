import { Link, useLocation } from "@tanstack/react-router";
import { MapPin, Clock, Phone, Mail, Instagram, Star } from "lucide-react";
import { Logo } from "./logo";
import { NAV_ITEMS, SITE } from "./site-data";

const LEGAL_LINKS = [
  { label: "Aviso legal", to: "/aviso-legal" },
  { label: "Política de privacidad", to: "/privacidad" },
  { label: "Política de cookies", to: "/cookies" },
];

export function SiteFooter() {
  return (
    <footer className="slate-gradient mt-0 text-white/80">
      <div className="mx-auto max-w-6xl px-4 py-12 pb-28 sm:px-6 lg:py-16 lg:pb-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo variant="light" />
            <p className="mt-4 max-w-xs text-sm text-white/60">
              Un negocio local de Binibeca Vell que te recoge en el aeropuerto y te asesora durante
              todo tu viaje por Menorca.
            </p>
            <a
              href={SITE.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs text-white/70 transition-colors hover:text-white"
            >
              <Star className="h-3.5 w-3.5 fill-terracota text-terracota" />
              <span className="font-semibold">{SITE.googleRating}</span>
              <span className="text-white/50">en Google · {SITE.googleReviewCount} reseñas</span>
            </a>
          </div>

          <FooterCol title="Navega">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="block py-1 text-sm text-white/65 transition-colors hover:text-terracota-hover"
              >
                {item.label}
              </Link>
            ))}
          </FooterCol>

          <FooterCol title="Contacto">
            <a
              href={SITE.phoneHref}
              className="flex items-center gap-2 py-1 text-sm text-white/65 transition-colors hover:text-white"
            >
              <Phone className="h-4 w-4 text-terracota" />
              {SITE.phoneDisplay}
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="flex items-center gap-2 py-1 text-sm text-white/65 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4 text-terracota" />
              {SITE.email}
            </a>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 py-1 text-sm text-white/65 transition-colors hover:text-white"
            >
              <Instagram className="h-4 w-4 text-terracota" />
              {SITE.instagramHandle}
            </a>
          </FooterCol>

          <FooterCol title="Dónde estamos">
            <div className="flex items-start gap-2 py-1 text-sm text-white/65">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracota" />
              {SITE.addressLine}
            </div>
            <div className="flex items-start gap-2 py-1 text-sm text-white/65">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-terracota" />
              <span>
                Lun a dom · 08:00–14:00
                <br />y 16:00–20:00
              </span>
            </div>
          </FooterCol>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/45">
            © {new Date().getFullYear()} Camper Experience Menorca. Todos los derechos reservados.
          </p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            {LEGAL_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-xs text-white/50 transition-colors hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-3 font-display text-lg font-semibold text-white">{title}</h3>
      <div className="flex flex-col">{children}</div>
    </div>
  );
}
