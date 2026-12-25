import * as React from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FeatureCardItem {
  title: React.ReactNode;
  description: React.ReactNode;
  /** Makes the whole card a link. */
  href?: string;
  /** Text of the link row at the bottom of the card. */
  linkLabel?: React.ReactNode;
  /** Icon shown in a tile (without media) or next to the link label (with media). */
  icon?: React.ReactNode;
  /** Screenshot, illustration or live preview at the top of the card. */
  media?: React.ReactNode;
  /** Small pill next to the title, e.g. "Soon". */
  badge?: React.ReactNode;
}

export interface FeatureCardsProps extends React.ComponentProps<"div"> {
  items: FeatureCardItem[];
  /** Minimum card width before the grid wraps, in rem. */
  minCardWidth?: number;
}

/** A responsive grid of bordered cards with optional media, an icon, a title, text and a link row. */
export function FeatureCards({ items, minCardWidth = 17, className, style, ...props }: FeatureCardsProps) {
  return (
    <div
      className={cn("grid w-full grid-cols-[repeat(auto-fit,minmax(min(var(--card-min),100%),1fr))] gap-6", className)}
      style={{ "--card-min": `${minCardWidth}rem`, ...style } as React.CSSProperties}
      {...props}
    >
      {items.map((item, i) => {
        const body = (
          <>
            {item.media && (
              <div className="relative m-1.5 mb-0 aspect-[16/9] overflow-hidden rounded-xl border bg-muted/50">
                {item.media}
              </div>
            )}
            <div className="flex flex-1 flex-col p-6">
              {!item.media && item.icon && (
                <span className="mb-5 grid size-11 place-items-center rounded-[10px] border bg-background text-primary-text shadow-xs [&_svg]:size-5">
                  {item.icon}
                </span>
              )}
              <h3 className="flex flex-wrap items-center gap-2 text-lg font-semibold">
                {/* The link covers the card instead of wrapping it, so media can contain links of its own. */}
                {item.href ? (
                  <a href={item.href} className="outline-none after:absolute after:inset-0 after:z-10 after:rounded-2xl">
                    {item.title}
                  </a>
                ) : (
                  item.title
                )}
                {item.badge && (
                  <span className="rounded-full border bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground">
                    {item.badge}
                  </span>
                )}
              </h3>
              <p className="mt-2 text-muted-foreground">{item.description}</p>
              {item.linkLabel && (
                <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold">
                  {item.media && item.icon && <span className="text-primary-text [&_svg]:size-4">{item.icon}</span>}
                  {item.linkLabel}
                  <ChevronRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </span>
              )}
            </div>
          </>
        );
        const cardClass =
          "group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-xs";
        return (
          <div
            key={i}
            className={cn(
              cardClass,
              item.href &&
                "transition-colors hover:border-primary/40 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-ring",
            )}
          >
            {body}
          </div>
        );
      })}
    </div>
  );
}
