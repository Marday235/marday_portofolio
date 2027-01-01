import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProjectLogo, { splitTitle } from "./ProjectLogo";
import { useLang } from "@/lib/i18n";
import type { PublicProject } from "@/lib/types";
import { cn } from "@/lib/utils";

const EVERY = 6000;
/** Après un clic, on laisse le temps de lire avant de reprendre le défilé. */
const AFTER_PICK = 12000;

/**
 * Les projets : une rangée de logos sur fond sable. Chacun s'avance à son tour
 * avec son explication ; un appui sur un logo l'affiche, puis le défilé reprend.
 */
export default function ProjectShowcase({ projects }: { projects: PublicProject[] }) {
  const { t, L } = useLang();
  const root = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState({ index: 0, picked: false });
  const [auto] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [held, setHeld] = useState(false); // navigation au clavier dans la zone
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!root.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const count = projects.length;
  useEffect(() => {
    if (!auto || held || !visible || count < 2) return;
    const id = setTimeout(
      () => setShown((s) => ({ index: (s.index + 1) % count, picked: false })),
      shown.picked ? AFTER_PICK : EVERY,
    );
    return () => clearTimeout(id);
  }, [auto, held, visible, count, shown]);

  const current = shown.index % count;

  return (
    <div
      ref={root}
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
    >
      <ul className="mx-auto flex max-w-[22rem] flex-wrap justify-center gap-4 sm:max-w-none sm:gap-5 lg:gap-7">
        {projects.map((p, i) => {
          const [name] = splitTitle(L(p.title));
          const on = i === current;
          return (
            <li key={p._id}>
              <button
                type="button"
                aria-pressed={on}
                aria-label={name}
                onClick={() => setShown({ index: i, picked: true })}
                className={cn(
                  "block cursor-pointer rounded-[22%] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                  on ? "-translate-y-2 scale-110" : "opacity-55 hover:opacity-90",
                )}
              >
                <ProjectLogo slug={p.slug} title={name} className="size-[4.25rem] sm:size-20 lg:size-24" />
              </button>
            </li>
          );
        })}
      </ul>

      {/* Toutes les fiches partagent la même case : la hauteur ne bouge jamais */}
      <div className="mt-10 grid sm:mt-12">
        {projects.map((p, i) => {
          const [name, what] = splitTitle(L(p.title));
          const on = i === current;
          return (
            <article
              key={p._id}
              className={cn(
                "col-start-1 row-start-1 mx-auto flex max-w-[38rem] flex-col items-center transition-[opacity,visibility] duration-500 motion-reduce:transition-none",
                on ? "visible opacity-100" : "invisible opacity-0",
              )}
            >
              <h3 className="text-2xl font-medium sm:text-3xl">{name}</h3>
              {what && <p className="mt-2 text-lg font-medium">{what}</p>}
              <p className="mt-4 text-pretty leading-relaxed text-ink/85 sm:text-lg">{L(p.summary)}</p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
                <Button asChild className="bg-ink text-fg hover:bg-surface-2">
                  <Link to={`/projets/${p.slug}`} aria-label={`${t("viewProject")} : ${name}`}>
                    {t("viewProject")}
                  </Link>
                </Button>
                {p.liveUrl && (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${t("live")} : ${name}`}
                    className="text-link inline-flex items-center gap-1 text-sm font-medium decoration-ink/40 hover:text-td-red hover:decoration-td-red"
                  >
                    {t("live")} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
