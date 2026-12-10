import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X, Star } from "lucide-react";
import { Logo } from "./logo";
import { CtaButton } from "./cta-button";
import { NAV_ITEMS, SITE } from "./site-data";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full slate-gradient transition-colors duration-300",
        scrolled ? "shadow-[0_8px_30px_-12px_rgba(31,42,46,0.4)]" : "",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:py-4">
        <Logo variant="light" />

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.filter((i) => i.to !== "/").map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "rounded-full px-3 py-2 text-sm font-medium transition-colors",
                "text-white/75 hover:text-white",
                location.pathname === item.to && "text-white",
              )}
              activeProps={{ className: "text-white" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ExternalGoogleBadge className="hidden xl:inline-flex" />
          <CtaButton variant="primary" className="shrink-0 px-5 py-2.5" />
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white/90 lg:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden">
          <div className="slate-gradient border-t border-white/10 px-4 pb-6 pt-2 sm:px-6">
            <nav className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "rounded-xl px-4 py-3 text-base font-medium transition-colors",
                    "text-white/80 hover:bg-white/10 hover:text-white",
                    location.pathname === item.to && "bg-white/10 text-white",
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-3">
              <CtaButton variant="primary" className="w-full" />
              <ExternalGoogleBadge className="justify-center" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function ExternalGoogleBadge({ className }: { className?: string }) {
  return (
    <a
      href={SITE.googleReviewsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-1.5 text-xs text-white/70 transition-colors hover:text-white",
        className,
      )}
    >
      <Star className="h-3.5 w-3.5 fill-terracota text-terracota" />
      <span className="font-semibold">{SITE.googleRating}</span>
      <span className="text-white/50">· {SITE.googleReviewCount} reseñas</span>
    </a>
  );
}
