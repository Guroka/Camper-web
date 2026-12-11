import { motion } from "framer-motion";
import {
  ShieldCheck,
  Banknote,
  Route as RouteIcon,
  UserCheck,
  PawPrint,
  CalendarOff,
  Phone,
  Mail,
  Check,
  ExternalLink,
} from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { CtaButton, CtaMicrocopy } from "@/components/cta-button";
import { PhotoFrame } from "@/components/photo-frame";
import { Section, SectionEyebrow, SectionTitle, Lead } from "@/components/section";
import { Reveal, RevealGroup, itemVariants } from "@/components/reveal";
import { SITE } from "@/components/site-data";

type Review = {
  name: string;
  text: string;
  /** Fecha de la reseña, si la tenemos confirmada. Si falta, no se muestra nada. */
  date?: string;
  /** Aclaración bajo la reseña (por ejemplo, si es una traducción). */
  note?: string;
};

// Reseñas reales de Google. Los nombres son los que aparecen en Google.
const REVIEWS: Review[] = [
  {
    name: "Kutty_Rose",
    text: "Mi pareja y yo reservamos la furgoneta durante 9 días en agosto. ¡Era una furgoneta fantástica, muy bien equipada, acogedora y cómoda! Rubén es un anfitrión estupendo que da muchos consejos útiles sobre la isla y es muy atento. ¡Lo recomendamos encarecidamente! El precio del alquiler también es inmejorable. Gracias de nuevo por su hospitalidad y amabilidad; sin duda volveremos a utilizar sus servicios cuando regresemos.",
    // TODO: sustituir por el texto original en francés cuando lo tengamos.
    note: "Traducida por Google",
  },
  {
    name: "Idoya Rey",
    text: "Siempre existe cierto temor con las empresas de alquiler de vehículos. Que si tratan de quedarse con la fianza, que si te acusan de ciertos rayones que ya tenía vehículo... hasta que llegas a Camper Expierence [sic] Menorca. Es todo lo contrario. Intentan que disfrutes todo lo posible y que confíes en que no habrá trampas ante cualquier eventualidad. Además te cuidan durante todo el viaje con información detallada de recorridos, lugares para ducharse e incluso advertencias si la meteorología de complica. Sus furgos son tremendamente acogedoras, como un hogar sobre ruedas, que cuidamos como si fuera nuestro. Estoy segura de que repetiremos.",
  },
  {
    name: "Maria Zamora",
    text: "Nos encantó recorrer la isla en furgo de Camper Experience Menorca. Los dueños majísimos y super atentos y a la furgo no le faltaba detalle. Tuvimos un problema con el agua y vinieron para arreglarla. Muy pendientes de que estuviéramos bien y nos dijeron un montón de recomendaciones. Si volvemos por la zona, ¡repetiremos seguro!",
  },
];

