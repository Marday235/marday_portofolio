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
 * Maquette : la capture du projet présentée dans une fenêtre de navigateur,
 * avec l'adresse réelle du site dans la barre.
 */
export function BrowserMockup({
  image,
  title,
  slug,
  url,
  className,
}: {
  image?: string;
  title: string;
  slug: string;
  url?: string;
  className?: string;
}) {
  const host = url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : slug;
  return (
    <div className={cn("rounded-lg bg-surface px-[4%] pt-[4%]", className)}>
      <div className="overflow-hidden rounded-t-md border border-b-0 border-fg/15 bg-ink shadow-[0_-10px_40px_-20px_rgba(0,0,0,0.6)]">
        <div className="flex h-8 items-center gap-3 border-b border-fg/10 bg-surface-2 px-3 sm:h-9">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-fg/20" />
            <span className="size-2 rounded-full bg-fg/20" />
            <span className="size-2 rounded-full bg-fg/20" />
          </span>
          <span className="mx-auto flex h-5 max-w-[60%] items-center gap-1.5 truncate rounded bg-ink/70 px-3 text-[11px] text-muted sm:h-6 sm:text-xs">
            <svg viewBox="0 0 16 16" className="size-3 shrink-0" fill="currentColor" aria-hidden="true">
              <path d="M8 1a3.5 3.5 0 0 0-3.5 3.5V7H4a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1h-.5V4.5A3.5 3.5 0 0 0 8 1Zm2 6H6V4.5a2 2 0 1 1 4 0V7Z" />
            </svg>
            {host}
          </span>
          <span className="w-[42px]" aria-hidden="true" />
        </div>
        <ProjectCover image={image} title={title} slug={slug} className="aspect-[16/10]" />
      </div>
    </div>
  );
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
