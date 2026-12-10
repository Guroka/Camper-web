import { motion } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Sección con padding vertical consistente (max 80px desktop / 48px móvil). */
export function Section({
  children,
  className,
  variant = "cream",
  style,
}: {
  children: ReactNode;
  className?: string;
  variant?: "cream" | "slate" | "cream-soft" | "terracota-soft";
  style?: CSSProperties;
}) {
  const bg = {
    cream: "bg-cream",
    "cream-soft": "bg-cream-soft sand-grain",
    slate: "slate-gradient text-white",
    "terracota-soft": "bg-terracota-soft",
  }[variant];
  return (
    <section className={cn("py-12 sm:py-16 lg:py-20", bg, className)} style={style}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  );
}

export function SectionEyebrow({
  children,
  dark = false,
}: {
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <span
      className={cn(
        "mb-3 inline-block text-xs font-semibold uppercase tracking-[0.22em]",
        dark ? "text-terracota-hover" : "text-terracota",
      )}
    >
      {children}
    </span>
  );
}

export function SectionTitle({
  children,
  dark = false,
  className,
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
      className={cn(
        "font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.6rem]",
        dark ? "text-white" : "text-slate",
        className,
      )}
    >
      {children}
    </motion.h2>
  );
}

export function Lead({
  children,
  dark = false,
  className,
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "max-w-2xl text-base leading-relaxed sm:text-lg",
        dark ? "text-white/70" : "text-muted-foreground",
        className,
      )}
    >
      {children}
    </p>
  );
}
