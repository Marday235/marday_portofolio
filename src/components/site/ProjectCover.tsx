import { cn } from "@/lib/utils";
import { Img } from "@/components/ui/img";

/** Couleur d'accent du visuel de remplacement : une des trois du drapeau. */
const PALETTES = ["#2f5bff", "#fecb00", "#d7263d"];

function hash(s: string) {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0;
  return Math.abs(h);
}

/**
 * Image du projet, ou visuel généré quand aucune capture n'est encore ajoutée.
 */
export default function ProjectCover({
  image,
  title,
  slug,
  className,
}: {
  image?: string;
  title: string;
  slug: string;
  className?: string;
}) {
  if (image) {
    return (
      <div className={cn("skeleton overflow-hidden", className)}>
        <Img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top group-hover:scale-[1.03]"
        />
      </div>
    );
  }
  const color = PALETTES[hash(slug) % PALETTES.length];
  const short = title.split(/[—–-]/)[0].trim();
  return (
    <div
      className={cn("relative flex items-end overflow-hidden bg-surface p-[6%]", className)}
      style={{ backgroundImage: `radial-gradient(90% 120% at 100% 0%, ${color}33, transparent 60%)` }}
    >
      <span className="absolute right-[6%] top-[8%] h-1 w-12 rounded-full" style={{ background: color }} aria-hidden="true" />
      <p className="font-display text-[clamp(1.6rem,5vw,3.25rem)] font-semibold leading-none tracking-[-0.03em] text-fg">{short}</p>
    </div>
  );
}
