import { motion } from "framer-motion";
import { Footprints, Route as RouteIcon, Moon, ArrowRight, Check } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CtaButton, CtaMicrocopy } from "@/components/cta-button";
import { PhotoFrame } from "@/components/photo-frame";
import { Section, SectionEyebrow, SectionTitle, Lead } from "@/components/section";
import { Reveal, RevealGroup, itemVariants } from "@/components/reveal";
import { SITE } from "@/components/site-data";

export const Route = createFileRoute("/cami-de-cavalls")({
  head: () => ({
    meta: [
      { title: "Camí de Cavalls · Camper Experience Menorca" },
      {
        name: "description",
        content:
          "Recorre el Camí de Cavalls de Menorca a pie y en camper: tú caminas las etapas, nosotros movemos la camper al final de cada una. Del 1 de abril al 31 de mayo y del 20 de septiembre al 30 de octubre.",
      },
      {
        property: "og:title",
        content: "Camí de Cavalls a pie y en camper en Menorca",
      },
      {
        property: "og:description",
        content:
          "Haces las etapas caminando y nosotros movemos la camper hasta el final de cada etapa. La mejor época para los clientes activos.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE.url}/cami-de-cavalls` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/cami-de-cavalls` }],
  }),
  component: CamiDeCavalls,
});

const TEMPORADAS = [
  { rango: "1 de abril – 31 de mayo", nota: "Primavera, flores y clima suave" },
  { rango: "20 de septiembre – 30 de noviembre", nota: "Otoño, luz dorada y menos calor" },
];

const PASOS = [
  {
    icon: Footprints,
    title: "Tú caminas",
    text: "Haces cada etapa del Camí de Cavalls a tu ritmo, a pie.",
  },
  {
    icon: RouteIcon,
    title: "Nosotros movemos la camper",
    text: "Desplazamos la camper hasta el final de cada etapa.",
  },
  {
    icon: Moon,
    title: "Duermes cerca de donde terminas",
    text: "Al acabar el día, la camper te espera para cenar y dormir.",
  },
  {
    icon: ArrowRight,
    title: "Y al día siguiente, otra etapa",
    text: "Km ilimitados durante toda tu ruta, sin perder tiempo en traslados.",
  },
];

function CamiDeCavalls() {
  return (
    <>
      {/* Hero */}
      <Section variant="slate" className="!py-16 lg:!py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionEyebrow dark>Camí de Cavalls</SectionEyebrow>
            <h1 className="font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
              La isla a pie, la camper donde tú quieras
            </h1>
            <Lead dark className="mt-4">
              Haces las etapas caminando y nosotros movemos la camper hasta el final de cada etapa.
              Para los que vienen a caminar de verdad.
            </Lead>
            <span className="mt-4 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-white/75">
              Disponible del 20 de septiembre al 31 de mayo.
            </span>
            <div className="mt-8 flex flex-col items-start gap-2">
              <CtaButton className="px-8 py-3.5 text-base" />
              <CtaMicrocopy className="text-white/55" />
            </div>
          </div>
          <Reveal>
            <PhotoFrame
              aspect="wide"
              alt="El Camí de Cavalls en Menorca"
              label="El Camí de Cavalls, etapa a etapa"
              src="/fotos/cami-de-cavalls.webp"
              width={624}
              height={368}
              priority
            />
          </Reveal>
        </div>
      </Section>

      {/* Cómo funciona la ruta */}
      <Section
        variant="cream-soft"
        className="section--textura"
        style={
          {
            "--textura": "url('/fotos/04_fondo_sutil_cami_de_cavalls_pasarela_mesquida.webp')",
            "--textura-opacity": "0.09",
            "--textura-opacity-mobile": "0.05",
            "--textura-pos": "center 70%",
          } as React.CSSProperties
        }
      >
        <div className="mb-10 max-w-2xl">
          <SectionEyebrow>Cómo funciona</SectionEyebrow>
          <SectionTitle>Cada etapa, a tu ritmo y bien resuelta</SectionTitle>
          <Lead className="mt-4">
            Tú solo piensas en caminar y disfrutar. Nosotros nos ocupamos de que la camper te espere
            al final del día.
          </Lead>
        </div>
        <RevealGroup className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PASOS.map((p) => (
            <motion.div
              key={p.title}
              variants={itemVariants}
              className="rounded-2xl border border-slate/10 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-terracota/40 hover:shadow-lg"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-terracota-soft text-terracota">
                <p.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-slate">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
            </motion.div>
          ))}
        </RevealGroup>
      </Section>

      {/* Mapa */}
      <Section variant="cream">
        <h2 className="sr-only">Mapa de Menorca</h2>
        <a
          href="/fotos/mapa.webp"
          target="_blank"
          rel="noopener noreferrer"
          className="mb-3 inline-flex items-center gap-1.5 text-sm font-semibold text-terracota hover:text-terracota-hover lg:hidden"
        >
          Abrir el mapa en grande →
        </a>
        <img
          src="/fotos/mapa.webp"
          alt="Mapa de Menorca"
          width={1600}
          height={1000}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
      </Section>

      {/* Temporadas */}
      <Section variant="cream-soft">
        <div className="mb-10 max-w-2xl">
          <SectionEyebrow>Disponibilidad</SectionEyebrow>
          <SectionTitle>La mejor época para caminar</SectionTitle>
          <Lead className="mt-4">
            Del 1 de abril al 31 de mayo o del 20 de septiembre al 30 de noviembre.
          </Lead>
        </div>
        <RevealGroup className="grid gap-4 md:grid-cols-2">
          {TEMPORADAS.map((t) => (
            <motion.div
              key={t.rango}
              variants={itemVariants}
              className="flex items-start gap-4 rounded-2xl border border-slate/10 bg-card p-6"
            >
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-terracota" />
              <div>
                <p className="font-display text-lg font-semibold text-slate">{t.rango}</p>
                <p className="mt-1 text-sm text-muted-foreground">{t.nota}</p>
              </div>
            </motion.div>
          ))}
        </RevealGroup>
      </Section>

      {/* CTA */}
      <Section variant="slate" className="relative overflow-hidden">
        <img
          src="/fotos/camino.webp"
          alt="Camino en Menorca"
          width={1024}
          height={576}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-slate/80" />
        <div className="relative mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            ¿Te vienes a caminar la isla?
          </h2>
          <p className="mt-4 text-white/70">
            Cuéntanos cuántos días tienes y te proponemos una ruta a medida.
          </p>
          <div className="mt-8 flex flex-col items-center gap-2">
            <CtaButton className="px-8 py-3.5 text-base" />
            <CtaMicrocopy className="text-white/55" />
          </div>
        </div>
      </Section>
    </>
  );
}
