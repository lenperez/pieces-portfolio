export function resolveTheme(stored: string | null, systemDark: boolean): "dark" | "light" {
  if (stored === "dark" || stored === "light") return stored;
  return systemDark ? "dark" : "light";
}
