import { renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useParallax } from "@/hooks/use-parallax";

afterEach(() => {
  document.body.innerHTML = "";
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function setupObserver() {
  let notify: IntersectionObserverCallback | undefined;
  let scheduled: FrameRequestCallback | undefined;
  const observe = vi.fn();
  const disconnect = vi.fn();
  const construct = vi.fn();
  class Observer {
    constructor(callback: IntersectionObserverCallback, options: IntersectionObserverInit) {
      notify = callback;
      construct(options);
    }
    observe = observe;
    disconnect = disconnect;
  }
  vi.stubGlobal("IntersectionObserver", Observer);
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    scheduled = callback;
    return 1;
  });
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
  vi.stubGlobal("innerHeight", 852);
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  return {
    observe,
    disconnect,
    construct,
    intersect(target: Element, isIntersecting: boolean) {
      notify?.(
        [{ target, isIntersecting } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      );
      scheduled?.(0);
      scheduled = undefined;
    },
    scroll() {
      window.dispatchEvent(new Event("scroll"));
      scheduled?.(0);
      scheduled = undefined;
    },
  };
}

it("measures only near-screen project steps, stops on exit, and resumes on reentry", () => {
  const observer = setupObserver();
  document.body.innerHTML =
    "<article data-fade-scroll></article><article data-fade-scroll></article>";
  const first = document.querySelector("article");
  const second = document.querySelectorAll("article")[1];
  if (!first || !second) throw new Error("Missing test steps");
  const firstRead = vi
    .spyOn(first, "getBoundingClientRect")
    .mockReturnValue({ top: 200, bottom: 440, height: 240 } as DOMRect);
  const secondRead = vi.spyOn(second, "getBoundingClientRect");
  const { unmount } = renderHook(() => useParallax());
  expect(observer.construct).toHaveBeenCalledWith({ rootMargin: "100px 0px" });
  expect(observer.observe).toHaveBeenCalledTimes(2);
  expect(firstRead).not.toHaveBeenCalled();
  expect(first.style.willChange).toBe("");
  observer.intersect(first, true);
  expect(first.style.willChange).toBe("opacity");
  expect(second.style.willChange).toBe("");
  expect(firstRead).toHaveBeenCalledTimes(1);
  observer.scroll();
  expect(firstRead).toHaveBeenCalledTimes(2);
  expect(secondRead).not.toHaveBeenCalled();
  observer.intersect(first, false);
  expect(first.style.willChange).toBe("");
  observer.scroll();
  expect(firstRead).toHaveBeenCalledTimes(2);
  observer.intersect(first, true);
  expect(firstRead).toHaveBeenCalledTimes(3);
  expect(first.style.willChange).toBe("opacity");
  unmount();
  expect(first.style.willChange).toBe("");
  expect(observer.disconnect).toHaveBeenCalledOnce();
});

it("does not observe or calculate project motion when reduced motion is requested", () => {
  const observer = setupObserver();
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  document.body.innerHTML = "<article data-fade-scroll></article>";
  const step = document.querySelector("article");
  if (!step) throw new Error("Missing test step");
  const read = vi.spyOn(step, "getBoundingClientRect");
  const { unmount } = renderHook(() => useParallax());
  observer.scroll();
  expect(observer.construct).not.toHaveBeenCalled();
  expect(read).not.toHaveBeenCalled();
  expect(step.style.willChange).toBe("");
  unmount();
});

it("releases hero rendering hints after a fast jump and restores existing hints on cleanup", () => {
  const observer = setupObserver();
  vi.stubGlobal("scrollY", 0);
  document.body.innerHTML =
    '<div data-parallax="-0.25" data-parallax-hero data-parallax-fade="0.5" style="will-change: contents"></div>';
  const hero = document.querySelector("div");
  if (!hero) throw new Error("Missing test hero");
  const { unmount } = renderHook(() => useParallax());
  expect(hero.style.willChange).toBe("transform, opacity");
  vi.stubGlobal("scrollY", 2000);
  observer.scroll();
  expect(hero.style.opacity).toBe("0");
  expect(hero.style.willChange).toBe("contents");
  vi.stubGlobal("scrollY", 0);
  observer.scroll();
  expect(hero.style.willChange).toBe("transform, opacity");
  unmount();
  expect(hero.style.willChange).toBe("contents");
});
