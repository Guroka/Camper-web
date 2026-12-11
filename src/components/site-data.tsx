import { Link } from "@tanstack/react-router";

export type NavItem = {
  label: string;
  to: string;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Inicio", to: "/" },
  { label: "La camper", to: "/la-camper" },
  { label: "Camí de Cavalls", to: "/cami-de-cavalls" },
  { label: "Cómo funciona", to: "/como-funciona" },
  { label: "Sobre nosotros", to: "/sobre" },
  { label: "Tarifas y reserva", to: "/reservar" },
];

export const SITE = {
  url: "https://www.camperexperiencemenorca.com",
  phoneDisplay: "696 18 74 67",
  phoneHref: "tel:+34696187467",
  email: "camperexperience.menorca@gmail.com",
  instagram: "https://www.instagram.com/camper_experience",
  instagramHandle: "@camper_experience",
  addressLine: "Binibeca Vell · Menorca · Islas Baleares",
  googleReviewsUrl: "https://share.google/Lrta3tRHF8VAUEeK9",
  googleRating: "5,0",
  googleReviewCount: 66,
  // Calendario de reserva (se abre en nueva ventana / se embebe en /reservar).
  calendarUrl: "https://api.leadconnectorhq.com/rentals/camper-experience-menorca/rl/camper-h1l1",
};

export function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

export { Link };
