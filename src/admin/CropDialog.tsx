import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { useMutation } from "convex/react";
import { toast } from "sonner";
import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";
import { Button } from "@/components/ui/button";
import { cropStyle, DEFAULT_CROP, MAX_ZOOM } from "@/lib/crop";
import type { Crop } from "@/lib/crop";
import { errorMessage } from "@/lib/utils";
import { useToken } from "./session";

const clamp = (n: number) => Math.min(100, Math.max(0, n));

/** Un cadre de la même forme que sur le site. On y glisse la photo au doigt ou à la souris. */
function Frame({ url, label, ratio, crop, onChange }: { url: string; label: string; ratio: string; crop: Crop; onChange: (c: Crop) => void }) {
  const img = useRef<HTMLImageElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);

  function drag(e: PointerEvent<HTMLDivElement>) {
    const el = img.current;
    if (!last.current || !el?.naturalWidth) return;
    const { offsetWidth: w, offsetHeight: h } = el;
    const scale = Math.max(w / el.naturalWidth, h / el.naturalHeight) * crop.zoom;
    // Ce qui dépasse du cadre : la photo suit exactement le doigt
    const move = (pos: number, delta: number, hidden: number) => (hidden > 1 ? clamp(pos - (delta / hidden) * 100) : pos);
    const { x, y } = last.current;
    last.current = { x: e.clientX, y: e.clientY };
    onChange({
      ...crop,
      x: move(crop.x, e.clientX - x, el.naturalWidth * scale - w),
      y: move(crop.y, e.clientY - y, el.naturalHeight * scale - h),
    });
  }

  function keys(e: KeyboardEvent) {
    const step = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[e.key];
    if (!step) return;
    e.preventDefault();
    onChange({ ...crop, x: clamp(crop.x + step[0]), y: clamp(crop.y + step[1]) });
  }

  return (
    <figure className="min-w-0">
      <div
        tabIndex={0}
        role="group"
        aria-label={`Cadre ${label} : glissez la photo ou utilisez les flèches`}
        style={{ aspectRatio: ratio }}
        className="cursor-grab touch-none select-none overflow-hidden rounded-lg bg-surface-2 active:cursor-grabbing"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          last.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerMove={drag}
        onPointerUp={() => (last.current = null)}
        onPointerCancel={() => (last.current = null)}
        onKeyDown={keys}
      >
        <img ref={img} src={url} alt="" draggable={false} className="size-full object-cover" style={cropStyle(crop)} />
      </div>
      <figcaption className="mt-2 text-sm text-muted">{label}</figcaption>
    </figure>
  );
}

export function CropDialog({ id, url, initial, onClose }: { id: Id<"gallery">; url: string; initial?: Crop; onClose: () => void }) {
  const token = useToken();
  const save = useMutation(api.admin.cropGalleryPhoto);
  const ref = useRef<HTMLDialogElement>(null);
  const [crop, setCrop] = useState<Crop>(initial ?? DEFAULT_CROP);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    return () => d?.close();
  }, []);

  async function submit() {
    setSaving(true);
    try {
      await save({ token, id, crop });
      toast.success("Cadrage enregistré");
      onClose();
    } catch (e) {
      toast.error(errorMessage(e));
      setSaving(false);
    }
  }

  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      aria-labelledby="crop-title"
      className="m-auto max-h-[94dvh] w-[min(44rem,calc(100vw-1.5rem))] overflow-y-auto rounded-xl border border-line bg-surface p-4 text-fg backdrop:bg-black/70 sm:p-6"
    >
      <h2 id="crop-title" className="text-lg font-medium">
        Cadrer la photo
      </h2>
      <p className="mt-1 text-sm text-muted">Glissez la photo dans un des cadres pour choisir ce qu'on voit.</p>
      <div className="mt-4 grid grid-cols-[minmax(0,656fr)_minmax(0,461fr)] gap-3 sm:gap-4">
        <Frame url={url} label="Ordinateur" ratio="656 / 576" crop={crop} onChange={setCrop} />
        <Frame url={url} label="Téléphone" ratio="4 / 5" crop={crop} onChange={setCrop} />
      </div>
      <label className="mt-5 flex items-center gap-4 text-sm">
        Zoom
        <input
          type="range"
          min={1}
          max={MAX_ZOOM}
          step={0.05}
          value={crop.zoom}
          onChange={(e) => setCrop({ ...crop, zoom: Number(e.target.value) })}
          className="h-10 flex-1 cursor-pointer accent-td-yellow"
        />
      </label>
      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <Button type="button" variant="ghost" className="mr-auto" onClick={() => setCrop(DEFAULT_CROP)}>
          Remettre à zéro
        </Button>
        <Button type="button" variant="outline" onClick={onClose}>
          Annuler
        </Button>
        <Button type="button" onClick={submit} disabled={saving}>
          {saving ? "Enregistrement…" : "Enregistrer"}
        </Button>
      </div>
    </dialog>
  );
}
