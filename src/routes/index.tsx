import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import {
  Plane,
  Route as RouteIcon,
  ShieldCheck,
  PawPrint,
  CalendarCheck,
  Sun,
  Check,
} from "lucide-react";
import { CtaButton, CtaMicrocopy } from "@/components/cta-button";
import { PhotoFrame } from "@/components/photo-frame";
import { Section, SectionEyebrow, SectionTitle, Lead } from "@/components/section";
import { Reveal, RevealGroup, itemVariants } from "@/components/reveal";
import { SITE } from "@/components/site-data";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Alquiler camper Menorca · Camper Experience Menorca",
      },
      {
        name: "description",
        content:
          "Alquiler camper en Menorca: recorre la isla a tu ritmo, sin hotel y sin horarios. Te recogemos en el aeropuerto, kilómetros ilimitados y asesoramiento local.",
      },
      {
        property: "og:title",
        content: "Menorca a tu ritmo con la camper de Camper Experience",
      },
      {
        property: "og:description",
        content:
          "Sin hotel, sin horarios y sin prisa. Te recogemos en el aeropuerto y te entregamos la camper lista para vivir la isla.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE.url}/` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/` }],
  }),
  component: Index,
});

const VENTAJAS = [
  { icon: Plane, text: "Transporte del y al aeropuerto incluido" },
  { icon: RouteIcon, text: "Kilómetros ilimitados" },
  { icon: ShieldCheck, text: "Seguro a todo riesgo con franquicia" },
  { icon: PawPrint, text: "Se admiten mascotas" },
  // TODO: "Cancelación gratis hasta 30 días antes" no confirmado por Rubén, ni este punto ni más tramos.
  { icon: CalendarCheck, text: "Cancelación gratis hasta 30 días antes" },
  { icon: Sun, text: "Disponible todo el año" },
];

const DOLORES = [
  "Quiero conocer Menorca de verdad, no ver solo la piscina del hotel.",
  "Me apetece viajar en camper, pero no sé dónde puedo dormir sin problemas.",
  "Llego en avión y no quiero perder el primer día con traslados y coches de alquiler.",
];

const SERVICIOS = [
  {
    title: "Escapada en camper",
    desc: "La isla entera a tu ritmo, con todo preparado desde que aterrizas. Tú eliges la cala, la camper te lleva.",
    points: [
      "Recogida en el aeropuerto",
      "Guía de lugares donde pasar la noche",
      "Asesoramiento durante todo el viaje",
    ],
  },
  {
    title: "Camí de Cavalls a pie y en camper",
    desc: "Haces las etapas caminando y nosotros movemos la camper hasta el final de cada etapa. La mejor época para los clientes activos.",
    points: [
      "Del 1 de abril al 31 de mayo",
      "Del 20 de septiembre al 30 de octubre",
      "Km ilimitados durante toda la ruta",
    ],
    highlight: true,
  },
  {
    title: "Asesoramiento local",
    desc: "Te ayudamos a planear la ruta según tus días y lo que te apetece, y te damos una guía de lugares donde pasar la noche.",
    points: [
      "Ruta a medida según tus días",
      "Kayak, vela, paddle surf y barco con empresas locales",
      "Estamos disponibles durante todo tu viaje",
    ],
  },
];

// El vídeo del hero es decorativo: no se carga si el usuario pide menos movimiento
// o tiene el ahorro de datos activado. En ese caso se queda la foto de siempre.
function useHeroVideoAllowed() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    setAllowed(!reduceMotion && !connection?.saveData);
  }, []);

  return allowed;
}

