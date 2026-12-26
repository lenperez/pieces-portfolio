import logo from "@/assets/header-logo.svg";
import { site } from "@/data/site";

export function SiteLogo() {
  return (
    <a
      href="#top"
      aria-label="Len Perez — back to top"
      className="flex shrink-0 items-center gap-2 min-[375px]:gap-3"
    >
      <span
        aria-hidden="true"
        className="block h-8 w-8 min-[375px]:h-9 min-[375px]:w-9 bg-primary mask-size-contain mask-center mask-no-repeat"
        // Keep the quotes: production builds inline this SVG, and an unquoted data URL is invalid.
        style={{ maskImage: `url("${logo}")` }}
      />
      <span className="text-xs min-[375px]:text-sm font-semibold uppercase tracking-widest text-primary-text">
        {site.name}
      </span>
    </a>
  );
}
