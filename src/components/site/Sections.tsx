import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Img } from "@/components/ui/img";
import ProjectCover from "./ProjectCover";
import Socials from "./Socials";
import { useLang } from "@/lib/i18n";
import { skillIcon } from "@/lib/skillIcons";
import type { HomeData, PublicProject, Settings } from "@/lib/types";
import { cn } from "@/lib/utils";

export function SectionHeading({ title, id }: { title: string; id?: string }) {
  return (
    <h2 id={id} className="mb-12 max-w-3xl text-[clamp(1.85rem,4.4vw,3rem)] font-semibold leading-[1.08] text-balance sm:mb-16">
      {title}
    </h2>
  );
}

/* ───────────── Présentation ───────────── */

export function AvailabilityBadge({ available }: { available: boolean }) {
  const { t } = useLang();
  return (
    <p className="inline-flex items-center gap-2.5 text-sm text-muted">
      <span className={cn("size-2 rounded-full", available ? "bg-td-yellow" : "bg-td-red")} aria-hidden="true" />
      {available ? t("available") : t("busy")}
    </p>
  );
}

export function Hero({ settings }: { settings?: Settings }) {
  const { t, L } = useLang();
  return (
    <section className="pt-28 sm:pt-36">
      <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
        <figure className="w-32 sm:w-44 lg:order-2 lg:w-[16rem] xl:w-[19rem]">
          <div className="skeleton relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-md">
            <Img
              src="/marday.webp"
              alt="Abdoulaye Wardougou"
              width={640}
              height={640}
              fetchPriority="high"
              className="size-full object-cover"
            />
          </div>
          <figcaption className="mt-3 hidden text-sm text-muted lg:block">{t("basedIn")}</figcaption>
        </figure>

        <div className="lg:order-1">
          <AvailabilityBadge available={settings?.available ?? true} />
          <h1 className="mt-5 text-[clamp(2.4rem,10vw,5.75rem)] lg:text-[clamp(3.5rem,6.4vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
            Abdoulaye
            <br />
            Wardougou
          </h1>
          <p className="mt-8 max-w-[36rem] text-lg leading-relaxed text-muted sm:text-xl">
            <span className="text-fg">{t("heroRole")}</span> {settings ? L(settings.tagline) : ""}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button asChild size="lg">
              <Link to="/#projets">{t("seeProjects")}</Link>
            </Button>
            <Link to="/#contact" className="text-link font-medium">
              {t("contactMe")}
            </Link>
          </div>
          <Socials settings={settings} className="mt-10" />
        </div>
      </div>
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
            <dd className="font-display text-2xl font-semibold sm:text-3xl">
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

function FeaturedProject({ p }: { p: PublicProject }) {
  const { t, L } = useLang();
  return (
    <article className="group">
      <Link to={`/projets/${p.slug}`} tabIndex={-1} className="block overflow-hidden rounded-lg border border-line">
        <ProjectCover image={p.images[0]} title={L(p.title)} slug={p.slug} className="aspect-[16/9]" />
      </Link>
      <div className="mt-7 grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
        <div>
          <h3 className="text-2xl font-semibold leading-tight sm:text-[2rem]">
            <Link to={`/projets/${p.slug}`} className="transition-colors hover:text-td-yellow">
              {L(p.title)}
            </Link>
          </h3>
          <p className="mt-2 text-sm text-muted">{p.year}</p>
        </div>
        <div>
          <p className="max-w-prose text-pretty leading-relaxed text-fg/85 sm:text-lg">{L(p.summary)}</p>
          {p.techs.length > 0 && <p className="mt-4 text-sm text-muted">{p.techs.join(", ")}</p>}
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Button asChild>
              <Link to={`/projets/${p.slug}`}>{t("viewProject")}</Link>
            </Button>
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noreferrer" className="text-link inline-flex items-center gap-1 text-sm font-medium">
                {t("live")} <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function SmallProject({ p }: { p: PublicProject }) {
  const { t, L } = useLang();
  return (
    <article className="group flex flex-col">
      <Link to={`/projets/${p.slug}`} tabIndex={-1} className="block overflow-hidden rounded-md border border-line">
        <ProjectCover image={p.images[0]} title={L(p.title)} slug={p.slug} className="aspect-[16/10]" />
      </Link>
      <h4 className="mt-5 text-lg font-semibold">
        <Link to={`/projets/${p.slug}`} className="transition-colors hover:text-td-yellow">
          {L(p.title)}
        </Link>
      </h4>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{L(p.summary)}</p>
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
    <section className="container-x pt-28 sm:pt-40">
      <SectionHeading id="projets" title={t("projectsTitle")} />
      {!data ? (
        <div className="space-y-24" aria-hidden="true">
          {[0, 1].map((i) => (
            <div key={i}>
              <div className="skeleton aspect-[16/9] rounded-lg" />
              <div className="mt-7 grid gap-5 lg:grid-cols-[5fr_6fr] lg:gap-14">
                <div className="space-y-3">
                  <div className="skeleton h-8 w-3/4 rounded-md" />
                  <div className="skeleton h-3 w-12 rounded-full" />
                </div>
                <div className="space-y-3">
                  <div className="skeleton h-4 w-full rounded-full" />
                  <div className="skeleton h-4 w-5/6 rounded-full" />
                  <div className="skeleton mt-6 h-10 w-36 rounded-md" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-24 sm:space-y-32">
          {data.mainProjects.map((p) => (
            <FeaturedProject key={p._id} p={p} />
          ))}
        </div>
      )}

      {data && data.otherProjects.length > 0 && (
        <div className="mt-28 border-t border-line pt-12 sm:mt-36">
          <h3 className="text-2xl font-semibold">{t("otherProjects")}</h3>
          <p className="mt-2 text-muted">{t("otherProjectsSub")}</p>
          <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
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
                <span className={cn(MARKER, item.kind === "work" ? "bg-td-yellow" : "bg-td-blue")} aria-hidden="true" />
                <div>
                  <p className="font-display text-sm font-medium">
                    {item.start} – {item.end || t("present")}
                  </p>
                  <p className="mt-1 text-sm text-muted">{item.kind === "work" ? t("work") : t("education")}</p>
                </div>
                <div className="max-w-prose">
                  <h3 className="text-xl font-semibold leading-snug">{L(item.title)}</h3>
                  {item.place && <p className="mt-1 text-muted">{item.place}</p>}
                  {L(item.description) && <p className="mt-3 text-pretty leading-relaxed text-fg/80">{L(item.description)}</p>}
                </div>
              </li>
            ))}
      </ol>
    </section>
  );
}

/* ───────────── Compétences ───────────── */

const CATEGORY_BAR = { front: "bg-td-blue", back: "bg-td-yellow", tools: "bg-td-red" } as const;

export function Skills({ items }: { items?: HomeData["skills"] }) {
  const { t } = useLang();
  if (items && items.length === 0) return null;
  const groups = items
    ? (["front", "back", "tools"] as const)
        .map((cat) => ({ cat, list: items.filter((s) => s.category === cat) }))
        .filter((g) => g.list.length > 0)
    : null;
  return (
    <section className="container-x pt-28 sm:pt-40">
      <SectionHeading id="competences" title={t("skillsTitle")} />
      <div className="grid gap-12 md:grid-cols-3 md:gap-10">
        {!groups
          ? [0, 1, 2].map((i) => (
              <div key={i} className="space-y-4" aria-hidden="true">
                <div className="skeleton h-1 w-8 rounded-full" />
                <div className="skeleton h-5 w-28 rounded-md" />
                {[0, 1, 2, 3].map((k) => (
                  <div key={k} className="skeleton h-4 w-2/3 rounded-full" />
                ))}
              </div>
            ))
          : groups.map(({ cat, list }) => (
              <div key={cat}>
                <span className={cn("block h-1 w-8 rounded-full", CATEGORY_BAR[cat])} aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold">{t(cat)}</h3>
                <ul className="mt-4">
                  {list.map((s) => {
                    const { icon: Icon, color } = skillIcon(s.icon);
                    return (
                      <li key={s._id} className="flex items-center gap-3 border-b border-line py-3 text-[0.95rem]">
                        <Icon className="size-4 shrink-0" style={{ color }} aria-hidden="true" />
                        {s.name}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
      </div>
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
              <p className="font-semibold">{tm.name}</p>
              {tm.role && <p className="text-sm text-muted">{tm.role}</p>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