function Index() {
  const videoAllowed = useHeroVideoAllowed();
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const showVideo = videoAllowed && !videoFailed;

  return (
    <>
      {/* Hero */}
      <div className="relative overflow-hidden bg-slate">
        {showVideo ? (
          <video
            autoPlay
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
            className={
              "absolute inset-0 hidden h-full w-full object-cover object-[center_45%] transition-opacity duration-700 ease-out sm:block " +
              (videoReady ? "opacity-100" : "opacity-0")
            }
          >
            <source src="/video/portada.mp4" type="video/mp4" />
          </video>
        ) : (
          <img
            src="/fotos/vista-mar-interior-camper.webp"
            alt="Vista del mar desde el interior de la camper"
            width={1600}
            height={1200}
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 hidden h-full w-full object-cover object-[center_45%] sm:block"
          />
        )}
        <div className="absolute inset-0 bg-slate sm:bg-transparent sm:bg-[linear-gradient(90deg,rgba(31,42,46,0.92)_0%,rgba(31,42,46,0.90)_38%,rgba(31,42,46,0.50)_100%)]" />
        <div className="absolute inset-0 sand-grain opacity-15" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-white/75"
              >
                <span className="text-terracota-hover">★</span>
                {SITE.googleRating} en Google · {SITE.googleReviewCount} reseñas
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05 }}
                className="mt-5 font-display text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-6xl"
              >
                Menorca a tu ritmo: tú eliges la cala, la camper te lleva
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="mt-5 max-w-xl text-lg leading-relaxed text-white/70"
              >
                Sin hotel, sin horarios y sin prisa. Te recogemos en el aeropuerto y te entregamos
                la camper lista para vivir la isla.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="mt-8 flex flex-col items-start gap-2"
              >
                <CtaButton className="px-8 py-3.5 text-base" />
                <CtaMicrocopy className="text-white/55" />
              </motion.div>
              <motion.ul
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-8 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2"
              >
                {VENTAJAS.map((v) => (
                  <li key={v.text} className="flex items-center gap-2.5 text-sm text-white/80">
                    <v.icon className="h-4 w-4 shrink-0 text-terracota-hover" />
                    {v.text}
                  </li>
                ))}
              </motion.ul>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex items-center justify-center"
            >
              <PhotoFrame
                aspect="wide"
                alt="Camper Fiat Ducato de Camper Experience Menorca aparcada junto a una cala de Menorca"
                label="Fiat Ducato restaurada · lista para vivir la isla"
                src="/fotos/inicio-camper-cala.webp"
                width={1200}
                height={800}
                className="mx-auto w-full max-w-[560px] lg:max-w-none"
                imgClassName="object-[25%_75%]"
                zoomOnHover={false}
                priority
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Dolores */}
      <Section
        variant="cream-soft"
        className="section--textura sand-grain"
        style={
          {
            "--textura": "url('/fotos/03_fondo_sutil_inicio_agua_turquesa_menorca.webp')",
            "--textura-opacity": "0.08",
            "--textura-opacity-mobile": "0.05",
            "--textura-pos": "center 55%",
          } as React.CSSProperties
        }
      >
        <div className="mx-auto max-w-3xl text-center">
          <SectionEyebrow>¿Te suena?</SectionEyebrow>
          <SectionTitle className="sm:text-center">
            Quizá vengas con alguna de estas dudas
          </SectionTitle>
        </div>
        <RevealGroup className="mt-10 grid gap-4 md:grid-cols-3">
          {DOLORES.map((dolo, i) => (
            <motion.blockquote
              key={i}
              variants={itemVariants}
              className="rounded-2xl border border-slate/10 bg-card p-6 text-left shadow-sm backdrop-blur-sm"
            >
              <span className="font-display text-4xl leading-none text-terracota/40">“</span>
              <p className="mt-1 font-display text-xl leading-snug text-slate">{dolo}</p>
            </motion.blockquote>
          ))}
        </RevealGroup>
        <Reveal className="mt-10 text-center">
          <p className="font-display text-2xl text-slate">
            Con la camper, todo resuelto desde que aterrizas.
          </p>
          <div className="mt-6 flex flex-col items-center gap-2">
            <CtaButton className="px-8 py-3.5 text-base" />
            <CtaMicrocopy />
          </div>
        </Reveal>
      </Section>

      {/* Servicios */}
      <Section variant="cream">
        <div className="mx-auto max-w-3xl text-center">
          <SectionEyebrow>Lo que puedes vivir</SectionEyebrow>
          <SectionTitle className="sm:text-center">
            Tres maneras de recorrer Menorca contigo al frente
          </SectionTitle>
          <Lead className="mt-4 sm:mx-auto sm:text-center">
            Una sola camper con 2 plazas: ideal para una pareja, y admite mascotas pequeñas y
            medianas. Con nuestra asesoría local detrás de cada día.
          </Lead>
        </div>
        <RevealGroup className="mt-12 grid gap-6 md:grid-cols-3">
          {SERVICIOS.map((s) => (
            <motion.article
              key={s.title}
              variants={itemVariants}
              className={
                "group flex flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:border-terracota/40 hover:shadow-xl " +
                (s.highlight
                  ? "border-terracota/30 bg-terracota-soft ring-1 ring-terracota/20"
                  : "border-slate/10 bg-card")
              }
            >
              <h3 className="font-display text-2xl font-semibold text-slate">{s.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              <ul className="mt-5 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-slate/80">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-terracota" />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </RevealGroup>
        <Reveal className="mt-10 text-center">
          <Link
            to="/cami-de-cavalls"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracota hover:text-terracota-hover"
          >
            Descubre la experiencia del Camí de Cavalls →
          </Link>
        </Reveal>
      </Section>

      {/* CTA final */}
      <Section variant="slate" className="relative overflow-hidden">
        <img
          src="/fotos/vista-mar-mirador-camino.webp"
          alt="Vista del mar desde el mirador de un camino"
          width={1024}
          height={768}
          decoding="async"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-slate/80" />
        <div className="relative mx-auto max-w-2xl text-center">
          <SectionEyebrow dark>Tu viaje empieza aquí</SectionEyebrow>
          <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
            ¿Listo para vivir Menorca sin prisa?
          </h2>
          <p className="mt-4 text-white/70">
            Te respondemos lo antes posible con la disponibilidad real de la camper para tus fechas.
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
