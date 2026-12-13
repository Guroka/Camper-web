import { motion } from "framer-motion";
import {
  Bed,
  Flame,
  Refrigerator,
  Droplets,
  ShowerHead,
  Bluetooth,
  PawPrint,
  Users,
  Check,
} from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CtaButton, CtaMicrocopy } from "@/components/cta-button";
import { PhotoFrame } from "@/components/photo-frame";
import { Section, SectionEyebrow, SectionTitle, Lead } from "@/components/section";
import { Reveal, RevealGroup, itemVariants } from "@/components/reveal";
import { SITE } from "@/components/site-data";

export const Route = createFileRoute("/la-camper")({
  head: () => ({
    meta: [
      { title: "La camper · Camper Experience Menorca" },
      {
        name: "description",
        content:
          "Fiat Ducato restaurada con interior de madera, cama de matrimonio, cocina, nevera y todo equipado. La camper de Camper Experience Menorca, lista para vivir la isla.",
      },
      {
        property: "og:title",
        content: "La camper de Camper Experience Menorca",
      },
      {
        property: "og:description",
        content:
          "Fiat Ducato de 2011 restaurada en 2022, interior de madera, 2 plazas y todo equipado para recorrer Menorca.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE.url}/la-camper` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/la-camper` }],
  }),
  component: LaCamper,
});

const EQUIPAMIENTO = [
  { icon: Bed, label: "Cama de matrimonio", value: "180 × 135 cm (mesa + bancos convertibles)" },
  { icon: Flame, label: "Cocina a gas", value: "Un fuego, cafetera moka y menaje completo" },
  { icon: Refrigerator, label: "Nevera", value: "Para comer fresco cada día" },
  { icon: Droplets, label: "100 litros de agua", value: "Autonomía para varios días" },
  { icon: ShowerHead, label: "Ducha exterior", value: "Quitarte la sal cuando apetezca" },
  { icon: Bluetooth, label: "Música por bluetooth", value: "Tu playlist en cada cala" },
];

function LaCamper() {
  return (
    <>
      {/* Hero */}
      <Section variant="slate" className="!py-16 lg:!py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionEyebrow dark>La camper</SectionEyebrow>
            <h1 className="font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Fiat Ducato restaurada con alma de madera
            </h1>
            <Lead dark className="mt-4">
              Restaurada en 2022, con interior de madera y todo equipado para que tú solo tengas que
              aparcar y mirar el mar.
            </Lead>
            <div className="mt-8 flex flex-col items-start gap-2">
              <CtaButton className="px-8 py-3.5 text-base" />
              <CtaMicrocopy className="text-white/55" />
            </div>
          </div>
          <Reveal>
            <PhotoFrame
              aspect="wide"
              alt="Fiat Ducato restaurada con alma de madera"
              label="Interior de madera, restaurada en 2022"
              src="/fotos/la-camper-1.webp"
              width={1920}
              height={1440}
              priority
            />
          </Reveal>
        </div>
      </Section>

      {/* Galería */}
      <Section variant="cream">
        <div className="mb-10 max-w-2xl">
          <SectionEyebrow>Galería</SectionEyebrow>
          <SectionTitle>Su interior, de cerca</SectionTitle>
          <Lead className="mt-4">
            2 plazas: ideal para una pareja, y todo lo que necesitas para vivir la isla varios días.
          </Lead>
        </div>
        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              alt: "Cama de matrimonio de la camper",
              label: "Cama de matrimonio y ducha exterior",
              src: "/fotos/camper-cama.webp",
              width: 1350,
              height: 1800,
            },
            {
              alt: "Cocina de gas de la camper",
              label: "Cocina de gas",
              src: "/fotos/camper-cocina.webp",
              width: 1800,
              height: 1350,
            },
            {
              alt: "Mesa trasera convertible en cama",
              label: "Mesa trasera convertible",
              src: "/fotos/camper-mesa.webp",
              width: 1800,
              height: 1350,
            },
            {
              alt: "Nevera de la camper",
              label: "Nevera",
              src: "/fotos/camper-nevera.webp",
              width: 768,
              height: 1024,
            },
            {
              alt: "Mesa exterior de la camper",
              label: "Mesa exterior",
              src: "/fotos/mesa-exterior.webp",
              width: 720,
              height: 540,
            },
            {
              alt: "Detalle del interior de madera",
              label: "Interior de madera",
              src: "/fotos/camper-detalle-madera.webp",
              width: 1350,
              height: 1800,
            },
          ].map((p) => (
            <motion.div key={p.alt} variants={itemVariants}>
              <PhotoFrame
                aspect="square"
                alt={p.alt}
                label={p.label}
                src={p.src}
                width={p.width}
                height={p.height}
              />
            </motion.div>
          ))}
        </RevealGroup>
      </Section>

      {/* Equipamiento */}
      <Section
        variant="cream-soft"
        className="section--textura"
        style={
          {
            "--textura": "url('/fotos/05_fondo_sutil_equipamiento_textura_arena.webp')",
            "--textura-opacity": "0.06",
            "--textura-opacity-mobile": "0.05",
            "--textura-pos": "center",
          } as React.CSSProperties
        }
      >
        <div className="mb-10 max-w-2xl">
          <SectionEyebrow>Equipamiento</SectionEyebrow>
          <SectionTitle>Todo lo que lleva, sin sorpresas</SectionTitle>
        </div>
        <RevealGroup className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {EQUIPAMIENTO.map((e) => (
            <motion.div
              key={e.label}
              variants={itemVariants}
              className="rounded-2xl border border-slate/10 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-terracota/40 hover:shadow-lg"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-terracota-soft text-terracota">
                  <e.icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-semibold text-slate">{e.label}</h3>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{e.value}</p>
            </motion.div>
          ))}
        </RevealGroup>
      </Section>

      {/* Detalles prácticos */}
      <Section variant="cream">
        <div className="grid gap-8 md:grid-cols-3">
          <Reveal className="rounded-2xl border border-slate/10 bg-card p-6">
            <div className="flex items-center gap-3">
              <Users className="h-5 w-5 text-terracota" />
              <h3 className="font-display text-xl font-semibold text-slate">2 plazas</h3>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">Ideal para una pareja.</p>
          </Reveal>
          <Reveal className="rounded-2xl border border-slate/10 bg-card p-6" delay={0.08}>
            <div className="flex items-center gap-3">
              <PawPrint className="h-5 w-5 text-terracota" />
              <h3 className="font-display text-xl font-semibold text-slate">Mascotas</h3>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Mascotas pequeñas y medianas son bienvenidas.
            </p>
          </Reveal>
          <Reveal className="rounded-2xl border border-slate/10 bg-card p-6" delay={0.16}>
            <h3 className="font-display text-xl font-semibold text-slate">Ropa y menaje</h3>
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              {["Ropa de cama", "Toallas", "Cafetera moka", "Menaje completo"].map((x) => (
                <li key={x} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-terracota" />
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* CTA */}
      <Section variant="slate">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            ¿Te imaginas ya dentro?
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
