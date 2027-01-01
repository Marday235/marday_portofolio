import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import type { HomeData } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Img } from "@/components/ui/img";

type Photo = HomeData["gallery"][number];

/** Hauteur d'une légende et nombre de légendes visibles dans la liste (grand écran). */
const ROW = 78;
const ROWS = 5;

/**
 * Galerie qui défile : une grande photo, et la liste des légendes qui glisse à côté.
 * La barre jaune compte le temps ; quand elle est pleine, on passe à la suivante.
 * Une photo choisie reste deux fois plus longtemps, puis le défilé reprend.
 * Seules la photo affichée, la précédente et la suivante sont chargées.
 */
export default function Gallery({ photos }: { photos?: Photo[] }) {
  const { t, L } = useLang();
  const root = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ current: 0, previous: -1, picked: false });
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(new Set());
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const ready = Boolean(photos?.length);

  useEffect(() => {
    if (!ready || !root.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(root.current);
    return () => io.disconnect();
  }, [ready]);

  if (!photos) {
    return (
      <section className="container-x pt-28 sm:pt-40" aria-hidden="true">
        <div className="skeleton mb-12 h-10 w-2/3 rounded-md sm:mb-16 sm:h-12" />
        <div className="grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14">
          <div className="skeleton aspect-[4/5] rounded-lg" />
          <div className="hidden space-y-6 lg:block">
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <div key={k} className="skeleton h-4 w-3/4 rounded-full" />
            ))}
          </div>
        </div>
      </section>
    );
  }
  if (photos.length === 0) return null;
  const n = photos.length;
  const index = Math.min(view.current, n - 1);
  const photo = photos[index];
  const caption = L(photo.caption);
  const next = (index + 1) % n;
  const show = (i: number, picked: boolean) =>
    setView((v) => (v.current === i ? { ...v, picked } : { current: i, previous: v.current, picked }));
  const go = (d: number) => show((index + d + n) % n, true);
  // La précédente reste affichée jusqu'à ce que la nouvelle soit arrivée : jamais de trou
  const layers = photos
    .map((p, i) => ({ p, i }))
    .filter(({ i }) => i === index || i === view.previous || (i === next && visible && loaded.has(photo._id)));

  return (
    <section className="container-x pt-28 sm:pt-40" aria-labelledby="galerie">
      <h2 id="galerie" className="mb-12 max-w-3xl text-[clamp(1.85rem,4.4vw,3rem)] font-medium leading-[1.08] text-balance sm:mb-16">
        {t("galleryTitle")}
      </h2>

      <div ref={root} className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-start lg:gap-14">
        <div>
          {/* Téléphone et tablette : légende et flèches, au-dessus de la photo */}
          <div className="mb-4 flex min-h-[4.75rem] items-center justify-between gap-4 lg:hidden">
            <p className="min-w-0 text-lg font-medium leading-snug text-fg">
              {caption}
              <span className="ml-2 text-sm font-normal tabular-nums text-muted">
                {index + 1}/{n}
              </span>
            </p>
            <div className="flex shrink-0 gap-2">
              <button onClick={() => go(-1)} aria-label={t("prev")} className="grid size-10 place-items-center rounded-md border border-line text-muted transition-colors hover:border-fg/40 hover:text-fg cursor-pointer">
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <button onClick={() => go(1)} aria-label={t("next")} className="grid size-10 place-items-center rounded-md border border-line text-muted transition-colors hover:border-fg/40 hover:text-fg cursor-pointer">
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          {n > 1 && (
            <div className="mb-5 h-0.5 overflow-hidden bg-fg/15 motion-reduce:hidden" aria-hidden="true">
              {loaded.has(photo._id) && (
                <span
                  key={`${photo._id}-${view.picked}`}
                  className="gallery-bar block h-full bg-td-yellow"
                  style={
                    {
                      animationDuration: view.picked ? "10s" : "5s",
                      animationPlayState: visible && open === null ? "running" : "paused",
                    } as CSSProperties
                  }
                  onAnimationEnd={() => show(next, false)}
                />
              )}
            </div>
          )}
          <button
            onClick={() => setOpen(index)}
            className={cn(
              "relative isolate block aspect-[4/5] max-h-[68svh] w-full cursor-zoom-in overflow-hidden rounded-lg bg-surface lg:aspect-auto lg:h-[min(36rem,68svh)] lg:max-h-none",
              !layers.some(({ p }) => loaded.has(p._id)) && "skeleton",
            )}
            aria-label={caption || "Photo"}
          >
            {layers.map(({ p, i }) => (
              <div
                key={p._id}
                className={cn(
                  "absolute inset-0 flex items-center justify-center transition-opacity duration-1000 motion-reduce:transition-none",
                  i === index ? "z-20" : i === view.previous && !loaded.has(photo._id) ? "z-10" : "z-10 opacity-0",
                )}
              >
                {/* Le reste du cadre : la même photo, floue et sombre. La vraie est montrée en entier. */}
                <img src={p.url} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 size-full scale-110 object-cover opacity-35 blur-2xl" />
                <Img
                  src={p.url}
                  alt=""
                  loading={i === index ? "lazy" : "eager"}
                  decoding="async"
                  onLoad={() => setLoaded((l) => new Set(l).add(p._id))}
                  className="relative max-h-full max-w-full"
                />
              </div>
            ))}
          </button>
        </div>

        {/* Grand écran : la liste glisse pour garder la légende active en haut */}
        <div
          className="hidden overflow-clip [mask-image:linear-gradient(#000_55%,transparent)] lg:block"
          style={{ height: ROW * ROWS }}
        >
          <ol
            className="transition-transform duration-[900ms] ease-[cubic-bezier(0.3,0.7,0.2,1)] motion-reduce:transition-none"
            style={{ transform: `translateY(${-index * ROW}px)` }}
          >
            {photos.map((p, i) => {
              const active = i === index;
              return (
                <li key={p._id} style={{ height: ROW }}>
                  <button
                    onClick={() => show(i, true)}
                    onFocus={(e) => e.target.matches(":focus-visible") && show(i, true)}
                    aria-current={active || undefined}
                    className={cn(
                      "flex size-full cursor-pointer items-center text-left leading-snug transition-colors duration-500 focus-visible:outline-offset-[-2px]",
                      active ? "text-xl font-medium text-fg" : "text-lg text-muted hover:text-fg",
                    )}
                  >
                    {L(p.caption) || "Photo"}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <AnimatePresence>
        {open !== null && <Lightbox photos={photos} start={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  );
}

function Lightbox({ photos, start, onClose }: { photos: Photo[]; start: number; onClose: () => void }) {
  const { t, L } = useLang();
  const [[index, dir], setState] = useState<[number, number]>([start, 0]);
  const n = photos.length;
  const go = useCallback((d: number) => setState(([i]) => [(i + d + n) % n, d]), [n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [go, onClose]);

  const photo = photos[index];
  const caption = L(photo.caption);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex flex-col bg-black/95 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal
      aria-label={t("galleryEyebrow")}
    >
      <div className="flex items-center justify-between p-4 text-sm text-white/70">
        <span className="font-display tabular-nums">
          {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
        <button onClick={onClose} className="grid size-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer" aria-label={t("close")}>
          <X className="size-5" />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-2 sm:px-16">
        <div className="loader-bar absolute inset-x-0 top-0 h-[2px] overflow-hidden opacity-60" aria-hidden="true" />
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.img
            key={photo._id}
            src={photo.url}
            alt={caption || "Photo"}
            custom={dir}
            variants={{
              enter: (d: number) => ({ x: d >= 0 ? 120 : -120, opacity: 0, scale: 0.96 }),
              center: { x: 0, opacity: 1, scale: 1 },
              exit: (d: number) => ({ x: d >= 0 ? -120 : 120, opacity: 0, scale: 0.96 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
            className="max-h-[72dvh] max-w-full select-none rounded-2xl object-contain shadow-2xl touch-pan-y cursor-grab active:cursor-grabbing"
            draggable={false}
          />
        </AnimatePresence>

        {n > 1 && (
          <>
            <button onClick={() => go(-1)} className="absolute left-3 hidden size-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:grid cursor-pointer" aria-label={t("prev")}>
              <ChevronLeft />
            </button>
            <button onClick={() => go(1)} className="absolute right-3 hidden size-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:grid cursor-pointer" aria-label={t("next")}>
              <ChevronRight />
            </button>
          </>
        )}
      </div>

      <p className="min-h-12 px-6 pt-4 text-center text-white/90">{caption}</p>

      <div className="flex justify-center gap-2 overflow-x-auto px-4 pb-5 pt-2">
        {photos.map((p, i) => (
          <button
            key={p._id}
            onClick={() => setState([i, i > index ? 1 : -1])}
            className={cn(
              "h-14 w-11 shrink-0 overflow-hidden rounded-lg border-2 transition-[opacity,border-color] cursor-pointer",
              i === index ? "border-td-yellow opacity-100" : "border-transparent opacity-40 hover:opacity-80",
            )}
            aria-label={`${i + 1}`}
          >
            <Img src={p.url} alt="" className="h-full w-full object-cover" loading="lazy" />
          </button>
        ))}
      </div>
    </motion.div>
  );
}
