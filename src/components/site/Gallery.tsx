import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import type { HomeData } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Img } from "@/components/ui/img";

type Photo = HomeData["gallery"][number];

/**
 * Galerie « carnet » : une grande photo, et la liste des légendes à côté.
 * On choisit une légende, la photo change. Sur téléphone, des flèches sous la photo.
 */
export default function Gallery({ photos }: { photos?: Photo[] }) {
  const { t, L } = useLang();
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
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
  const index = Math.min(current, n - 1);
  const photo = photos[index];
  const caption = L(photo.caption);
  const go = (d: number) => setCurrent((index + d + n) % n);

  return (
    <section className="container-x pt-28 sm:pt-40" aria-labelledby="galerie">
      <h2 id="galerie" className="mb-12 max-w-3xl text-[clamp(1.85rem,4.4vw,3rem)] font-medium leading-[1.08] text-balance sm:mb-16">
        {t("galleryTitle")}
      </h2>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-start lg:gap-14">
        <button
          onClick={() => setOpen(index)}
          className="skeleton relative block aspect-[4/5] w-full overflow-hidden rounded-lg ring-1 ring-fg/10 transition-shadow duration-200 hover:ring-fg/40 cursor-zoom-in"
          aria-label={caption || "Photo"}
        >
          <Img key={photo._id} src={photo.url} alt={caption || "Photo"} decoding="async" className="absolute inset-0 size-full object-cover" />
        </button>

        {/* Téléphone et tablette : légende + flèches */}
        <div className="flex items-center justify-between gap-4 lg:hidden">
          <p className="min-w-0 text-fg">
            {caption}
            <span className="ml-2 text-sm tabular-nums text-muted">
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

        {/* Grand écran : la liste des légendes, on clique pour changer de photo */}
        <ol className="hidden border-t border-line lg:block">
          {photos.map((p, i) => {
            const active = i === index;
            return (
              <li key={p._id} className="border-b border-line">
                <button
                  onClick={() => setCurrent(i)}
                  aria-current={active || undefined}
                  className={cn(
                    "group flex w-full items-center gap-4 py-4 text-left transition-colors cursor-pointer",
                    active ? "text-fg" : "text-muted hover:text-fg",
                  )}
                >
                  <span className={cn("h-px w-8 shrink-0 origin-left transition-[transform,background-color] duration-300", active ? "scale-x-100 bg-td-yellow" : "scale-x-[0.375] bg-fg/30 group-hover:bg-fg/60")} aria-hidden="true" />
                  <span className="text-lg leading-snug">{L(p.caption) || "Photo"}</span>
                </button>
              </li>
            );
          })}
        </ol>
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
