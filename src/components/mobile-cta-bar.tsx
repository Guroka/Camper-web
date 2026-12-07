import { CtaButton } from "./cta-button";

/** Barra fija inferior en móvil con el CTA siempre accesible. */
export function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
      <div className="slate-gradient border-t border-white/10 px-4 pb-4 pt-3 shadow-[0_-8px_24px_-8px_rgba(31,42,46,0.5)]">
        <CtaButton className="w-full" />
        <p className="mt-1.5 text-center text-[0.7rem] text-white/55">
          Sin compromiso · Te confirmamos disponibilidad lo antes posible
        </p>
      </div>
    </div>
  );
}
