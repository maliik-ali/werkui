"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { GradientPanel, type GradientTone } from "@/components/ui/gradient-panel";
import { cn } from "@/lib/utils";

export interface TemplateItem {
  title: string;
  /** Used by the category filter and shown under the title. */
  category: string;
  href: string;
  /** Screenshot of the template, usually an image taller than the card. It pans to the far end on hover. */
  preview: React.ReactNode;
  /** Highlighted word before the category, e.g. "Free" or "$49". */
  label?: React.ReactNode;
  /** Small text on the right, e.g. the platform or the number of components. */
  meta?: React.ReactNode;
  /** Backdrop behind the screenshot. */
  tone?: GradientTone;
}

export interface TemplateGalleryProps extends React.ComponentProps<"div"> {
  items: TemplateItem[];
  /** Show the search field and the category filter. */
  filters?: boolean;
  /** Heading element of the card titles. */
  titleAs?: "h2" | "h3";
}

/** Template cards on a lined grid, with search, a category filter and screenshots that scroll on hover. */
export function TemplateGallery({ items, filters = true, titleAs: Title = "h3", className, ...props }: TemplateGalleryProps) {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<string | null>(null);
  const categories = [...new Set(items.map((item) => item.category))];
  const needle = query.trim().toLowerCase();
  const visible = items.filter(
    (item) =>
      (!category || item.category === category) &&
      (!needle || `${item.title} ${item.category}`.toLowerCase().includes(needle)),
  );

  return (
    <div className={cn("w-full", className)} {...props}>
      {filters && (
        <div className="flex flex-col gap-3 border-b p-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-xs">
            <Search aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search templates"
              placeholder="Search templates"
              className="h-11 w-full rounded-full border bg-card pl-10 pr-4 text-sm placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            />
          </div>
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {[null, ...categories].map((c) => (
              <button
                key={c ?? "all"}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={cn(
                  "h-11 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  category === c
                    ? "border-primary bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground hover:text-foreground",
                )}
              >
                {c ?? "All"}
              </button>
            ))}
          </div>
          <p role="status" className="sr-only">
            {visible.length} {visible.length === 1 ? "template" : "templates"} shown
          </p>
        </div>
      )}
      {visible.length > 0 ? (
        <div className="overflow-hidden">
          <ul className="-mb-px -mr-px grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((item) => (
              <li
                key={item.href}
                className="group relative flex min-w-0 flex-col border-b border-r p-4 transition-colors focus-within:bg-card hover:bg-card"
              >
                <GradientPanel tone={item.tone ?? "sky"} className="aspect-[4/5] rounded-2xl px-5 pt-5 sm:px-6 sm:pt-6">
                  <div className="size-full overflow-hidden rounded-t-xl border border-b-0 bg-background shadow-2xl shadow-black/20 [&_img]:size-full [&_img]:object-cover [&_img]:object-[0%_0%] [&_img]:transition-[object-position] [&_img]:duration-[3s] [&_img]:ease-in-out group-focus-within:[&_img]:object-[100%_100%] group-hover:[&_img]:object-[100%_100%] motion-reduce:[&_img]:transition-none">
                    {item.preview}
                  </div>
                </GradientPanel>
                <div className="flex items-end justify-between gap-4 px-1 pb-1 pt-5">
                  <div className="min-w-0">
                    <Title className="text-xl font-semibold tracking-tight">
                      <a
                        href={item.href}
                        className="outline-none after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring"
                      >
                        {item.title}
                      </a>
                    </Title>
                    <p className="mt-1 flex flex-wrap gap-x-2 text-sm text-muted-foreground">
                      {item.label && <span className="font-medium text-primary-text">{item.label}</span>}
                      {item.category}
                    </p>
                  </div>
                  {item.meta && <p className="shrink-0 text-sm text-muted-foreground">{item.meta}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 px-6 py-24 text-center">
          <p className="text-muted-foreground">No template matches your search.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory(null);
            }}
            className="h-11 rounded-full border bg-card px-5 text-sm font-medium transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            Show all templates
          </button>
        </div>
      )}
    </div>
  );
}
