import type { ReactNode } from "react";

/**
 * Conteneur neutre. Le site n'anime plus chaque section au défilement :
 * le seul moment animé est la colonne tricolore qui se trace au chargement.
 */
export default function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
