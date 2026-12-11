import registry from "../../registry.json";
import type { ThemeOption } from "@/registry/werkui/theme-switcher";

type ThemeItem = { name: string; type: string; title?: string; cssVars?: { light?: Record<string, string>; dark?: Record<string, string> } };

/** Brand themes from registry.json, plus the site's own theme first. Used by the preview theme switcher. */
export const previewThemes: ThemeOption[] = [
  { value: "werkui", label: "WerkUI", swatch: "var(--primary)" },
  ...(registry.items as ThemeItem[])
    .filter((item) => item.type === "registry:theme")
    .map((item) => ({
      value: item.name,
      label: (item.title ?? item.name).replace(/ theme$/, ""),
      light: item.cssVars?.light,
      dark: item.cssVars?.dark,
    })),
];
