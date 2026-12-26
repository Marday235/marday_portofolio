import { cn } from "@/lib/utils";

/** Projets dont le logo est dans public/logos/<slug>.webp. */
const WITH_LOGO = new Set(["reelix", "monexa", "carnet", "foot-douala", "tchalink", "portfolio", "aseest-d"]);

/** « Reelix — veille d'actualité » : le nom d'un côté, ce que c'est de l'autre. */
export function splitTitle(title: string): [name: string, what: string] {
  const [name, ...rest] = title.split(" — ");
  const what = rest.join(" — ");
  return [name, what && what[0].toUpperCase() + what.slice(1)];
}

/** Logo du projet, ou son initiale quand il n'en a pas. Décoratif : le nom est toujours écrit à côté. */
export default function ProjectLogo({ slug, title, className }: { slug: string; title: string; className?: string }) {
  const box = cn("size-16 shrink-0 rounded-[22%] outline-1 -outline-offset-1 outline-fg/15 sm:size-20", className);
  if (WITH_LOGO.has(slug)) {
    return <img src={`/logos/${slug}.webp`} alt="" width={240} height={240} loading="lazy" decoding="async" className={cn(box, "bg-surface object-cover")} />;
  }
  return (
    <span className={cn(box, "grid place-items-center bg-surface-2 font-display text-2xl font-medium")} aria-hidden="true">
      {title.trim()[0]}
    </span>
  );
}
