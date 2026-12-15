import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportVibeError } from "../lib/vibe-error-reporting";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import { MobileCtaBar } from "../components/mobile-cta-bar";
import { CookieBanner } from "../components/cookie-banner";
import { AuryiaChat } from "../components/auryia-chat";
import { SITE } from "../components/site-data";

const FONT_DISPLAY = "Cormorant Garamond:ital,wght@0,400;0,500;0,600;0,700;1,500";
const FONT_BODY = "DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Página no encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          La página que buscas no existe o se ha movido.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-terracota px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:bg-terracota-hover hover:scale-[1.02]"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportVibeError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Esta página no ha podido cargarse
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Algo ha fallado por nuestra parte. Puedes recargar o volver al inicio.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-terracota px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-terracota-hover"
          >
            Reintentar
          </button>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Camper Experience Menorca" },
      {
        name: "description",
        content:
          "Alquiler camper en Menorca: recorre la isla a tu ritmo, sin hotel y sin horarios. Te recogemos en el aeropuerto, kilómetros ilimitados y asesoramiento local.",
      },
      { name: "author", content: "Camper Experience Menorca" },
      {
        property: "og:title",
        content: "Camper Experience Menorca — alquiler camper en Menorca",
      },
      {
        property: "og:description",
        content:
          "Menorca a tu ritmo, sin hotel y sin prisa. Te recogemos en el aeropuerto y te entregamos la camper lista para vivir la isla.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE.url}/` },
      { name: "twitter:card", content: "summary_large_image" },
      // TODO: añadir og:image con una foto real cuando esté definida la URL de producción.
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: `https://fonts.googleapis.com/css2?family=${FONT_DISPLAY}&family=${FONT_BODY}&display=swap`,
      },
      { rel: "stylesheet", href: appCss },
      // TODO: añadir favicon y apple-touch-icon cuando estén listos.
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Camper Experience Menorca",
          url: `${SITE.url}/`,
          telephone: SITE.phoneDisplay,
          email: SITE.email,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Sant Lluís",
            addressRegion: "Illes Balears",
            postalCode: "07711",
            addressCountry: "ES",
            // TODO: completar dirección postal exacta (calle) cuando Rubén la confirme.
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ],
              opens: "08:00",
              closes: "14:00",
            },
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ],
              opens: "16:00",
              closes: "20:00",
            },
          ],
          sameAs: [SITE.instagram],
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: SITE.googleRating.replace(",", "."),
            reviewCount: SITE.googleReviewCount,
          },
          // TODO: añadir coordenadas (geo) cuando estén confirmadas.
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col bg-background">
        <SiteHeader />
        <main className="flex-1 pb-28 sm:pb-0">
          <Outlet />
        </main>
        <SiteFooter />
        <MobileCtaBar />
        <CookieBanner />
        <AuryiaChat />
      </div>
    </QueryClientProvider>
  );
}