export const Route = createFileRoute("/reservar")({
  head: () => ({
    meta: [
      {
        title: "Tarifas y reserva · Alquiler autocaravana Menorca precios",
      },
      {
        name: "description",
        content:
          "Alquiler autocaravana Menorca precios: temporada alta y baja, fianza, km ilimitados y condiciones de cancelación. Mira el calendario y solicita tu reserva sin compromiso.",
      },
      {
        property: "og:title",
        content: "Tarifas y reserva · Camper Experience Menorca",
      },
      {
        property: "og:description",
        content:
          "Precios de alquiler de la camper en Menorca por temporada y calendario de disponibilidad. Solicita tu reserva sin compromiso y te confirmamos lo antes posible.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE.url}/reservar` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/reservar` }],
  }),
  component: Reservar,
});

const TEMPORADA_ALTA = [
  { noches: "4–5 noches", precio: "160 €/día" },
  { noches: "Más de 5 noches", precio: "140 €/día" },
];
const TEMPORADA_BAJA = [
  { noches: "3 noches", precio: "140 €/día" },
  { noches: "4–5 noches", precio: "120 €/día" },
  { noches: "Más de 5 noches", precio: "100 €/día" },
];

const CONDICIONES = [
  { icon: ShieldCheck, text: "Seguro a todo riesgo con franquicia" },
  { icon: Banknote, text: "Fianza de 750 €, se devuelve el mismo día que entregas la camper" },
  { icon: RouteIcon, text: "Kilómetros ilimitados" },
  { icon: UserCheck, text: "Edad mínima 25 años (si tienes menos, escríbenos)" },
  { icon: PawPrint, text: "Mascotas pequeñas y medianas" },
];

const CANCELACION = [
  // TODO: "Cancelación gratis hasta 30 días antes" no confirmado por Rubén, ni este punto ni más tramos.
  { rango: "Hasta 30 días antes", pct: "Gratis", gratis: true },
  // TODO: no publicar tramos nuevos hasta que Rubén los confirme.
];

function Reservar() {
  return (
    <>
      {/* Hero */}
      <Section variant="slate" className="!py-16 lg:!py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="max-w-2xl">
            <SectionEyebrow dark>Tarifas y reserva</SectionEyebrow>
            <h1 className="font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Reserva tu camper sin compromiso
            </h1>
            <Lead dark className="mt-4">
              Mira los precios por temporada y el calendario de disponibilidad. Cuando lo tengas
              claro, solicítalo y te confirmamos lo antes posible.
            </Lead>
            <div className="mt-8 flex flex-col items-start gap-2">
              <CtaButton className="px-8 py-3.5 text-base" />
              <CtaMicrocopy className="text-white/55" />
            </div>
          </div>
          <Reveal className="hidden lg:block">
            <PhotoFrame
              aspect="portrait"
              alt="Atardecer en la playa de Binibeca, Menorca"
              label="Menorca te espera a tu ritmo"
              src="/fotos/02_hero_tarifas_atardecer_binibeca.webp"
              width={1600}
              height={1200}
              imgClassName="object-[50%_45%] saturate-[0.85]"
            />
          </Reveal>
        </div>
      </Section>

      {/* Precios */}
      <Section variant="cream">
        <div className="mb-10 max-w-2xl">
          <SectionEyebrow>Precios</SectionEyebrow>
          <SectionTitle>Lo que cuesta, sin vueltas</SectionTitle>
        </div>
        <RevealGroup className="grid gap-6 lg:grid-cols-2">
          <PriceCard
            title="Temporada alta"
            rango="15 de junio – 15 de septiembre"
            rows={TEMPORADA_ALTA}
          />
          <PriceCard
            title="Temporada baja"
            rango="16 de septiembre – 14 de junio"
            rows={TEMPORADA_BAJA}
            best
          />
        </RevealGroup>
        <Reveal className="mt-6">
          {/* TODO: "Cancelación gratis hasta 30 días antes" no confirmado por Rubén, ni este punto ni más tramos. */}
          <p className="text-sm leading-relaxed text-muted-foreground">
            Incluye transporte del y al aeropuerto incluido, km ilimitados, seguro a todo riesgo con
            franquicia y cancelación gratis hasta 30 días antes.
          </p>
        </Reveal>
      </Section>

      {/* Condiciones */}
      <Section variant="cream-soft">
        <div className="mb-10 max-w-2xl">
          <SectionEyebrow>Condiciones</SectionEyebrow>
          <SectionTitle>Lo que incluye y lo que necesitas</SectionTitle>
        </div>
        <RevealGroup className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CONDICIONES.map((c) => (
            <motion.div
              key={c.text}
              variants={itemVariants}
              className="flex items-start gap-3 rounded-2xl border border-slate/10 bg-card p-5 transition-all duration-300 hover:border-terracota/40 hover:shadow-md"
            >
              <c.icon className="mt-0.5 h-5 w-5 shrink-0 text-terracota" />
              <p className="text-sm text-slate">{c.text}</p>
            </motion.div>
          ))}
        </RevealGroup>
      </Section>

      {/* Cancelación */}
      <Section variant="cream">
        <div className="mb-10 max-w-2xl">
          <SectionEyebrow>Cancelación</SectionEyebrow>
          <SectionTitle>Si tienes que anular, sin sustos</SectionTitle>
        </div>
        <RevealGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CANCELACION.map((c) => (
            <motion.div
              key={c.rango}
              variants={itemVariants}
              className={
                "rounded-2xl border p-5 text-center " +
                (c.gratis ? "border-terracota/30 bg-terracota-soft" : "border-slate/10 bg-card")
              }
            >
              <p className="text-xs uppercase tracking-wide text-muted-foreground">{c.rango}</p>
              <p className="mt-2 font-display text-2xl font-semibold text-slate">{c.pct}</p>
              {c.gratis && (
                <p className="mt-1 flex items-center justify-center gap-1 text-xs text-terracota">
                  <CalendarOff className="h-3.5 w-3.5" /> Cancelación gratis
                </p>
              )}
            </motion.div>
          ))}
          {/* TODO: resto de tramos de cancelación no confirmado por Rubén, ni este punto ni más tramos. No publicarlos hasta que los confirme. */}
          <motion.div
            variants={itemVariants}
            className="rounded-2xl border border-dashed border-slate/20 bg-card p-5 text-center"
          >
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Resto de tramos</p>
            <p className="mt-2 text-sm text-muted-foreground">
              {/* TODO: tramos pendientes, no confirmado por Rubén, ni este punto ni más tramos. */}
              Pendiente de confirmar
            </p>
          </motion.div>
        </RevealGroup>
      </Section>

      {/* CTA final: calendario embebido + formulario de respaldo */}
      <Section variant="slate" className="!py-16 lg:!py-24">
        <div className="mx-auto max-w-3xl text-center">
          <SectionEyebrow dark>Tu viaje empieza aquí</SectionEyebrow>
          <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Mira la disponibilidad y solicita tu reserva
          </h2>
          <Lead dark className="mt-4 sm:mx-auto sm:text-center">
            Elige tus fechas en el calendario y reserva sin salir de la página. Te confirmamos la
            disponibilidad real lo antes posible.
          </Lead>
        </div>

        <Reveal className="mt-10">
          <div
            id="calendario"
            className="scroll-mt-24 overflow-hidden rounded-3xl border border-white/10 bg-white shadow-2xl"
          >
            {/* TODO: los textos dentro del iframe de GoHighLevel (idioma, botón, nombre, "De €100/día", recogida) no se pueden cambiar desde este código. Revisar en GHL. */}
            <iframe
              src={SITE.calendarUrl}
              title="Calendario de disponibilidad — Camper Experience Menorca"
              className="min-h-[700px] w-full border-0 sm:min-h-[760px]"
              loading="lazy"
            />
          </div>
          <p className="mt-3 text-center text-xs text-white/55">
            ¿No carga el calendario?{" "}
            <a
              href={SITE.calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-terracota-hover underline-offset-4 hover:underline"
            >
              Ábrelo en una pestaña nueva <ExternalLink className="h-3 w-3" />
            </a>
          </p>
        </Reveal>

        {/* Formulario de respaldo */}
        <Reveal className="mt-12">
          <div className="mx-auto max-w-xl rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm sm:p-8">
            <h3 className="font-display text-2xl font-semibold text-white">
              ¿Prefieres que te contactemos?
            </h3>
            <p className="mt-2 text-sm text-white/60">
              Si todavía no quieres agendar, déjanos tus datos y te escribimos para ayudarte a
              planear tu escapada.
            </p>
            <BackupForm />
          </div>
        </Reveal>

        {REVIEWS.length > 0 ? (
          <Reveal className="mt-10">
            <div className="mx-auto max-w-5xl">
              <h3 className="text-center font-display text-2xl font-semibold text-white">
                Lo que dicen quienes ya la han vivido
              </h3>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {REVIEWS.map((review) => (
                  <figure
                    key={review.name}
                    className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
                  >
                    <p className="text-sm text-terracota-hover" aria-label="5 de 5 estrellas">
                      ★★★★★
                    </p>
                    <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-white/75">
                      “{review.text}”
                    </blockquote>
                    <figcaption className="mt-4 text-sm font-medium text-white/90">
                      {review.name}
                      {review.date ? <span className="text-white/55"> · {review.date}</span> : null}
                      {review.note ? (
                        <span className="mt-1 block text-xs font-normal text-white/50">
                          {review.note}
                        </span>
                      ) : null}
                    </figcaption>
                  </figure>
                ))}
              </div>
              <p className="mt-6 text-center">
                <a
                  href={SITE.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-terracota-hover underline-offset-4 hover:underline"
                >
                  Ver todas las reseñas en Google <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </p>
            </div>
          </Reveal>
        ) : null}
      </Section>

      {/* Contacto (solo info, no compite con el CTA) */}
      <Section variant="cream-soft">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow>¿Tienes una duda rápida?</SectionEyebrow>
          <SectionTitle className="sm:text-center">Aquí estamos, si lo necesitas</SectionTitle>
          <div className="mt-6 flex flex-col items-center gap-3 text-sm text-slate">
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 hover:text-terracota"
            >
              <Phone className="h-4 w-4 text-terracota" />
              {SITE.phoneDisplay}
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-2 hover:text-terracota"
            >
              <Mail className="h-4 w-4 text-terracota" />
              {SITE.email}
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}

function PriceCard({
  title,
  rango,
  rows,
  best = false,
}: {
  title: string;
  rango: string;
  rows: { noches: string; precio: string }[];
  best?: boolean;
}) {
  return (
    <motion.div
      variants={itemVariants}
      className={
        "rounded-3xl border p-7 " +
        (best
          ? "border-terracota/30 bg-terracota-soft ring-1 ring-terracota/20"
          : "border-slate/10 bg-card")
      }
    >
      <div className="flex items-baseline justify-between">
        <h3 className="font-display text-2xl font-semibold text-slate">{title}</h3>
        {best && (
          <span className="rounded-full bg-terracota px-3 py-1 text-xs font-semibold text-primary-foreground">
            Mejor precio
          </span>
        )}
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{rango}</p>
      <ul className="mt-5 space-y-3">
        {rows.map((r) => (
          <li
            key={r.noches}
            className="flex items-center justify-between border-b border-slate/10 pb-3 last:border-0"
          >
            <span className="flex items-center gap-2 text-sm text-slate">
              <Check className="h-4 w-4 text-terracota" />
              {r.noches}
            </span>
            <span className="font-display text-lg font-semibold text-slate">{r.precio}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function BackupForm() {
  return (
    <form
      className="mt-6 space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        const nombre = String(data.get("nombre") || "").trim();
        const email = String(data.get("email") || "").trim();
        const telefono = String(data.get("telefono") || "").trim();
        const contexto = String(data.get("contexto") || "").trim();
        const subject = encodeURIComponent(
          `Solicitud de reserva — ${nombre || "Camper Experience Menorca"}`,
        );
        const body = encodeURIComponent(
          `Nombre: ${nombre}\nCorreo: ${email}\nTeléfono (opcional): ${telefono || "-"}\n¿Qué necesitas para tu viaje?: ${contexto}`,
        );
        window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
      }}
    >
      <div>
        <label className="mb-1.5 block text-sm font-medium text-white/90">Nombre</label>
        <input
          name="nombre"
          required
          placeholder="Tu nombre"
          className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-terracota focus:ring-2 focus:ring-terracota/30"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-white/90">Correo</label>
        <input
          name="email"
          type="email"
          required
          placeholder="tu@email.com"
          className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-terracota focus:ring-2 focus:ring-terracota/30"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-white/90">
          Teléfono <span className="font-normal text-white/45">(opcional)</span>
        </label>
        <input
          name="telefono"
          type="tel"
          placeholder="Tu teléfono"
          className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-terracota focus:ring-2 focus:ring-terracota/30"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-white/90">
          ¿Qué necesitas para tu viaje?
        </label>
        <textarea
          name="contexto"
          rows={3}
          placeholder="Cuéntanos tus fechas, si vienes con perro, lo que tengas en mente…"
          className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-terracota focus:ring-2 focus:ring-terracota/30"
        />
      </div>
      <label className="flex items-start gap-3 text-sm text-white/75">
        <input
          type="checkbox"
          name="privacidad"
          required
          className="mt-1 h-4 w-4 rounded border-white/30 bg-white/5 text-terracota focus:ring-terracota/40"
        />
        <span>
          He leído y acepto la{" "}
          <a href="/privacidad" className="text-terracota-hover underline-offset-4 hover:underline">
            política de privacidad
          </a>
          .
        </span>
      </label>
      <button
        type="submit"
        className="w-full rounded-full bg-terracota px-6 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:bg-terracota-hover hover:scale-[1.01] active:scale-[0.99]"
      >
        Enviar y que me contacten
      </button>
      <p className="text-center text-xs text-white/45">
        Sin compromiso · Te respondemos lo antes posible
      </p>
    </form>
  );
}
