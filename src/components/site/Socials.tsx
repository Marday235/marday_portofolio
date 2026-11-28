import { FaFacebookF, FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import type { Settings } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Icône de chaque réseau, dans la couleur du texte (pas celle de la marque). */
const BRANDS = {
  GitHub: { icon: FaGithub },
  LinkedIn: { icon: FaLinkedinIn },
  X: { icon: FaXTwitter },
  Facebook: { icon: FaFacebookF },
} as const;

type Variant = "pills" | "compact";

export default function Socials({
  settings,
  className,
  variant = "pills",
}: {
  settings?: Settings;
  className?: string;
  variant?: Variant;
}) {
  if (!settings) return null;
  const items = (
    [
      ["GitHub", settings.github],
      ["LinkedIn", settings.linkedin],
      ["X", settings.x],
      ["Facebook", settings.facebook],
    ] as const
  ).filter(([, href]) => href);

  if (variant === "compact") {
    return (
      <div className={cn("flex gap-2", className)}>
        {items.map(([name, href]) => {
          const b = BRANDS[name];
          return (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
              className="grid size-10 place-items-center rounded-md border border-line text-muted transition-colors duration-200 hover:border-fg/40 hover:text-fg"
            >
              <b.icon className="size-4" aria-hidden="true" />
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <ul className={cn("flex flex-wrap gap-x-6 gap-y-3", className)}>
      {items.map(([name, href]) => {
        const b = BRANDS[name];
        return (
          <li key={name}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
            >
              <b.icon className="size-4" aria-hidden="true" />
              {name}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
