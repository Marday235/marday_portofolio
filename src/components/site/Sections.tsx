import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { Img } from "@/components/ui/img";
import ProjectShowcase from "./ProjectShowcase";
import { useLang } from "@/lib/i18n";
import type { HomeData, PublicProject, Settings } from "@/lib/types";
import { cn } from "@/lib/utils";

export function SectionHeading({ title, id }: { title: string; id?: string }) {
  return (
    <h2 id={id} className="mb-12 max-w-3xl text-[clamp(1.85rem,4.4vw,3rem)] font-medium leading-[1.08] text-balance sm:mb-16">
      {title}
    </h2>
  );
}

/* ───────────── Présentation ───────────── */

/** Le site du groupe, mis en avant dès l'accueil. */
const MARDAY_URL = "https://mardaytech.aseestd.com";

/** La photo est posée sur la ligne tricolore, qui se trace à l'arrivée. */
export function Hero({ settings }: { settings?: Settings }) {
  const { t, L } = useLang();
  return (
    <section className="relative z-10 overflow-hidden bg-ink pt-28 lg:pt-32">
      <div className="container-x grid gap-12 lg:min-h-[min(40rem,calc(100svh-12.5rem))] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
        <div className="lg:self-center lg:pb-14">
          <a href={MARDAY_URL} target="_blank" rel="noreferrer" className="fade-up inline-block rounded-sm transition-opacity hover:opacity-80">
            <img src="/marday-group.webp" alt="Marday Technologies Group" width={300} height={110} className="h-10 w-auto sm:h-12" />
          </a>
          <h1 className="mt-7 text-[clamp(2.3rem,10.4vw,5.5rem)] font-medium leading-none tracking-[-0.04em] lg:text-[clamp(3.4rem,6.4vw,5.4rem)]">
            <span className="name-line">
              <span>Abdoulaye</span>
            </span>
            <span className="name-line">
              <span>Wardougou</span>
            </span>
          </h1>
          <div className="fade-up">
            <p className="mt-7 max-w-[24rem] text-balance text-xl leading-snug sm:text-2xl">{t("role")}</p>
            <p className="mt-4 max-w-[34rem] text-pretty leading-relaxed text-muted sm:text-lg">{settings ? L(settings.tagline) : ""}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Button asChild size="lg">
                <a href={MARDAY_URL} target="_blank" rel="noreferrer">
                  {t("discoverMarday")}
                </a>
              </Button>
              <Link to="/#contact" className="text-link font-medium">
                {t("contactMe")}
              </Link>
            </div>
          </div>
        </div>

        <div className="photo-grow skeleton mx-auto aspect-[5/7] w-[min(70vw,17rem)] overflow-hidden rounded-t-full lg:w-[20rem] xl:w-[22rem]">
          <Img
            src="/marday.webp"
            alt="Abdoulaye Wardougou"
            width={480}
            height={600}
            fetchPriority="high"
            className="size-full object-cover object-[42%_0]"
          />
        </div>
      </div>
      <div className="tricolor-h line-draw mb-10 sm:mb-14" aria-hidden="true" />
    </section>
  );
}

/* ───────────── Chiffres ───────────── */

