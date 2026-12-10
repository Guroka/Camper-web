import { createFileRoute } from "@tanstack/react-router";
import { Section, SectionTitle } from "@/components/section";

function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: { h: string; p: React.ReactNode }[];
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
              <div className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.p}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function ExternalA({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-terracota underline-offset-4 hover:underline"
    >
      {children}
    </a>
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
          p: (
            <div className="space-y-2">
              <p>Camper Experience Menorca, con base en Binibeca Vell (Menorca, Islas Baleares).</p>
              <p>
                {/* TODO: añadir razón social / nombre y apellidos del titular cuando Rubén lo confirme. */}
                Razón social / nombre del titular:{" "}
                <span className="font-medium">TODO (pendiente de confirmar)</span>
              </p>
              <p>
                {/* TODO: añadir NIF/CIF del titular cuando Rubén lo confirme. */}
                NIF/CIF: <span className="font-medium">TODO (pendiente de confirmar)</span>
              </p>
              <p>
                {/* TODO: añadir domicilio completo del titular cuando Rubén lo confirme. */}
                Domicilio: <span className="font-medium">TODO (pendiente de confirmar)</span>
              </p>
              <p>
                Contacto:{" "}
                <a
                  className="text-terracota underline-offset-4 hover:underline"
                  href="mailto:camperexperience.menorca@gmail.com"
                >
                  camperexperience.menorca@gmail.com
                </a>
              </p>
            </div>
          ),
        },
        {
          h: "Objeto",
          p: "El presente aviso legal regula el uso del sitio web de Camper Experience Menorca, que ofrece información sobre el alquiler de una camper en Menorca.",
        },
        {
          h: "Aceptación",
          p: "El acceso y uso del sitio atribuye la condición de usuario e implica la aceptación plena de las presentes condiciones.",
        },
        {
          h: "Créditos de las imágenes",
          p: (
            <div className="space-y-3">
              <p>
                Algunas imágenes de esta web proceden de bancos de imágenes con licencia libre. Se
                listan aquí las que se usan actualmente en la web:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  01. «Binibeca Vell, Menorca» (título orientativo) · Luc.T (Buggenhout, Bélgica) ·{" "}
                  <ExternalA href="https://creativecommons.org/licenses/by/2.0/">
                    CC BY 2.0
                  </ExternalA>{" "}
                  · Wikimedia Commons · <span className="font-medium">URL de origen: TODO</span>.
                </li>
                <li>
                  02. «Atardecer en Binibeca» (título orientativo) · Luca Sbardella ·{" "}
                  <ExternalA href="https://creativecommons.org/licenses/by/2.0/">
                    CC BY 2.0
                  </ExternalA>{" "}
                  · Wikimedia Commons · <span className="font-medium">URL de origen: TODO</span>.
                </li>
                <li>
                  03. «Cala Pregonda» · MontanNito ·{" "}
                  <ExternalA href="https://creativecommons.org/licenses/by-sa/3.0/">
                    CC BY-SA 3.0
                  </ExternalA>{" "}
                  · Wikimedia Commons · <span className="font-medium">URL de origen: TODO</span> ·
                  recortada/adaptada.
                </li>
                <li>
                  04. «Pasarela en el Camí de Cavalls (Cala Mesquida)» (título orientativo) ·
                  Alejandro Muñoz Cabrisas ·{" "}
                  <ExternalA href="https://creativecommons.org/licenses/by-sa/4.0/">
                    CC BY-SA 4.0
                  </ExternalA>{" "}
                  · Wikimedia Commons · <span className="font-medium">URL de origen: TODO</span>.
                </li>
                <li>
                  05. «Textura de arena» (título orientativo) · Suraj Sutar ·{" "}
                  <ExternalA href="https://creativecommons.org/publicdomain/zero/1.0/">
                    CC0
                  </ExternalA>{" "}
                  · WordPress Photo Directory ·{" "}
                  <span className="font-medium">URL de origen: TODO</span>.
                </li>
                <li>
                  07. «Amanecer en Cala Corb, Es Castell» (título orientativo) · Travelinho ·{" "}
                  <ExternalA href="https://creativecommons.org/licenses/by-sa/3.0/">
                    CC BY-SA 3.0
                  </ExternalA>{" "}
                  · Wikimedia Commons · <span className="font-medium">URL de origen: TODO</span>.
                </li>
              </ul>
              <p className="text-xs">
                Nota: la foto 06 (extra) no aparece listada aquí porque no se usa actualmente en la
                web.
                {/* TODO: si se incorpora la foto 06, añadir su crédito (MontanNito, CC BY-SA 3.0, URL de origen). */}
              </p>
            </div>
          ),
        },
      ]}
    />
  ),
});
