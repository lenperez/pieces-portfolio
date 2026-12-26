import { renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useParallax } from "@/hooks/use-parallax";

afterEach(() => {
  document.body.innerHTML = "";
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it("reads all active steps before writing opacity and measures their shared bar once per frame", () => {
  vi.stubGlobal("IntersectionObserver", undefined);
  document.body.innerHTML =
    '<section><div class="sticky"></div><div><article data-fade-scroll></article><article data-fade-scroll></article></div></section>';
  const bar = document.querySelector(".sticky");
  const steps = Array.from(document.querySelectorAll("article"));
  if (!bar || steps.length !== 2) throw new Error("Missing test project");
  const events: string[] = [];
  const barRead = vi.spyOn(bar, "getBoundingClientRect").mockImplementation(() => {
    events.push("read");
    return { bottom: 100 } as DOMRect;
  });
  steps.forEach((step) => {
    vi.spyOn(step, "getBoundingClientRect").mockImplementation(() => {
      events.push("read");
      return { top: 0, bottom: 200, height: 200 } as DOMRect;
    });
    vi.spyOn(step.style, "opacity", "set").mockImplementation(() => {
      events.push("write");
    });
  });
  const { unmount } = renderHook(() => useParallax());
  expect(barRead).toHaveBeenCalledOnce();
  expect(events).toEqual(["read", "read", "read", "write", "write"]);
  unmount();
});

it("preserves hero fade timing by subtracting the previous translation, not the next one", () => {
  vi.stubGlobal("innerWidth", 1280);
  vi.stubGlobal("innerHeight", 1800);
  vi.stubGlobal("scrollY", 0);
  let scheduled: FrameRequestCallback | undefined;
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    scheduled = callback;
    return 1;
  });
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
  document.body.innerHTML =
    '<header></header><h1 data-parallax="-1" data-parallax-hero data-parallax-fade="header"></h1>';
  const header = document.querySelector("header");
  const hero = document.querySelector("h1");
  if (!header || !hero) throw new Error("Missing test hero");
  vi.spyOn(header, "getBoundingClientRect").mockReturnValue({ height: 100 } as DOMRect);
  vi.spyOn(hero, "getBoundingClientRect").mockImplementation(() => {
    const previousOffset = Number(hero.style.transform.match(/, (-?[\d.]+)px/)?.[1] ?? 0);
    return { top: 700 - window.scrollY + previousOffset } as DOMRect;
  });
  const { unmount } = renderHook(() => useParallax());
  for (const [scroll, opacity] of [
    [25, 0.75],
    [50, 0.5],
    [100, 0],
    [0, 1],
  ]) {
    vi.stubGlobal("scrollY", scroll);
    window.dispatchEvent(new Event("scroll"));
    scheduled?.(0);
    expect(Number(hero.style.opacity)).toBe(opacity);
  }
  unmount();
});
