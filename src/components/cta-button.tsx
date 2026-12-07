import { Link } from "@tanstack/react-router";
import { SITE } from "@/components/site-data";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost-light" | "ghost-dark";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-all duration-200 will-change-transform";

const variants: Record<Variant, string> = {
  primary:
    "bg-terracota px-6 py-3 text-primary-foreground hover:bg-terracota-hover hover:scale-[1.02] active:scale-[0.98]",
  "ghost-light":
    "border border-white/25 bg-white/5 px-5 py-2.5 text-white/90 backdrop-blur-sm hover:border-white/50 hover:bg-white/10 hover:text-white",
  "ghost-dark":
    "border border-slate/15 bg-transparent px-5 py-2.5 text-slate hover:border-terracota/60 hover:text-terracota",
};

type CtaButtonProps = {
  variant?: Variant;
  className?: string;
  label?: string;
};

/**
 * Botón del CTA único del sitio. Abre el calendario de reserva
 * (se embebe además en /reservar). Mismo texto y microcopy siempre.
 */
export function CtaButton({
  variant = "primary",
  className,
  label = "Solicitar reserva",
}: CtaButtonProps) {
  return (
    <Link
      to="/reservar#calendario"
      className={cn(base, variants[variant], className)}
      data-cta="solicitar-reserva"
    >
      {label}
    </Link>
  );
}

export function CtaMicrocopy({
  className,
  children = "Sin compromiso · Te confirmamos disponibilidad lo antes posible",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return <p className={cn("text-xs text-muted-foreground", className)}>{children}</p>;
}
