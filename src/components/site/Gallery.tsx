import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import type { HomeData } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Img } from "@/components/ui/img";

type Photo = HomeData["gallery"][number];

/* Formats variés pour un rythme dynamique dans les bandes */
const SHAPES = [
  "w-[200px] h-[260px] sm:w-[260px] sm:h-[340px]",
  "w-[280px] h-[260px] sm:w-[400px] sm:h-[340px]",
  "w-[200px] h-[260px] sm:w-[240px] sm:h-[340px]",
  "w-[240px] h-[260px] sm:w-[320px] sm:h-[340px]",
];

/** Vignette légère (480 px) pour les photos de départ ; la photo entière ne sert qu'à l'agrandissement. */
function thumb(url: string) {
  return url.startsWith("/galerie/") ? url.replace("/galerie/", "/galerie/thumb/") : url;
}

function Tile({
  p,
  i,
  caption,
  onOpen,
  shape,
  hidden,
}: {
  p: Photo;
  i: number;
  caption: string;
  onOpen: (i: number) => void;
  shape: string;
  hidden?: boolean;
}) {
  return (
    <button
      onClick={() => onOpen(i)}
      tabIndex={hidden ? -1 : 0}
      className={cn(
        "skeleton relative block overflow-hidden rounded-lg ring-1 ring-fg/10 transition-shadow duration-300 hover:ring-2 hover:ring-td-yellow cursor-zoom-in",
        shape,
      )}
    >
      <Img
        src={thumb(p.url)}
        alt={caption || "Photo"}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="absolute inset-0 size-full object-cover"
      />
      {caption && <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />}
      {caption && <span className="absolute inset-x-4 bottom-3.5 text-left text-xs font-medium text-fg sm:text-sm">{caption}</span>}
    </button>
  );
}

export default function Gallery({ photos }: { photos?: Photo[] }) {
  const { t, L } = useLang();
  const [open, setOpen] = useState<number | null>(null);
  if (!photos) {
    return (
      <section className="relative overflow-hidden pt-28 sm:pt-40" aria-hidden="true">
        <div className="container-x">
          <div className="skeleton h-10 w-2/3 rounded-md sm:h-12" />
        </div>
        <div className="mt-12 flex gap-4 pl-5 sm:pl-8">
          {[0, 1, 2, 3, 0, 1].map((s, k) => (
            <div key={k} className={cn("skeleton shrink-0 rounded-lg", SHAPES[s])} />
          ))}
        </div>
      </section>
    );
  }
  if (photos.length === 0) return null;

  // Deux bandes qui partent en sens inverse ; chaque bande est doublée pour une boucle sans couture
  const half = Math.ceil(photos.length / 2);
  const rowA = photos.map((p, i) => ({ p, i }));
  const rowB = [...photos.slice(half), ...photos.slice(0, half)].map((p) => ({ p, i: photos.indexOf(p) }));
  // Assez de photos pour remplir un grand écran
  const fill = <T,>(arr: T[]) => (arr.length >= 6 ? arr : [...arr, ...arr, ...arr]).slice(0, Math.max(arr.length, 6));

  return (
    <section className="relative pt-28 sm:pt-40" aria-labelledby="galerie">
      <div className="container-x flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <h2 id="galerie" className="max-w-3xl text-[clamp(1.85rem,4.4vw,3rem)] font-semibold leading-[1.08] text-balance">
          {t("galleryTitle")}
        </h2>
        <button onClick={() => setOpen(0)} className="text-link shrink-0 self-start text-sm font-medium sm:self-auto cursor-pointer">
          {t("seeAll")} ({photos.length})
        </button>
      </div>

      {/* Téléphone : une seule bande que l'on fait glisser au doigt, sans animation */}
      <ul className="mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:hidden">
        {photos.map((p, i) => (
          <li key={p._id} className="shrink-0 snap-start">
            <Tile p={p} i={i} caption={L(p.caption)} onOpen={setOpen} shape="w-[70vw] max-w-[280px] aspect-[3/4]" />
          </li>
        ))}
      </ul>

      {/* Grand écran : deux bandes qui défilent */}
      <div className="relative mt-16 hidden space-y-5 sm:block">
        <Row items={fill(rowA)} direction="left" speed="55s" onOpen={setOpen} L={L} />
        <Row items={fill(rowB)} direction="right" speed="48s" onOpen={setOpen} L={L} offset={2} />
      </div>

      <AnimatePresence>
        {open !== null && <Lightbox photos={photos} start={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  );
}

function Row({
  items,
  direction,
  speed,
  onOpen,
  L,
  offset = 0,
}: {
  items: { p: Photo; i: number }[];
  direction: "left" | "right";
  speed: string;
  onOpen: (i: number) => void;
  L: ReturnType<typeof useLang>["L"];
  offset?: number;
}) {
  const loop = [...items, ...items];
  return (
    <div className="marquee marquee-mask overflow-hidden">
      <ul
        className={cn("marquee-track gap-4 sm:gap-5", direction === "left" ? "marquee-left" : "marquee-right")}
        style={{ ["--marquee-speed" as string]: speed }}
      >
        {loop.map(({ p, i }, k) => {
          const caption = L(p.caption);
          const dup = k >= items.length;
          return (
            <li key={k} className="shrink-0" aria-hidden={dup || undefined}>
              <Tile p={p} i={i} caption={caption} onOpen={onOpen} shape={SHAPES[(k + offset) % SHAPES.length]} hidden={dup} />
            </li>
          );
        })}
      </ul>
    </div>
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
              "h-14 w-11 shrink-0 overflow-hidden rounded-lg border-2 transition-all cursor-pointer",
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
