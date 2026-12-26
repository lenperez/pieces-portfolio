import { groups } from "@/data/navigation";
import { NavDropdown } from "./NavDropdown";
import { ResumeLink } from "./ResumeLink";
import { ThemeToggle } from "./ThemeToggle";
import type { NavDropdownState } from "@/hooks/use-nav-dropdown";
import type { SectionNavigation } from "@/hooks/use-section-navigation";

interface DesktopNavProps {
  dropdown: NavDropdownState;
  onNavigate: SectionNavigation;
}

export function DesktopNav({ dropdown, onNavigate }: DesktopNavProps) {
  return (
    <div className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-widest text-muted-foreground sm:flex">
      {groups.map((group) => (
        <NavDropdown key={group.label} group={group} dropdown={dropdown} onNavigate={onNavigate} />
      ))}
      <a
        href="#about"
        onClick={(event) => onNavigate(event, "about")}
        className="flex min-h-11 items-center text-primary-text"
      >
        About
      </a>
      <a
        href="#contact"
        onClick={(event) => onNavigate(event, "contact")}
        className="flex min-h-11 items-center text-primary-text"
      >
        Contact
      </a>
      <ResumeLink />
      <ThemeToggle className="-my-2" />
    </div>
  );
}
