import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";
import { SiteLogo } from "./SiteLogo";
import { ResumeLink } from "./ResumeLink";
import { ThemeToggle } from "./ThemeToggle";
import { useNavDropdown } from "@/hooks/use-nav-dropdown";
import { useHeaderHeight } from "@/hooks/use-header-height";
import { useSectionNavigation } from "@/hooks/use-section-navigation";

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const dropdown = useNavDropdown();
  useHeaderHeight(headerRef);
  const onNavigate = useSectionNavigation(headerRef, () => {
    setMenu(false);
    dropdown.setOpenDropdown(null);
  });
  useEffect(() => {
    if (!menu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(false);
        mobileMenuRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 4);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      ref={headerRef}
      className={`fade-rise sticky top-0 z-30 border-t-4 border-primary bg-background/90 backdrop-blur transition-shadow duration-300 ${scrolled ? "shadow-lg" : ""}`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-3 py-4 min-[375px]:px-6"
      >
        <SiteLogo />
        <DesktopNav dropdown={dropdown} onNavigate={onNavigate} />
        <div className="flex items-center gap-1 sm:hidden">
          <ResumeLink mobile />
          <ThemeToggle />
          <Button
            variant="ghost"
            ref={mobileMenuRef}
            type="button"
            aria-controls="mobile-navigation"
            onClick={() => setMenu(!menu)}
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            className="-mr-2 flex min-h-11 min-w-11 items-center justify-center p-2 text-primary-text sm:hidden"
          >
            {menu ? (
              <X aria-hidden="true" className="h-6 w-6" />
            ) : (
              <Menu aria-hidden="true" className="h-6 w-6" />
            )}
          </Button>
        </div>
      </nav>
      {menu && <MobileNav onNavigate={onNavigate} />}
    </header>
  );
}
