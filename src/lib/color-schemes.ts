type Tokens = Record<string, string>;

export type ColorScheme = {
  id: string;
  name: string;
  /** Main colour in the menu of the preview toolbar. */
  color: string;
  /** Strip in the same menu: neutral, two tints and the main colour. */
  palette: string[];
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

const palette = (hue: number, chroma: number, color: string) => [
  "oklch(0.965 0.003 265)",
  `oklch(0.965 ${chroma / 3} ${hue})`,
  `oklch(0.89 ${chroma} ${hue})`,
  color,
];

const white = "oklch(0.99 0 0)";

/** Colour schemes of the component previews. To add one, add an entry. The first is the WerkUI brand in globals.css. */
export const colorSchemes: ColorScheme[] = [
  { id: "blue", name: "Blue", color: "oklch(0.55 0.23 264)", palette: palette(264, 0.06, "oklch(0.55 0.23 264)"), light: {}, dark: {} },
  {
    id: "black",
    name: "Black",
    color: "oklch(0.2 0.01 265)",
    palette: palette(265, 0.006, "oklch(0.2 0.01 265)"),
    light: tokens({ primary: "oklch(0.2 0.01 265)", onPrimary: white, text: "oklch(0.2 0.01 265)", accent: "oklch(0.94 0.004 265)", onAccent: "oklch(0.2 0.01 265)", ring: "oklch(0.2 0.01 265 / 40%)" }),
    dark: tokens({ primary: "oklch(0.95 0 0)", onPrimary: "oklch(0.18 0.01 265)", text: "oklch(0.95 0 0)", accent: "oklch(0.3 0.01 265)", onAccent: "oklch(0.97 0 0)", ring: "oklch(0.95 0 0 / 40%)" }),
  },
  {
    id: "teal",
    name: "Teal",
    color: "oklch(0.51 0.09 225)",
    palette: palette(225, 0.05, "oklch(0.51 0.09 225)"),
    light: tokens({ primary: "oklch(0.51 0.09 225)", onPrimary: white, text: "oklch(0.51 0.09 225)", accent: "oklch(0.955 0.025 225)", onAccent: "oklch(0.4 0.072 225)", ring: "oklch(0.51 0.09 225 / 50%)" }),
    dark: tokens({ primary: "oklch(0.53 0.09 225)", onPrimary: white, text: "oklch(0.79 0.1 225)", accent: "oklch(0.29 0.027 225)", onAccent: "oklch(0.92 0.05 225)", ring: "oklch(0.66 0.072 225 / 50%)" }),
  },
  {
    id: "rose",
    name: "Rose",
    color: "oklch(0.51 0.2 5)",
    palette: palette(5, 0.05, "oklch(0.51 0.2 5)"),
    light: tokens({ primary: "oklch(0.51 0.2 5)", onPrimary: white, text: "oklch(0.51 0.2 5)", accent: "oklch(0.955 0.025 5)", onAccent: "oklch(0.4 0.16 5)", ring: "oklch(0.51 0.2 5 / 50%)" }),
    dark: tokens({ primary: "oklch(0.54 0.2 5)", onPrimary: white, text: "oklch(0.77 0.13 5)", accent: "oklch(0.29 0.06 5)", onAccent: "oklch(0.92 0.05 5)", ring: "oklch(0.66 0.16 5 / 50%)" }),
  },
  {
    id: "indigo",
    name: "Indigo",
    color: "oklch(0.46 0.24 280)",
    palette: palette(280, 0.05, "oklch(0.46 0.24 280)"),
    light: tokens({ primary: "oklch(0.46 0.24 280)", onPrimary: white, text: "oklch(0.46 0.24 280)", accent: "oklch(0.955 0.025 280)", onAccent: "oklch(0.4 0.192 280)", ring: "oklch(0.46 0.24 280 / 50%)" }),
    dark: tokens({ primary: "oklch(0.53 0.22 280)", onPrimary: white, text: "oklch(0.77 0.12 280)", accent: "oklch(0.29 0.072 280)", onAccent: "oklch(0.92 0.05 280)", ring: "oklch(0.66 0.192 280 / 50%)" }),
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
