import { useEffect, useRef, useState } from "react";
import type { NavigationGroup } from "@/types/portfolio";
type DropdownLabel = NavigationGroup["label"];
const CLOSE_DELAY_MS = 150;
export function useNavDropdown() {
  const [openDropdown, setOpenDropdown] = useState<DropdownLabel | null>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  function openDropdownNow(label: DropdownLabel) {
    if (hoverTimer.current !== null) {
      window.clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
    setOpenDropdown(label);
  }
  function closeDropdownSoon() {
    if (hoverTimer.current !== null) window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpenDropdown(null), CLOSE_DELAY_MS);
  }
  useEffect(
    () => () => {
      if (hoverTimer.current !== null) window.clearTimeout(hoverTimer.current);
    },
    [],
  );
  useEffect(() => {
    if (!openDropdown) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest("[data-dropdown]"))
        setOpenDropdown(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        document
          .querySelector<HTMLButtonElement>(`[data-dropdown="${openDropdown}"] > button`)
          ?.focus();
        setOpenDropdown(null);
      }
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [openDropdown]);
  return { openDropdown, setOpenDropdown, openDropdownNow, closeDropdownSoon };
}
export type NavDropdownState = ReturnType<typeof useNavDropdown>;
