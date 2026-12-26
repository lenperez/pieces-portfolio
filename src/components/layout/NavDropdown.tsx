import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { comingSoon, navigationPanelId } from "@/data/navigation";
import type { NavigationGroup } from "@/types/portfolio";
import type { NavDropdownState } from "@/hooks/use-nav-dropdown";
import type { SectionNavigation } from "@/hooks/use-section-navigation";

interface NavDropdownProps {
  group: NavigationGroup;
  dropdown: NavDropdownState;
  onNavigate: SectionNavigation;
}

export function NavDropdown({
  group,
  dropdown: { openDropdown, setOpenDropdown, openDropdownNow, closeDropdownSoon },
  onNavigate,
}: NavDropdownProps) {
  return (
    <div
      data-dropdown={group.label}
      className="group relative"
      onMouseEnter={() => openDropdownNow(group.label)}
      onMouseLeave={closeDropdownSoon}
      onFocus={() => openDropdownNow(group.label)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget instanceof Node ? e.relatedTarget : null))
          closeDropdownSoon();
      }}
    >
      <Button
        variant="ghost"
        type="button"
        aria-controls={navigationPanelId(group.label)}
        aria-expanded={openDropdown === group.label}
        onClick={() => setOpenDropdown(openDropdown === group.label ? null : group.label)}
        className={`min-h-11 h-auto px-0 text-xs font-semibold hover:bg-transparent flex items-center gap-1 py-2 uppercase tracking-widest transition-colors ${group.label === "UX/UI Design" ? "hover:text-ui-title-text" : "hover:text-primary-text"} ${openDropdown === group.label ? (group.label === "UX/UI Design" ? "text-ui-title-text" : "text-primary-text") : ""}`}
      >
        {group.label}{" "}
        <ChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 transition-transform ${openDropdown === group.label ? "rotate-180" : ""}`}
        />
      </Button>
      <div
        id={navigationPanelId(group.label)}
        className={`absolute top-full min-w-56 border-t-2 border-primary bg-background shadow-lg transition-opacity ${openDropdown === group.label ? "visible opacity-100" : "invisible opacity-0"} ${group.label === "UX/UI Design" ? "left-0" : "right-0"}`}
      >
        {group.items.map((project) => (
          <a
            key={project.id}
            href={`#${project.id}`}
            onClick={(event) => onNavigate(event, project.id)}
            className={`block border-b border-border px-5 py-3 text-foreground transition-colors ${group.label === "UX/UI Design" ? "navigation-design-link" : "navigation-link"}`}
          >
            {project.name}
          </a>
        ))}
        {group.label === "Case Studies" &&
          comingSoon.map((name) => (
            <span
              key={name}
              aria-disabled="true"
              className="block cursor-not-allowed border-b border-border px-5 py-3 text-muted-foreground opacity-60"
            >
              {name.includes("(Customer Details)") ? (
                <>
                  {name.replace(" (Customer Details)", "")}
                  <br />
                  (Customer Details)
                </>
              ) : (
                name
              )}
            </span>
          ))}
      </div>
    </div>
  );
}
