import { createFileRoute } from "@tanstack/react-router";
import { Section, SectionTitle } from "@/components/section";

function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: { h: string; p: string }[];
}) {
  return (
    <Section variant="cream" className="!py-16 lg:!py-20">
      <div className="mx-auto max-w-2xl">
        <SectionTitle>{title}</SectionTitle>
        <p className="mt-4 text-muted-foreground">{intro}</p>
        <div className="mt-8 space-y-6">
          {sections.map((s) => (
            <div key={s.h}>
              <h2 className="font-display text-xl font-semibold text-slate">{s.h}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.p}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export const Route = createFileRoute("/aviso-legal")({
  head: () => ({
    meta: [
      { title: "Aviso legal · Camper Experience Menorca" },
      {
        name: "description",
        content: "Aviso legal de Camper Experience Menorca.",
      },
    ],
  }),
  component: () => (
    <LegalPage
      title="Aviso legal"
      intro="Información legal de Camper Experience Menorca."
      sections={[
        {
          h: "Titular",
          p: "Camper Experience Menorca, con base en Binibeca Vell (Menorca, Islas Baleares). Para cualquier cuestión, puedes escribirnos a camperexperience.menorca@gmail.com.",
        },
        {
          h: "Objeto",
          p: "El presente aviso legal regula el uso del sitio web de Camper Experience Menorca, que ofrece información sobre el alquiler de una camper en Menorca.",
        },
        {
          h: "Aceptación",
          p: "El acceso y uso del sitio atribuye la condición de usuario e implica la aceptación plena de las presentes condiciones.",
        },
      ]}
    />
  ),
});
