type Tokens = Record<string, string>;

export type ColorScheme = {
  id: string;
  name: string;
  /** Colour of the swatch in the preview toolbar. */
  color: string;
  light: Tokens;
  dark: Tokens;
};

type Shade = { primary: string; onPrimary: string; text: string; accent: string; onAccent: string; ring: string };

/** The tokens that carry the brand colour. Everything else stays as it is in globals.css. */
const tokens = (s: Shade): Tokens => ({
  "--primary": s.primary,
  "--primary-foreground": s.onPrimary,
  "--primary-text": s.text,
  "--accent": s.accent,
  "--accent-foreground": s.onAccent,
  "--ring": s.ring,
  "--chart-1": s.primary,
  "--sidebar-primary": s.primary,
  "--sidebar-primary-foreground": s.onPrimary,
  "--sidebar-accent": s.accent,
  "--sidebar-accent-foreground": s.onAccent,
  "--sidebar-ring": s.ring,
});

const white = "oklch(0.99 0 0)";

/** Colour schemes of the component previews. To add one, add an entry. The first is the WerkUI brand in globals.css. */
export const colorSchemes: ColorScheme[] = [
  { id: "blue", name: "Blue", color: "oklch(0.55 0.23 264)", light: {}, dark: {} },
  {
    id: "black",
    name: "Black",
    color: "oklch(0.2 0.01 265)",
    light: tokens({ primary: "oklch(0.2 0.01 265)", onPrimary: white, text: "oklch(0.2 0.01 265)", accent: "oklch(0.94 0.004 265)", onAccent: "oklch(0.2 0.01 265)", ring: "oklch(0.2 0.01 265 / 40%)" }),
    dark: tokens({ primary: "oklch(0.95 0 0)", onPrimary: "oklch(0.18 0.01 265)", text: "oklch(0.95 0 0)", accent: "oklch(0.3 0.01 265)", onAccent: "oklch(0.97 0 0)", ring: "oklch(0.95 0 0 / 40%)" }),
  },
  {
    id: "violet",
    name: "Violet",
    color: "oklch(0.53 0.24 295)",
    light: tokens({ primary: "oklch(0.53 0.24 295)", onPrimary: white, text: "oklch(0.53 0.24 295)", accent: "oklch(0.955 0.025 295)", onAccent: "oklch(0.44 0.2 295)", ring: "oklch(0.53 0.24 295 / 50%)" }),
    dark: tokens({ primary: "oklch(0.56 0.23 295)", onPrimary: white, text: "oklch(0.76 0.14 295)", accent: "oklch(0.29 0.07 295)", onAccent: "oklch(0.92 0.05 295)", ring: "oklch(0.66 0.2 295 / 50%)" }),
  },
  {
    id: "green",
    name: "Green",
    color: "oklch(0.52 0.13 158)",
    light: tokens({ primary: "oklch(0.52 0.13 158)", onPrimary: white, text: "oklch(0.5 0.13 158)", accent: "oklch(0.95 0.03 158)", onAccent: "oklch(0.4 0.1 158)", ring: "oklch(0.52 0.13 158 / 50%)" }),
    dark: tokens({ primary: "oklch(0.53 0.13 158)", onPrimary: white, text: "oklch(0.78 0.15 158)", accent: "oklch(0.28 0.05 158)", onAccent: "oklch(0.92 0.06 158)", ring: "oklch(0.65 0.14 158 / 50%)" }),
  },
];

const block = (selector: string, values: Tokens) =>
  `${selector} {\n${Object.entries(values).map(([name, value]) => `  ${name}: ${value};`).join("\n")}\n}`;

/** Rules for the preview pages, switched by data-scheme on the html element. */
export const schemeCss = colorSchemes
  .filter((s) => Object.keys(s.light).length > 0)
  .map((s) => `${block(`:root[data-scheme="${s.id}"]`, s.light)}\n${block(`.dark[data-scheme="${s.id}"]`, s.dark)}`)
  .join("\n");

/** The same colours as rules for someone's own globals.css. Empty for the WerkUI brand. */
export function schemeTokens(id: string) {
  const s = colorSchemes.find((x) => x.id === id);
  return s && Object.keys(s.light).length > 0 ? `${block(":root", s.light)}\n${block(".dark", s.dark)}` : "";
}
