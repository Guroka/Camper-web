import { motion } from "framer-motion";
import {
  CalendarCheck,
  Plane,
  MapPinned,
  Undo2,
  Plus,
  Minus,
  ShieldCheck,
  PawPrint,
  Bus,
  CalendarOff,
} from "lucide-react";
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CtaButton, CtaMicrocopy } from "@/components/cta-button";
import { PhotoFrame } from "@/components/photo-frame";
import { Section, SectionEyebrow, SectionTitle, Lead } from "@/components/section";
import { Reveal, RevealGroup, itemVariants } from "@/components/reveal";
import { SITE } from "@/components/site-data";

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    meta: [
      { title: "Cómo funciona y preguntas frecuentes · Camper Experience Menorca" },
      {
        name: "description",
        content:
          "El proceso en 4 pasos para alquilar la camper en Menorca y respuestas a las dudas más habituales: dónde dormir, cancelaciones, mascotas y aeropuerto.",
      },
      {
        property: "og:title",
        content: "Cómo funciona y preguntas frecuentes · Camper Experience Menorca",
      },
      {
        property: "og:description",
        content:
          "Te recogemos en el aeropuerto de Mahón y te entregamos la camper en Binibeca Vell. Todo el proceso, en 4 pasos.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE.url}/como-funciona` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/como-funciona` }],
  }),
  component: ComoFunciona,
});

const PASOS = [
  {
    icon: CalendarCheck,
    n: "1",
    title: "Solicitas tu reserva",
    text: "Nos escribes con tus fechas y te confirmamos la disponibilidad lo antes posible.",
  },
  {
    icon: Plane,
    n: "2",
    title: "Te recogemos en el aeropuerto",
    text: "Te recogemos en el aeropuerto de Mahón y te entregamos la camper en Binibeca Vell a las 12:00.",
  },
  {
    icon: MapPinned,
    n: "3",
    title: "Recorres Menorca a tu ritmo",
    text: "Con nuestra guía de lugares donde pasar la noche y nuestro asesoramiento durante todo el viaje.",
  },
  {
    icon: Undo2,
    n: "4",
    title: "Devolución y aeropuerto",
    text: "Devuelves la camper a las 10:00 y te llevamos de vuelta al aeropuerto.",
  },
];

const NOTA =
  "Si hay disponibilidad, adaptamos el horario a tu llegada y tu salida. El transporte del y al aeropuerto está incluido de 8:00 a 20:00.";

const DESCUBRIENDO = [
  {
    src: "/fotos/descubriendo-1.webp",
    alt: "Piedra y leyenda de Menorca",
    width: 1200,
    height: 900,
    title: "Una isla de piedra y leyenda",
    text: "Desde 2023, Menorca es Patrimonio Mundial de la UNESCO por su cultura talayótica: más de 1.500 yacimientos prehistóricos repartidos por la isla. Las taulas, grandes piedras en forma de T, solo existen aquí. No te pierdas la Naveta des Tudons, cerca de Ciutadella, ni el poblado de Torre d'en Galmés.",
  },
  {
    src: "/fotos/descubriendo-2.webp",
    alt: "Cala de Menorca",
    width: 1200,
    height: 900,
    title: "Calas del norte, calas del sur",
    text: "En el norte, la costa es más salvaje, con roca oscura, arena dorada o rojiza y calas como Cavalleria o Pregonda. En el sur, la arena es blanca, el agua turquesa y los pinares llegan hasta el mar, como en Macarella, Turqueta o Cala Mitjana. En verano, a algunas calas del sur se llega a pie: para Macarella, por ejemplo, puedes aparcar en Cala Galdana y seguir andando por el camino de la costa.",
  },
  {
    src: "/fotos/descubriendo-3.webp",
    alt: "Comida de Menorca",
    width: 1200,
    height: 900,
    title: "Menorca también se come",
    text: "El queso Mahón-Menorca con denominación de origen, la caldereta de langosta de Fornells, la sobrasada y un gin de Mahón que se destila desde la época británica. Y la salsa mahonesa, que lleva el nombre de la isla.",
  },
  {
    src: "/fotos/descubriendo-4.webp",
    alt: "Fiestas a caballo en Menorca",
    width: 1200,
    height: 1600,
    title: "Fiestas a caballo",
    text: "En verano, los pueblos celebran sus fiestas patronales con el jaleo, cuando los caballos se alzan entre la gente al ritmo de la música. Las más famosas son las de Sant Joan, en Ciutadella, en junio.",
  },
];

const FAQS = [
  {
    q: "¿Puedo dormir donde quiera?",
    a: "Te damos una guía con los lugares donde puedes pasar la noche, para que viajes sin preocuparte por dónde aparcar al anochecer.",
  },
  {
    q: "¿Y si tengo que cancelar?",
    // TODO: "Cancelación gratis hasta 30 días antes" no confirmado por Rubén, ni este punto ni más tramos. No publicar tramos nuevos.
    a: "Cancelación gratis hasta 30 días antes; 20% de 29 a 20 días; 50% de 19 a 10 días; 100% con menos de 10 días. Puedes ver el detalle completo en la página de tarifas y reserva.",
  },
  {
    q: "¿Puedo llevar a mi perro?",
    a: "Sí, si es pequeño o mediano y viaja en transportín en la parte trasera de la camper.",
  },
  {
    q: "¿Llego en avión, cómo voy hasta la camper?",
    a: "El transporte del y al aeropuerto de Mahón está incluido. Te recogemos al aterrizar y te llevamos de vuelta al final de tu viaje.",
  },
  {
    q: "¿Merece la pena fuera del verano?",
    a: "Sí: la camper está disponible todo el año, la temporada baja tiene mejores precios y es la época ideal para caminar el Camí de Cavalls.",
  },
];

