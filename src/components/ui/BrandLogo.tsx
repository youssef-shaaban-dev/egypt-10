import { SITE_CONFIG } from "@/config/site";

interface BrandLogoProps {
  /**
   * "dark" = deep navy + gold logo for light ivory surfaces (scrolled navbar)
   * "light" = warm ivory + luminous gold logo for dark Nile surfaces (hero navbar & footer)
   */
  tone?: "dark" | "light";
  /** Tailwind height/width sizing classes */
  className?: string;
  /** Prioritize loading for above-the-fold navbar logo */
  priority?: boolean;
}

const LOGO_ASSETS = {
  dark: {
    webp: "/brand/egypt-in-10-logo.webp",
    png: "/brand/egypt-in-10-logo.png",
  },
  light: {
    webp: "/brand/egypt-in-10-logo-light.webp",
    png: "/brand/egypt-in-10-logo-light.png",
  },
} as const;

/**
 * Renders the transparent Egypt in 10 brand logo using WebP with automatic PNG fallback.
 */
export function BrandLogo({
  tone = "dark",
  className = "h-12 w-auto",
  priority = false,
}: BrandLogoProps) {
  const asset = LOGO_ASSETS[tone];

  return (
    <picture className="inline-flex shrink-0 items-center">
      <source srcSet={asset.webp} type="image/webp" />
      <img
        src={asset.png}
        alt={`${SITE_CONFIG.name} — The Signature Journey Through Egypt`}
        width={444}
        height={176}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className={`block select-none object-contain transition-opacity duration-300 ${className}`}
      />
    </picture>
  );
}