export function Stats({ settings }: { settings?: Settings }) {
  const { L } = useLang();
  if (!settings) {
    return (
      <section className="container-x mt-16 sm:mt-20" aria-hidden="true">
        <div className="grid max-w-2xl grid-cols-3 gap-6 border-t border-line pt-6">
          {[0, 1, 2].map((i) => (
            <div key={i} className="space-y-3">
              <div className="skeleton h-8 w-14 rounded-md" />
              <div className="skeleton h-3 w-20 rounded-full" />
            </div>
          ))}
        </div>
      </section>
    );
  }
  if (settings.stats.length === 0) return null;
  return (
    <section className="container-x mt-16 sm:mt-20">
      <dl className="grid max-w-2xl grid-cols-3 gap-6 border-t border-line pt-6">
        {settings.stats.map((s, i) => (
          <div key={i} className="flex flex-col-reverse gap-1">
            <dt className="text-sm text-muted">{L(s.label)}</dt>
            <dd className="font-display text-2xl font-medium sm:text-3xl">
              {s.value}
              {s.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ───────────── Projets ───────────── */

/** Mini-projet : expliqué en texte seulement, sans capture. */
function SmallProject({ p }: { p: PublicProject }) {
  const { t, L } = useLang();
  return (
    <article className="flex flex-col border-t border-line pt-6">
      <h4 className="text-lg font-medium">{L(p.title)}</h4>
      <p className="mt-2 flex-1 leading-relaxed text-fg/80">{L(p.summary)}</p>
      {p.techs.length > 0 && <p className="mt-3 text-sm text-muted">{p.techs.join(", ")}</p>}
      {(p.liveUrl || p.githubUrl) && (
        <div className="mt-4 flex gap-5 text-sm font-medium">
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noreferrer" className="text-link">
              {t("live")}
            </a>
          )}
          {p.githubUrl && (
            <a href={p.githubUrl} target="_blank" rel="noreferrer" className="text-link">
              {t("code")}
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export function Projects({ data }: { data?: HomeData }) {
  const { t } = useLang();
  return (
    <section>
      <div className="relative z-10 bg-fg py-20 text-center text-ink sm:py-28 [&_:focus-visible]:outline-ink">
        <div className="container-x">
          <h2 id="projets" className="mb-14 text-[clamp(1.85rem,4.4vw,3rem)] font-medium leading-[1.08] text-balance sm:mb-16">
            {t("projectsTitle")}
          </h2>
          {!data ? (
            <div aria-hidden="true">
              <div className="mx-auto flex max-w-[22rem] flex-wrap justify-center gap-4 sm:max-w-none sm:gap-5 lg:gap-7">
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="animate-pulse bg-ink/10 motion-reduce:animate-none size-[4.25rem] rounded-[22%] sm:size-20 lg:size-24" />
                ))}
              </div>
              <div className="mx-auto mt-12 max-w-[30rem] space-y-4">
                <div className="animate-pulse bg-ink/10 motion-reduce:animate-none mx-auto h-8 w-1/2 rounded-md" />
                <div className="animate-pulse bg-ink/10 motion-reduce:animate-none h-4 w-full rounded-full" />
                <div className="animate-pulse bg-ink/10 motion-reduce:animate-none mx-auto h-4 w-5/6 rounded-full" />
                <div className="animate-pulse bg-ink/10 motion-reduce:animate-none mx-auto h-10 w-36 rounded-md" />
              </div>
            </div>
          ) : (
            data.mainProjects.length > 0 && <ProjectShowcase projects={data.mainProjects} />
          )}
        </div>
      </div>

      {data && data.otherProjects.length > 0 && (
        <div className="container-x pt-20 sm:pt-28">
          <h3 className="text-2xl font-medium">{t("otherProjects")}</h3>
          <p className="mt-2 text-muted">{t("otherProjectsSub")}</p>
          <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {data.otherProjects.map((p) => (
              <SmallProject key={p._id} p={p} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

/* ───────────── Parcours ─────────────
 * La liste s'appuie sur la colonne tricolore : sur grand écran, chaque étape
 * est posée sur la colonne qui longe la page ; ailleurs, sur sa propre colonne. */

const MARKER = "absolute left-[-3px] top-1 size-4 rounded-full border-[3px] border-ink xl:left-[calc(-3rem-8px)]";

export function Journey({ items }: { items?: HomeData["timeline"] }) {
  const { t, L } = useLang();
  if (items && items.length === 0) return null;
  return (
    <section className="container-x pt-28 sm:pt-40">
      <SectionHeading id="parcours" title={t("journeyTitle")} />
      <ol className="relative" aria-busy={!items}>
        <span className="tricolor absolute bottom-1 left-0 top-1 xl:hidden" aria-hidden="true" />
        {!items
          ? [0, 1].map((i) => (
              <li key={i} className="relative grid gap-3 pb-14 pl-10 last:pb-0 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-10 xl:pl-0" aria-hidden="true">
                <span className={cn(MARKER, "skeleton")} />
                <div className="skeleton h-4 w-28 rounded-full" />
                <div className="space-y-3">
                  <div className="skeleton h-6 w-2/3 rounded-md" />
                  <div className="skeleton h-3 w-5/6 rounded-full" />
                </div>
              </li>
            ))
          : items.map((item) => (
              <li key={item._id} className="relative grid gap-3 pb-14 pl-10 last:pb-0 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-10 xl:pl-0">
                <span className={cn(MARKER, "bg-fg")} aria-hidden="true" />
                <div>
                  <p className="font-display text-sm font-medium">
                    {item.start} – {item.end || t("present")}
                  </p>
                  {item.kind === "education" && <p className="mt-1 text-sm text-muted">{t("education")}</p>}
                </div>
                <div className="max-w-prose">
                  <h3 className="text-xl font-medium leading-snug">{L(item.title)}</h3>
                  {item.place && (
                    <p className="mt-1 flex items-center gap-2.5 text-muted">
                      {item.place.includes("Marday") && (
                        <img src="/marday-group.webp" alt="" width={300} height={110} className="h-5 w-auto" aria-hidden="true" />
                      )}
                      {item.place}
                    </p>
                  )}
                  {L(item.description) && <p className="mt-3 text-pretty leading-relaxed text-fg/80">{L(item.description)}</p>}
                </div>
              </li>
            ))}
      </ol>
    </section>
  );
}

/* ───────────── Compétences ───────────── */

/** Fondateur technique : les outils tiennent en une ligne, pas en CV. */
export function Skills({ items }: { items?: HomeData["skills"] }) {
  const { t } = useLang();
  if (items && items.length === 0) return null;
  return (
    <section className="container-x pt-20 sm:pt-24">
      {!items ? (
        <div className="skeleton h-5 w-2/3 rounded-full" aria-hidden="true" />
      ) : (
        <p className="max-w-3xl border-t border-line pt-8 text-lg leading-relaxed text-muted">
          <span className="text-fg">{t("buildLine")}</span> {items.map((s) => s.name).join(", ")}.
        </p>
      )}
    </section>
  );
}

/* ───────────── Témoignages ───────────── */

export function Testimonials({ items }: { items?: HomeData["testimonials"] }) {
  const { t, L } = useLang();
  if (!items || items.length === 0) return null;
  return (
    <section className="container-x pt-28 sm:pt-40">
      <SectionHeading title={t("testimonialsTitle")} />
      <div className="grid gap-x-12 gap-y-14 md:grid-cols-2">
        {items.map((tm) => (
          <figure key={tm._id} className="border-t border-line pt-7">
            <blockquote className="text-pretty text-lg leading-relaxed sm:text-xl">« {L(tm.quote)} »</blockquote>
            <figcaption className="mt-6">
              <p className="font-medium">{tm.name}</p>
              {tm.role && <p className="text-sm text-muted">{tm.role}</p>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
