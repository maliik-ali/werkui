import Link from "next/link";
import { cacheLife } from "next/cache";
import {
  Blocks,
  BookOpen,
  Bot,
  Briefcase,
  ChartLine,
  ChartNoAxesColumn,
  GalleryVerticalEnd,
  LayoutDashboard,
  LayoutTemplate,
  Palette,
  PenTool,
  Rocket,
  Sparkles,
  Star,
  Terminal,
  Type,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { componentGroups, components } from "@/lib/components-registry";
import { site } from "@/lib/site";
import { templates } from "@/lib/templates";
import { cn } from "@/lib/utils";
import { Navbar, type NavbarLink } from "@/registry/werkui/navbar";
import { ClientLink } from "./client-link";
import { SearchDialog } from "./search-dialog";
import { ThemeToggle } from "./theme-toggle";

async function getStars(): Promise<number | null> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch(`https://api.github.com/repos/${site.githubRepo}`);
    if (!res.ok) return null;
    const data = (await res.json()) as { stargazers_count?: number };
    return typeof data.stargazers_count === "number" ? data.stargazers_count : null;
  } catch {
    return null;
  }
}

const hasAi = componentGroups.some((g) => String(g.category) === "AI");

const nav: NavbarLink[] = [
  {
    label: "Components",
    items: [
      ...(hasAi ? [{ label: "AI", href: "/docs/components#group-AI", description: "Prompts, models and agents", icon: <Sparkles /> }] : []),
      { label: "Sections", href: "/docs/components#group-Sections", description: "Heroes, pricing and FAQs", icon: <LayoutTemplate /> },
      { label: "Dashboard", href: "/docs/components#group-Dashboard", description: "Charts, tables and navigation", icon: <ChartNoAxesColumn /> },
      { label: "Text and motion", href: "/docs/components#group-Text", description: "Headlines and numbers", icon: <Type /> },
      { label: "All components", href: "/docs/components", description: `Browse all ${components.length} with live previews`, icon: <Blocks /> },
    ],
  },
  {
    label: "Templates",
    items: [
      { label: "SaaS landing", href: "/templates/saas-landing", description: "A product page with pricing", icon: <Rocket /> },
      { label: "Agency landing", href: "/templates/agency-landing", description: "A studio page with case studies", icon: <Briefcase /> },
      { label: "Admin dashboard", href: "/templates/admin-dashboard", description: "Metrics, revenue and orders", icon: <LayoutDashboard /> },
      { label: "Analytics dashboard", href: "/templates/analytics-dashboard", description: "Traffic, goals and sources", icon: <ChartLine /> },
      { label: "All templates", href: "/templates", description: `See all ${templates.length} side by side`, icon: <GalleryVerticalEnd /> },
      { label: "Free Figma files", href: "/templates#figma", description: "Open and duplicate", icon: <PenTool /> },
    ],
  },
  {
    label: "Docs",
    items: [
      { label: "Introduction", href: "/docs", description: "What WerkUI is", icon: <BookOpen /> },
      { label: "Installation", href: "/docs/installation", description: "Next.js, Vite or Remix", icon: <Terminal /> },
      { label: "AI agents", href: "/docs/agents", description: "Claude Code, Cursor and Codex", icon: <Bot /> },
      { label: "Foundations", href: "/#foundations", description: "Colour, type, shape and icons", icon: <Palette /> },
    ],
  },
  { label: "Pricing", href: "/pricing" },
];

/** Below this the button says "GitHub" instead of a count. */
const minStars = 25;

const searchItems = [
  { title: "Introduction", description: "What WerkUI is and how to use it", href: "/docs" },
  { title: "Installation", description: "Set up WerkUI in your project", href: "/docs/installation" },
  { title: "AI agents", description: "Use WerkUI with Claude Code, Cursor and other coding agents", href: "/docs/agents" },
  { title: "Foundations", description: "Colour, type, shape, icons and light and dark", href: "/#foundations" },
  { title: "Free Figma files", description: "Dashboard kits and an agency page on Figma Community", href: "/templates#figma" },
  { title: "Templates", description: "Landing pages and dashboards built from WerkUI", href: "/templates" },
  { title: "Pricing", description: "What is free, what comes later, and how WerkUI compares", href: "/pricing" },
  ...templates.map((t) => ({ title: `${t.title} template`, description: t.description, href: `/templates/${t.slug}` })),
  ...components.map((c) => ({ title: c.title, description: c.description, href: `/docs/components/${c.slug}` })),
];

export async function SiteHeader() {
  const stars = await getStars();
  return (
    <Navbar
      className="z-50 border-border bg-background/80 backdrop-blur"
      linkAs={ClientLink}
      links={nav}
      logo={
        <Link href="/" className="flex items-center gap-2 font-medium tracking-tight">
          <span aria-hidden="true" className="grid size-7 place-items-center rounded-md bg-primary text-sm font-medium text-primary-foreground">W</span>
          WerkUI
        </Link>
      }
      actions={
        <Link href="/docs/installation" className={cn(buttonVariants(), "h-9 rounded-full px-4 font-semibold")}>
          Get started
        </Link>
      }
      tools={
        <>
          <SearchDialog items={searchItems} />
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub repository"
            className="flex h-9 items-center gap-1.5 rounded-[10px] md:max-lg:hidden border px-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground sm:px-3"
          >
            <Star className="size-3.5" />
            <span className="hidden sm:inline">{stars === null || stars < minStars ? "GitHub" : stars.toLocaleString("en")}</span>
          </a>
          <ThemeToggle />
        </>
      }
    />
  );
}
