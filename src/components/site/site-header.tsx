import Link from "next/link";
import { cacheLife } from "next/cache";
import { Star } from "lucide-react";
import { components } from "@/lib/components-registry";
import { site } from "@/lib/site";
import { templates } from "@/lib/templates";
import { Navbar } from "@/registry/werkui/navbar";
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

const nav = [
  { href: "/#foundations", label: "Foundations" },
  { href: "/docs/components", label: "Components" },
  { href: "/templates", label: "Templates" },
  { href: "/docs", label: "Docs" },
];

/** Below this the button says "GitHub" instead of a count. */
const minStars = 25;

const searchItems = [
  { title: "Introduction", description: "What WerkUI is and how to use it", href: "/docs" },
  { title: "Installation", description: "Set up WerkUI in your project", href: "/docs/installation" },
  { title: "AI agents", description: "Use WerkUI with Claude Code, Cursor and other coding agents", href: "/docs/agents" },
  { title: "Foundations", description: "Colour, type, shape, icons and light and dark", href: "/#foundations" },
  { title: "Templates", description: "Landing pages and dashboards built from WerkUI", href: "/templates" },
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
      tools={
        <>
          <SearchDialog items={searchItems} />
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub repository"
            className="flex h-9 items-center gap-1.5 rounded-[10px] border px-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground sm:px-3"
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
