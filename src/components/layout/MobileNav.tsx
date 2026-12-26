import { comingSoon, groups } from "@/data/navigation";
import type { SectionNavigation } from "@/hooks/use-section-navigation";

interface MobileNavProps {
  onNavigate: SectionNavigation;
}

export function MobileNav({ onNavigate }: MobileNavProps) {
  return (
    <div
      id="mobile-navigation"
      className="max-h-[80svh] overflow-auto border-t border-border bg-background shadow-lg sm:hidden"
    >
      {groups.map((group) => (
        <div key={group.label}>
          <div className="border-b border-border px-6 pb-2 pt-4 small-label text-muted-foreground">
            {group.label}
          </div>
          {group.items.map((project) => (
            <a
              key={project.id}
              href={`#${project.id}`}
              onClick={(event) => onNavigate(event, project.id)}
              className={`block border-b border-border px-6 py-4 text-sm font-semibold uppercase tracking-widest text-foreground ${group.label === "UX/UI Design" ? "navigation-design-link" : "navigation-link"}`}
            >
              {project.name}
            </a>
          ))}
          {group.label === "Case Studies" &&
            comingSoon.map((name) => (
              <span
                key={name}
                aria-disabled="true"
                className="block cursor-not-allowed border-b border-border px-6 py-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground opacity-60"
              >
                {name}
              </span>
            ))}
        </div>
      ))}
      <a
        href="#about"
        onClick={(event) => onNavigate(event, "about")}
        className="block px-6 py-4 text-xs min-[375px]:text-sm font-semibold uppercase tracking-widest text-primary-text navigation-link"
      >
        About
      </a>
      <a
        href="#contact"
        onClick={(event) => onNavigate(event, "contact")}
        className="block px-6 py-4 text-xs min-[375px]:text-sm font-semibold uppercase tracking-widest text-primary-text navigation-link"
      >
        Contact
      </a>
    </div>
  );
}
