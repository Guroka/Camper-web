import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

const COOKIE_KEY = "cem-cookie-consent";

declare global {
  interface Window {
    __cemCookieConsent?: "accepted" | "rejected";
  }
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COOKIE_KEY);
      if (saved === "accepted" || saved === "rejected") {
        window.__cemCookieConsent = saved;
        return;
      }
      setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const choose = (value: "accepted" | "rejected") => {
    try {
      localStorage.setItem(COOKIE_KEY, value);
    } catch {
      // Si el almacenamiento falla, ocultamos el banner igualmente en esta sesión.
    }
    window.__cemCookieConsent = value;
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-[calc(var(--chat-bottom-offset)+0.75rem)] z-50 px-4 sm:bottom-4 sm:px-6"
      role="dialog"
      aria-label="Preferencias de cookies"
    >
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate/15 bg-cream p-4 shadow-[0_10px_40px_-12px_rgba(31,42,46,0.35)] sm:p-5">
        <p className="text-sm leading-relaxed text-slate/85">
          Usamos cookies para que la web funcione y, solo si lo aceptas, para medir su uso. Puedes
          aceptar o rechazar las cookies opcionales.{" "}
          <Link
            to="/cookies"
            className="font-medium text-terracota underline-offset-4 hover:underline"
          >
            Política de cookies
          </Link>
        </p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => choose("rejected")}
            className="inline-flex items-center justify-center rounded-full border border-slate/25 bg-transparent px-5 py-2.5 text-sm font-medium text-slate transition-colors hover:bg-slate/5"
          >
            Rechazar
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="inline-flex items-center justify-center rounded-full border border-slate/25 bg-transparent px-5 py-2.5 text-sm font-medium text-slate transition-colors hover:bg-slate/5"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
}
