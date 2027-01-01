import type { CSSProperties } from "react";

/** Cadrage d'une photo : point gardé au centre d'intérêt (en %) et zoom. */
export type Crop = { x: number; y: number; zoom: number };

/** Sans réglage, on garde plutôt le haut : c'est là que sont les visages. */
export const DEFAULT_CROP: Crop = { x: 50, y: 25, zoom: 1 };
export const MAX_ZOOM = 3;

/** À poser sur une image `size-full object-cover` dans un cadre `overflow-hidden`. */
export function cropStyle(crop: Crop = DEFAULT_CROP): CSSProperties {
  const at = `${crop.x}% ${crop.y}%`;
  return { objectPosition: at, transformOrigin: at, transform: crop.zoom === 1 ? undefined : `scale(${crop.zoom})` };
}
