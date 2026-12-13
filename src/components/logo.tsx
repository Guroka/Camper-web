import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  variant?: "light" | "dark";
};

/**
 * Logo de Camper Experience Menorca: icono (sol y furgoneta) + texto en HTML.
 * Solo se usa sobre fondo oscuro (cabecera y pie).
 */
export function Logo({ className, variant = "light" }: LogoProps) {
  const text = variant === "light" ? "#FCF8ED" : "#1F2A2E";
  const accent = "#C45A34";
  return (
    <Link
      to="/"
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label="Camper Experience Menorca — inicio"
    >
      <img src="/logo/logo-icono.svg" alt="" aria-hidden="true" className="h-10 w-auto lg:h-12" />
      <span className="flex flex-col leading-none">
        <span
          className="font-display text-[1.05rem] font-semibold tracking-wide"
          style={{ color: text }}
        >
          Camper Experience
        </span>
        <span
          className="font-body text-[0.6rem] uppercase tracking-[0.28em]"
          style={{ color: accent }}
        >
          Menorca
        </span>
      </span>
    </Link>
  );
}
