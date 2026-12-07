import { useEffect } from "react";

const MAX = 40;

export function useParallax() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax], [data-fade-scroll]"));
    const originalHints = new Map(elements.map((el) => [el, el.style.willChange]));
    const releaseHint = (el: HTMLElement) => {
      el.style.willChange = originalHints.get(el) ?? "";
    };
    // Keep the three hero layers active so a fast jump still clears their opacity.
    const heroes = elements.filter((el) => el.dataset["parallaxHero"] !== undefined);
    const active = new Set<HTMLElement>();
    const targets = new Map<Element, HTMLElement[]>();
    const header = document.querySelector("header");
    const bars = new Map<HTMLElement, HTMLElement | null>();
    const heroOffsets = new Map<HTMLElement, number>();
    elements.forEach((el) => {
      if (el.dataset["parallaxHero"] !== undefined) return;
      if (el.dataset["fadeScroll"] !== undefined) {
        bars.set(el, el.closest("section, article")?.parentElement?.querySelector<HTMLElement>(".sticky") ?? el.closest("section")?.querySelector<HTMLElement>(".sticky") ?? null);
      }
      const target = el.dataset["fadeScroll"] !== undefined ? el : el.parentElement;
      if (!target) return;
      const group = targets.get(target) ?? [];
      group.push(el);
      targets.set(target, group);
    });
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const factor = window.innerWidth < 768 ? 0.5 : 1;
      const scrollY = window.scrollY;
      const rects = new Map<Element, DOMRect>();
      const measure = (el: Element) => {
        const cached = rects.get(el);
        if (cached) return cached;
        const rect = el.getBoundingClientRect();
        rects.set(el, rect);
        return rect;
      };
      const headerHeight = () => header ? measure(header).height || 76 : 76;
      const writes: { el: HTMLElement; opacity?: string; transform?: string; willChange: string }[] = [];
      // Measure every active layer before applying any styles; shared bars are read once.
      [...heroes, ...active].forEach((el) => {
        const speed = Number(el.dataset["parallax"]) * factor;
        if (el.dataset["parallaxHero"] !== undefined) {
          const y = scrollY;
          if (y > vh * 1.2) {
            writes.push({ el, opacity: "0", willChange: originalHints.get(el) ?? "" });
            return;
          }
          const offset = y * speed;
          const transform = `translate3d(0, ${offset}px, 0)`;
          const fadeAttr = el.dataset["parallaxFade"];
          if (fadeAttr === "header") {
            const headerH = headerHeight();
            const r = measure(el);
            // The measured rect still includes the previous frame's translation.
            const initialTop = r.top + y - (heroOffsets.get(el) ?? 0);
            const span = Math.max(1, initialTop - headerH);
            writes.push({ el, transform, opacity: String(Math.max(0, Math.min(1, 1 - 3 * y * (1 - speed) / span))), willChange: "transform, opacity" });
          } else {
            const fadeSpan = vh * Number(fadeAttr || 0.5);
            writes.push({ el, transform, opacity: String(Math.max(0, 1 - y / fadeSpan)), willChange: "transform, opacity" });
          }
          heroOffsets.set(el, offset);
          return;
        }
        if (el.dataset["fadeScroll"] !== undefined) {
          const r = measure(el);
          if (r.bottom < -100 || r.top > vh + 100) return;
          const fadeIn = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.35)));
          const bar = bars.get(el);
          const barBottom = bar ? measure(bar).bottom : headerHeight();
          const fadeOut = Math.min(1, Math.max(0, (r.bottom - barBottom) / Math.max(1, r.height)));
          writes.push({ el, opacity: String(Math.min(fadeIn, fadeOut)), willChange: "opacity" });
          return;
        }
        const parent = el.parentElement;
        if (!parent) return;
        const r = measure(parent);
        if (r.bottom < -100 || r.top > vh + 100) return;
        const offset = (r.top + r.height / 2 - vh / 2) * speed;
        const y = Math.max(-MAX, Math.min(MAX, offset));
        writes.push({ el, transform: `translate3d(0, ${y}px, 0)`, willChange: "transform" });
      });
      writes.forEach(({ el, opacity, transform, willChange }) => {
        if (el.style.willChange !== willChange) el.style.willChange = willChange;
        if (transform !== undefined) el.style.transform = transform;
        if (opacity !== undefined) el.style.opacity = opacity;
      });
    };
    const on = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        targets.get(entry.target)?.forEach((el) => {
          if (entry.isIntersecting) active.add(el);
          else {
            active.delete(el);
            releaseHint(el);
          }
        });
      });
      on();
    }, { rootMargin: "100px 0px" });
    targets.forEach((group, target) => {
      if (observer) observer.observe(target);
      else group.forEach((el) => active.add(el));
    });
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      elements.forEach(releaseHint);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
}
