import { useEffect } from "react";

const MAX = 40;

export function useParallax() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax], [data-fade-scroll]"));
    // Keep the three hero layers active so a fast jump still clears their opacity.
    const heroes = elements.filter((el) => el.dataset["parallaxHero"] !== undefined);
    const active = new Set<HTMLElement>();
    const targets = new Map<Element, HTMLElement[]>();
    elements.forEach((el) => {
      if (el.dataset["parallaxHero"] !== undefined) return;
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
      [...heroes, ...active].forEach((el) => {
        const speed = Number(el.dataset["parallax"]) * factor;
        if (el.dataset["parallaxHero"] !== undefined) {
          const y = window.scrollY;
          if (y > vh * 1.2) {
            el.style.opacity = "0";
            return;
          }
          el.style.transform = `translate3d(0, ${y * speed}px, 0)`;
          const fadeAttr = el.dataset["parallaxFade"];
          if (fadeAttr === "header") {
            const headerH = document.querySelector("header")?.getBoundingClientRect().height || 76;
            const r = el.getBoundingClientRect();
            const initialTop = r.top + y - y * speed;
            const span = Math.max(1, initialTop - headerH);
            el.style.opacity = String(Math.max(0, Math.min(1, 1 - 3 * y * (1 - speed) / span)));
          } else {
            const fadeSpan = vh * Number(fadeAttr || 0.5);
            el.style.opacity = String(Math.max(0, 1 - y / fadeSpan));
          }
          return;
        }
        if (el.dataset["fadeScroll"] !== undefined) {
          const r = el.getBoundingClientRect();
          if (r.bottom < -100 || r.top > vh + 100) return;
          const fadeIn = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.35)));
          const bar = el.closest("section, article")?.parentElement?.querySelector<HTMLElement>(".sticky") ?? el.closest("section")?.querySelector<HTMLElement>(".sticky");
          const barBottom = bar ? bar.getBoundingClientRect().bottom : (document.querySelector("header")?.getBoundingClientRect().height || 76);
          const fadeOut = Math.min(1, Math.max(0, (r.bottom - barBottom) / Math.max(1, r.height)));
          el.style.opacity = String(Math.min(fadeIn, fadeOut));
          return;
        }
        const parent = el.parentElement;
        if (!parent) return;
        const r = parent.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const offset = (r.top + r.height / 2 - vh / 2) * speed;
        const y = Math.max(-MAX, Math.min(MAX, offset));
        el.style.transform = `translate3d(0, ${y}px, 0)`;
      });
    };
    const on = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        targets.get(entry.target)?.forEach((el) => {
          if (entry.isIntersecting) active.add(el);
          else active.delete(el);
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
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
}
