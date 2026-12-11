import { createFileRoute } from "@tanstack/react-router";
import { CtaButton, CtaMicrocopy } from "@/components/cta-button";
import { Section, SectionEyebrow, SectionTitle, Lead } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { PhotoFrame } from "@/components/photo-frame";
import { SITE } from "@/components/site-data";

// TODO: Rubén elige 2–3 reseñas literales de Google (nombre, mes/año y texto exacto).
const REVIEWS: { name: string; date: string; text: string }[] = [];

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre nosotros · Camper Experience Menorca" },
      {
        name: "description",
        content:
          "Rubén vive en Menorca, lleva muchos años viajando en camper y trabaja en el sector náutico y turístico de la isla. Un negocio local de Binibeca Vell.",
      },
      {
        property: "og:title",
        content: "Sobre Camper Experience Menorca",
      },
      {
        property: "og:description",
        content:
          "Un negocio local de Binibeca Vell, valorado con 5,0★ en Google, que te recoge en el aeropuerto y te asesora durante todo tu viaje.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE.url}/sobre` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/sobre` }],
  }),
  component: Sobre,
});

function Sobre() {
  return (
    <>
      {/* Hero */}
      <Section variant="slate" className="!py-16 lg:!py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionEyebrow dark>Sobre nosotros</SectionEyebrow>
            <h1 className="font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Un local que te trata como a un amigo que viene de visita
            </h1>
            <Lead dark className="mt-4">
              No somos una agencia ni una flota. Somos un negocio de Binibeca Vell, con una sola
              camper, que quiere que conozcas Menorca como la conocemos nosotros.
            </Lead>
            <div className="mt-8 flex flex-col items-start gap-2">
              <CtaButton className="px-8 py-3.5 text-base" />
              <CtaMicrocopy className="text-white/55" />
            </div>
          </div>
          <Reveal>
            <PhotoFrame
              aspect="portrait"
              alt="Rubén de Camper Experience Menorca junto a la camper"
              label="Rubén, de Camper Experience Menorca"
              width={1200}
              height={1500}
            />
          </Reveal>
        </div>
      </Section>

      {/* Historia */}
      <Section variant="cream">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="max-w-2xl">
            <SectionEyebrow>Quién está detrás</SectionEyebrow>
            <SectionTitle>Hola, soy Rubén</SectionTitle>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate/85">
              <p>
                Vivo en Menorca y llevo muchos años viajando en camper. Para mí, no hay mejor manera
                de conocer una isla que durmiendo donde te pilla el día, sin horarios y sin prisa.
              </p>
              <p>
                Mi día a día transcurre en el sector náutico y turístico de Menorca, así que conozco
                bien la isla, sus calas y la gente que la hace posible. Empecé alquilando mi camper
                porque quería que más gente viviera Menorca así: con libertad, pero con alguien
                local al otro lado del teléfono por si surge cualquier cosa.
              </p>
              <p>
                Por eso te recogemos en el aeropuerto y te damos una guía de lugares donde pasar la
                noche. No es solo alquilar un vehículo: es que tu viaje por la isla salga bien.
              </p>
            </div>
            <div className="mt-8 flex flex-col items-start gap-2">
              <CtaButton className="px-8 py-3.5 text-base" />
              <CtaMicrocopy />
            </div>
          </div>
          <Reveal className="lg:pt-16">
            <PhotoFrame
              aspect="portrait"
              alt="Camper de Camper Experience Menorca aparcada junto al mar en Menorca"
              label="Binibeca Vell · Menorca"
              src="/fotos/sobre-camper-mar.webp"
              width={1140}
              height={996}
            />
          </Reveal>
        </div>
      </Section>

      {/* Reseñas reales */}
      <Section variant="cream-soft">
        <Reveal className="mx-auto max-w-2xl rounded-3xl border border-slate/10 bg-card p-8 text-center sm:p-10">
          <span className="font-display text-5xl text-terracota">★</span>
          <p className="mt-3 font-display text-4xl font-semibold text-slate">
            {SITE.googleRating} en Google
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            {SITE.googleReviewCount} reseñas de clientes reales
          </p>
          <a
            href={SITE.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate/20 px-5 py-2.5 text-sm font-medium text-slate transition-colors hover:border-terracota/50 hover:text-terracota"
          >
            Ver las reseñas en Google
          </a>
        </Reveal>
        {REVIEWS.length > 0 ? (
          <div className="mx-auto mt-8 grid max-w-5xl gap-4 md:grid-cols-3">
            {REVIEWS.slice(0, 3).map((r) => (
              <article
                key={`${r.name}-${r.date}`}
                className="rounded-2xl border border-slate/10 bg-card p-6 text-left shadow-sm"
              >
                <p className="text-sm text-terracota" aria-label="5 de 5 estrellas">
                  ★★★★★
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">“{r.text}”</p>
                <div className="mt-4 flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-terracota-soft text-sm font-semibold text-terracota">
                    {r.name.slice(0, 1)}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-slate">{r.name}</p>
                    <p className="text-xs text-muted-foreground">{r.date}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : null}
      </Section>

      {/* CTA */}
      <Section variant="slate">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            ¿Hablamos de tu viaje?
          </h2>
          <div className="mt-8 flex flex-col items-center gap-2">
            <CtaButton className="px-8 py-3.5 text-base" />
            <CtaMicrocopy className="text-white/55" />
          </div>
        </div>
      </Section>
    </>
  );
}
