import { useEffect, useRef, useState } from "react";
import type { ImgHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * Image qui apparaît en fondu une fois chargée.
 * Le parent porte la classe `skeleton` : la brillance reste visible tant que
 * l'image n'est pas arrivée, puis s'arrête (classe `is-loaded`) pour ne plus
 * consommer de calcul, ce qui compte beaucoup sur les petits téléphones.
 */
export function Img({ className, onLoad, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  // Image déjà en cache : l'événement load a pu partir avant React
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true);
  }, [props.src]);

  return (
    <img
      ref={ref}
      {...props}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      className={cn("transition-opacity duration-500 ease-out", loaded ? "is-loaded opacity-100" : "opacity-0", className)}
    />
  );
}
