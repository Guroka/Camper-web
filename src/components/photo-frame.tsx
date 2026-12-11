import { ImagePlus } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Marco elegante para las fotos REALES de la camper y de Menorca.
 * No inventa imágenes: deja un marcador estilizado listo para
 * reemplazar por una <img src="..."> cuando se suban las fotos.
 */
type PhotoFrameProps = {
  aspect?: "video" | "square" | "portrait" | "wide" | "none";
  className?: string;
  alt: string;
  /** Cuando tengas la URL real de la foto, pásala aquí. */
  src?: string;
  label?: string;
  width?: number;
  height?: number;
  imgClassName?: string;
  /** Desactiva el zoom al pasar el ratón (útil si la foto no se puede recortar). */
  zoomOnHover?: boolean;
  /** Carga la foto sin lazy loading y con prioridad alta (héroes que se ven al abrir). */
  priority?: boolean;
};

const aspectMap = {
  video: "aspect-[16/10]",
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  wide: "aspect-[3/2]",
  none: "",
};

export function PhotoFrame({
  aspect = "video",
  className,
  alt,
  src,
  label,
  width,
  height,
  imgClassName,
  zoomOnHover = true,
  priority = false,
}: PhotoFrameProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-slate/10 bg-gradient-to-br from-sand to-cream-soft",
        aspectMap[aspect],
        className,
      )}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          className={cn(
            "h-full w-full object-cover",
            zoomOnHover && "transition-transform duration-700 group-hover:scale-[1.03]",
            imgClassName,
          )}
        />
      ) : (
        <div className="absolute inset-0 sand-grain flex flex-col items-center justify-center gap-2 bg-sand/40 text-slate/40">
          <ImagePlus className="h-7 w-7" />
          <span className="px-4 text-center text-xs font-medium text-slate/45">
            Foto real de {alt}
          </span>
        </div>
      )}
      {label && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate/70 to-transparent p-4">
          <span className="font-display text-sm font-medium text-white/90">{label}</span>
        </div>
      )}
    </div>
  );
}
