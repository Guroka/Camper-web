import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  variant?: "light" | "dark";
};

/**
 * Logo provisional: silueta de camper sobre una ola.
 * Reemplazar cuando se suba el logo real de Camper Experience Menorca.
 */
export function Logo({ className, variant = "light" }: LogoProps) {
  const stroke = variant === "light" ? "#FCF8ED" : "#1F2A2E";
  const accent = "#C45A34";
  return (
    <Link
      to="/"
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label="Camper Experience Menorca — inicio"
    >
      <span className="inline-flex h-9 w-9 items-center justify-center">
        <svg viewBox="0 0 48 48" fill="none" className="h-9 w-9" aria-hidden="true">
          {/* ola */}
          <path
            d="M3 30c4-4 8-4 12 0s8 4 12 0 8-4 12 0"
            stroke={accent}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* silueta camper */}
          <path
            d="M8 27V19h14l5 4h6a4 4 0 0 1 4 4v.5"
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M10 27h2.5M33 27h2.5" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="14.5" cy="28.2" r="2" stroke={stroke} strokeWidth="1.8" />
          <circle cx="33.5" cy="28.2" r="2" stroke={stroke} strokeWidth="1.8" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className="font-display text-[1.05rem] font-semibold tracking-wide"
          style={{ color: stroke }}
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