function ComoFunciona() {
  return (
    <>
      {/* Hero */}
      <Section variant="slate" className="!py-16 lg:!py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="max-w-2xl">
            <SectionEyebrow dark>Cómo funciona</SectionEyebrow>
            <h1 className="font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
              De la terminal a la cala, sin escalas
            </h1>
            <Lead dark className="mt-4">
              Todo pensado para que no pierdas ni un minuto del primer día en traslados ni trámites.
              Te recogemos, te entregamos la camper y a vivir la isla.
            </Lead>
            <div className="mt-8 flex flex-col items-start gap-2">
              <CtaButton className="px-8 py-3.5 text-base" />
              <CtaMicrocopy className="text-white/55" />
            </div>
          </div>
          <Reveal className="hidden lg:block">
            <PhotoFrame
              aspect="wide"
              alt="Una persona en la camper"
              label="Te recogemos y te llevamos a la camper"
              src="/fotos/camper-chica.webp"
              width={720}
              height={540}
              priority
            />
          </Reveal>
        </div>
      </Section>

      {/* Pasos */}
      <Section variant="cream">
        <div className="mb-10 max-w-2xl">
          <SectionEyebrow>El proceso</SectionEyebrow>
          <SectionTitle>Cuatro pasos, y ya estás en la isla</SectionTitle>
        </div>
        <RevealGroup className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PASOS.map((p) => (
            <motion.div
              key={p.n}
              variants={itemVariants}
              className="relative rounded-2xl border border-slate/10 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-terracota/40 hover:shadow-lg"
            >
              <span className="absolute -top-3 right-5 flex h-7 w-7 items-center justify-center rounded-full bg-terracota text-xs font-bold text-primary-foreground">
                {p.n}
              </span>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-terracota-soft text-terracota">
                <p.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-slate">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
            </motion.div>
          ))}
        </RevealGroup>
        <Reveal className="mt-8 rounded-2xl border border-terracota/20 bg-terracota-soft p-5">
          <p className="flex items-start gap-2.5 text-sm text-slate">
            <Bus className="mt-0.5 h-5 w-5 shrink-0 text-terracota" />
            {NOTA}
          </p>
        </Reveal>
      </Section>

      {/* Descubriendo Menorca */}
      <Section variant="cream">
        <div className="mb-10 max-w-2xl">
          <SectionTitle>Descubriendo Menorca</SectionTitle>
          <Lead className="mt-3">Cultura, gastronomía y belleza</Lead>
        </div>
        <RevealGroup className="grid gap-4 md:grid-cols-2">
          {DESCUBRIENDO.map((d) => (
            <motion.article
              key={d.title}
              variants={itemVariants}
              className="overflow-hidden rounded-2xl border border-slate/10 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-terracota/40 hover:shadow-lg"
            >
              <img
                src={d.src}
                alt={d.alt}
                width={d.width}
                height={d.height}
                loading="lazy"
                decoding="async"
                className="aspect-[2/1] w-full object-cover"
              />
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-slate">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.text}</p>
              </div>
            </motion.article>
          ))}
        </RevealGroup>
      </Section>

      {/* FAQs */}
      <Section variant="cream-soft">
        <div className="mb-10 max-w-2xl">
          <SectionEyebrow>Preguntas frecuentes</SectionEyebrow>
          <SectionTitle>Lo que quizá te estás preguntando</SectionTitle>
        </div>
        <RevealGroup className="mx-auto max-w-3xl space-y-3" stagger={0.05}>
          {FAQS.map((f) => (
            <FaqItem key={f.q} q={f.q} a={f.a} />
          ))}
        </RevealGroup>
        <Reveal className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-2xl border border-slate/10 bg-card p-5">
            <ShieldCheck className="h-6 w-6 text-terracota" />
            <p className="text-sm text-slate">Seguro a todo riesgo con franquicia incluido.</p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-slate/10 bg-card p-5">
            <PawPrint className="h-6 w-6 text-terracota" />
            <p className="text-sm text-slate">Mascotas pequeñas y medianas bienvenidas.</p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-slate/10 bg-card p-5">
            <CalendarOff className="h-6 w-6 text-terracota" />
            <p className="text-sm text-slate">Cancelación gratis hasta 30 días antes.</p>
          </div>
        </Reveal>
      </Section>

      {/* CTA */}
      <Section variant="slate" className="relative overflow-hidden">
        <img
          src="/fotos/como-funciona.webp"
          alt="Una mesa con botellas"
          width={1536}
          height={640}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-slate/80" />
        <div className="relative mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            Cuéntanos cuántos días tienes y qué te apetece y te ayudamos a trazar tu ruta.
          </h2>
          <p className="mt-4 text-sm text-white/70">
            <a
              href={`mailto:${SITE.email}`}
              className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
            >
              {SITE.email}
            </a>
            {" · "}
            <a
              href={SITE.phoneHref}
              className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
            >
              {SITE.phoneDisplay}
            </a>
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

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      variants={itemVariants}
      className="overflow-hidden rounded-2xl border border-slate/10 bg-card"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        aria-expanded={open}
      >
        <span className="font-display text-lg font-semibold text-slate">{q}</span>
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-terracota-soft text-terracota">
          {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </span>
      </button>
      {open && (
        <div className="px-6 pb-5 -mt-1 text-sm leading-relaxed text-muted-foreground">{a}</div>
      )}
    </motion.div>
  );
}
