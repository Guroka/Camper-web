import { createFileRoute } from "@tanstack/react-router";
import { Section, SectionTitle } from "@/components/section";
import { SITE } from "@/components/site-data";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Política de cookies · Camper Experience Menorca" },
      {
        name: "description",
        content: "Política de cookies de Camper Experience Menorca.",
      },
      { property: "og:url", content: `${SITE.url}/cookies` },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/cookies` }],
  }),
  component: () => (
    <Section variant="cream" className="!py-16 lg:!py-20">
      <div className="mx-auto max-w-2xl">
        <SectionTitle>Política de cookies</SectionTitle>
        <p className="mt-4 text-muted-foreground">
          Uso de cookies en el sitio de Camper Experience Menorca.
        </p>
        <div className="mt-8 space-y-6">
          {[
            {
              h: "Qué son las cookies",
              p: "Las cookies son pequeños ficheros que se almacenan en tu navegador. En este sitio se utilizan, en su caso, cookies de carácter técnico o analítico anónimo.",
            },
            {
              h: "Gestión",
              p: "Puedes configurar tu navegador para aceptar o rechazar las cookies. Algunas funciones del sitio pueden no funcionar si las desactivas.",
            },
          ].map((s) => (
            <div key={s.h}>
              <h2 className="font-display text-xl font-semibold text-slate">{s.h}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.p}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  ),
});
