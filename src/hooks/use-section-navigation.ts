import { flushSync } from "react-dom";
import type { MouseEvent, RefObject } from "react";
export type SectionNavigation = (event: MouseEvent<HTMLAnchorElement>, id: string) => void;
export function useSectionNavigation(
  headerRef: RefObject<HTMLElement | null>,
  closeMenus: () => void,
): SectionNavigation {
  function navigateToSection(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    flushSync(() => {
      closeMenus();
    });
    const header = headerRef.current;
    const project = document.getElementById(id);
    if (!header || !project) return;
    header.parentElement?.style.setProperty(
      "--header-height",
      `${header.getBoundingClientRect().height}px`,
    );
    window.history.pushState(null, "", `#${id}`);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.scrollTo({
          top:
            window.scrollY +
            project.getBoundingClientRect().top -
            header.getBoundingClientRect().height,
          behavior: "instant",
        });
        const heading = project.querySelector<HTMLElement>("h2");
        heading?.focus({ preventScroll: true });
      });
    });
  }
  return navigateToSection;
}
