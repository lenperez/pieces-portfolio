import { useEffect } from "react";

/** Distance beyond the screen edge at which project steps start and stop animating. */
const OFFSCREEN_MARGIN_PX = 100;
/** Header height assumed until the real one can be measured. */
const HEADER_HEIGHT_FALLBACK_PX = 76;
/** Below this width the hero layers move at a reduced speed. */
const SMALL_SCREEN_PX = 768;
const SMALL_SCREEN_SPEED = 0.5;
/** Screens scrolled before the hero counts as fully gone. */
const HERO_EXIT_SCREENS = 1.2;
/** The title fades this many times faster than it travels to the header. */
const TITLE_FADE_RATE = 3;
/** Share of the screen a hero text layer fades over when none is specified. */
const DEFAULT_HERO_FADE_SCREENS = 0.5;
/** Share of the screen a project step fades in over. */
const STEP_FADE_IN_SCREENS = 0.35;

interface LayerStyles {
  el: HTMLElement;
  opacity?: string;
  transform?: string;
  willChange: string;
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** The sticky project title bar a step slides under. */
function findTitleBar(step: HTMLElement) {
  return (
    step.closest("section, article")?.parentElement?.querySelector<HTMLElement>(".sticky") ??
    step.closest("section")?.querySelector<HTMLElement>(".sticky") ??
    null
  );
}

/**
 * Scroll effects for the page:
 * - `[data-parallax-hero]` layers move at `data-parallax` speed and fade out.
 * - `[data-fade-scroll]` steps fade in on entry and out beneath their title bar.
 */
export function useParallax() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const heroes = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax-hero]"));
    const steps = Array.from(document.querySelectorAll<HTMLElement>("[data-fade-scroll]"));
    const layers = [...heroes, ...steps];
    const header = document.querySelector("header");
    const titleBars = new Map(steps.map((step) => [step, findTitleBar(step)]));
    const heroOffsets = new Map<HTMLElement, number>();
    const originalHints = new Map(layers.map((el) => [el, el.style.willChange]));
    const originalHint = (el: HTMLElement) => originalHints.get(el) ?? "";
    const releaseHint = (el: HTMLElement) => {
      el.style.willChange = originalHint(el);
    };
    // Heroes are always updated, so a fast jump still clears their opacity.
    const activeSteps = new Set<HTMLElement>();
    let frame = 0;

    const update = () => {
      frame = 0;
      const screenHeight = window.innerHeight;
      const scrollY = window.scrollY;
      const speedFactor = window.innerWidth < SMALL_SCREEN_PX ? SMALL_SCREEN_SPEED : 1;
      const rects = new Map<Element, DOMRect>();
      const measure = (el: Element) => {
        const cached = rects.get(el);
        if (cached) return cached;
        const rect = el.getBoundingClientRect();
        rects.set(el, rect);
        return rect;
      };
      const headerHeight = () => (header && measure(header).height) || HEADER_HEIGHT_FALLBACK_PX;

      const heroStyles = (el: HTMLElement): LayerStyles => {
        if (scrollY > screenHeight * HERO_EXIT_SCREENS) {
          return { el, opacity: "0", willChange: originalHint(el) };
        }
        const speed = Number(el.dataset["parallax"]) * speedFactor;
        const offset = scrollY * speed;
        const fade = el.dataset["parallaxFade"];
        let opacity: number;
        if (fade === "header") {
          // The measured rect still includes the previous frame's translation.
          const initialTop = measure(el).top + scrollY - (heroOffsets.get(el) ?? 0);
          const distance = Math.max(1, initialTop - headerHeight());
          opacity = clamp01(1 - (TITLE_FADE_RATE * scrollY * (1 - speed)) / distance);
        } else {
          const distance = screenHeight * Number(fade || DEFAULT_HERO_FADE_SCREENS);
          opacity = Math.max(0, 1 - scrollY / distance);
        }
        heroOffsets.set(el, offset);
        return {
          el,
          opacity: String(opacity),
          transform: `translate3d(0, ${offset}px, 0)`,
          willChange: "transform, opacity",
        };
      };

      const stepStyles = (el: HTMLElement): LayerStyles | null => {
        const rect = measure(el);
        if (rect.bottom < -OFFSCREEN_MARGIN_PX || rect.top > screenHeight + OFFSCREEN_MARGIN_PX) {
          return null;
        }
        const titleBar = titleBars.get(el);
        const barBottom = titleBar ? measure(titleBar).bottom : headerHeight();
        const fadeIn = clamp01((screenHeight - rect.top) / (screenHeight * STEP_FADE_IN_SCREENS));
        const fadeOut = clamp01((rect.bottom - barBottom) / Math.max(1, rect.height));
        return { el, opacity: String(Math.min(fadeIn, fadeOut)), willChange: "opacity" };
      };

      // Measure every layer before applying any styles; shared title bars are read once.
      const writes = [...heroes.map(heroStyles), ...Array.from(activeSteps, stepStyles)];
      writes.forEach((styles) => {
        if (!styles) return;
        const { el, opacity, transform, willChange } = styles;
        if (el.style.willChange !== willChange) el.style.willChange = willChange;
        if (transform !== undefined) el.style.transform = transform;
        if (opacity !== undefined) el.style.opacity = opacity;
      });
    };

    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries) => {
              entries.forEach(({ target, isIntersecting }) => {
                if (!(target instanceof HTMLElement)) return;
                if (isIntersecting) activeSteps.add(target);
                else {
                  activeSteps.delete(target);
                  releaseHint(target);
                }
              });
              scheduleUpdate();
            },
            { rootMargin: `${OFFSCREEN_MARGIN_PX}px 0px` },
          );
    steps.forEach((step) => {
      if (observer) observer.observe(step);
      else activeSteps.add(step);
    });

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      layers.forEach(releaseHint);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);
}
