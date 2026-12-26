import { components } from "@/lib/components-registry";
import { templates } from "@/lib/templates";

/** Month the facts below were last read on each library's own pages. Check them again before changing it. */
export const comparedOn = "December 2026";

export const libraries = [
  { key: "werkui", name: "WerkUI" },
  { key: "untitled", name: "Untitled UI" },
  { key: "heroui", name: "HeroUI" },
  { key: "magic", name: "Magic UI" },
  { key: "kokonut", name: "Kokonut UI" },
] as const;

export type LibraryKey = (typeof libraries)[number]["key"];

/** "yes" and "no" set the icon. Leave the status out for a plain fact such as a price. */
export type CompareCell = { text: string; status?: "yes" | "no" };
export type CompareRow = { feature: string } & Record<LibraryKey, CompareCell>;

const yes = (text: string): CompareCell => ({ text, status: "yes" });
const no = (text: string): CompareCell => ({ text, status: "no" });
const fact = (text: string): CompareCell => ({ text });

export const compareRows: CompareRow[] = [
  {
    feature: "Landing page sections, free",
    werkui: yes("Heroes, pricing, FAQ and more"),
    untitled: no("In PRO"),
    heroui: no("Not listed"),
    magic: no("In Pro. Free set is effects"),
    kokonut: no("One hero, sections in Pro"),
  },
  {
    feature: "Dashboard parts, free",
    werkui: yes("Charts, tables, sidebar"),
    untitled: yes("Charts, tables, sidebar"),
    heroui: yes("Table, no charts listed"),
    magic: no("Not listed"),
    kokonut: yes("Cards, no tables listed"),
  },
  {
    feature: "AI components, free",
    werkui: yes(`${components.filter((c) => c.category === "AI").length} so far`),
    untitled: no("Not listed"),
    heroui: no("In Pro"),
    magic: no("Not listed"),
    kokonut: yes("40+"),
  },
  {
    feature: "Figma library",
    werkui: no("Not public yet"),
    untitled: yes("Free and PRO"),
    heroui: yes("Free and Pro"),
    magic: no("Not listed"),
    kokonut: no("Not listed"),
  },
  {
    feature: "Works with AI agents",
    werkui: yes("shadcn MCP, llms.txt"),
    untitled: yes("Own MCP, llms.txt"),
    heroui: yes("Own MCP, skills, llms.txt"),
    magic: yes("Own MCP, llms.txt"),
    kokonut: yes("Own MCP, skill, llms.txt"),
  },
  {
    feature: "Full pages",
    werkui: yes(`${templates.length} previews, public source`),
    untitled: yes("250+ examples in PRO"),
    heroui: yes("In Pro"),
    magic: yes("9+ in Pro"),
    kokonut: yes("7 templates in Pro"),
  },
  {
    feature: "Free code license",
    werkui: fact("MIT"),
    untitled: fact("MIT"),
    heroui: fact("Apache 2.0"),
    magic: fact("MIT"),
    kokonut: fact("MIT"),
  },
  {
    feature: "Paid version, one person",
    werkui: fact("$149 planned, not on sale yet"),
    untitled: fact("Figma $129, React $349"),
    heroui: fact("From $299"),
    magic: fact("$199"),
    kokonut: fact("$119"),
  },
];

export const compareSources = [
  { label: "Untitled UI", href: "https://www.untitledui.com/pricing" },
  { label: "HeroUI Pro", href: "https://heroui.pro" },
  { label: "Magic UI Pro", href: "https://pro.magicui.design" },
  { label: "Kokonut UI Pro", href: "https://kokonutui.pro/pricing" },
];
