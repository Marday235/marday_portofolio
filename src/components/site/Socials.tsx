import { FaFacebookF, FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import type { Settings } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Pastille de marque : fond coloré + icône contrastée. */
const BRANDS = {
  GitHub: { icon: FaGithub, bg: "#ffffff", fg: "#0d1117", glow: "rgba(255,255,255,0.35)" },
  LinkedIn: { icon: FaLinkedinIn, bg: "#0A66C2", fg: "#ffffff", glow: "rgba(10,102,194,0.55)" },
  X: { icon: FaXTwitter, bg: "#ffffff", fg: "#000000", glow: "rgba(255,255,255,0.35)" },
  Facebook: { icon: FaFacebookF, bg: "#1877F2", fg: "#ffffff", glow: "rgba(24,119,242,0.55)" },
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
      <div className={cn("flex gap-2.5", className)}>
        {items.map(([name, href]) => {
          const b = BRANDS[name];
          return (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
              className="group relative grid size-10 place-items-center overflow-hidden rounded-md border border-line text-fg/80 transition-colors duration-300 hover:border-transparent"
              style={{ ["--b" as string]: b.bg, ["--f" as string]: b.fg, ["--g" as string]: b.glow }}
            >
              <span className="absolute inset-0 scale-0 rounded-md bg-[var(--b)] transition-transform duration-300 group-hover:scale-100" />
              <b.icon className="relative size-[18px] transition-colors duration-300 group-hover:text-[var(--f)]" />
              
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
