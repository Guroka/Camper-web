import { createFileRoute } from "@tanstack/react-router";
import { Section, SectionTitle } from "@/components/section";
import { SITE } from "@/components/site-data";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: "Política de privacidad · Camper Experience Menorca" },
      {
        name: "description",
        content: "Política de privacidad de Camper Experience Menorca.",
      },
      { property: "og:url", content: `${SITE.url}/privacidad` },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/privacidad` }],
  }),
  component: () => (
    <Section variant="cream" className="!py-16 lg:!py-20">
      <div className="mx-auto max-w-2xl">
        <SectionTitle>Política de privacidad</SectionTitle>
        <p className="mt-4 text-muted-foreground">
          Cómo tratamos tus datos en Camper Experience Menorca.
        </p>
        <div className="mt-8 space-y-6">
          {[
            {
              h: "Datos que tratamos",
              p: "Tratamos los datos que nos facilitas al solicitar una reserva (nombre y email) con el único fin de gestionar tu petición y responderte.",
            },
            {
              h: "Conservación",
              p: "Conservamos tus datos mientras dure la gestión de tu solicitud y, en su caso, el plazo legal aplicable.",
            },
            {
              h: "Tus derechos",
              p: "Puedes ejercer tus derechos de acceso, rectificación, supresión y oposición escribiéndonos a camperexperience.menorca@gmail.com.",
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
