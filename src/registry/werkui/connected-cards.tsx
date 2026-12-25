"use client";

import * as React from "react";
import { CardBridge } from "@/components/ui/card-bridge";
import { GradientPanel, type GradientTone } from "@/components/ui/gradient-panel";
import { cn } from "@/lib/utils";

export interface ConnectedCard {
  title: string;
  description: React.ReactNode;
  /** Short steps shown while the card is open. */
  points?: { icon: React.ReactNode; label: React.ReactNode }[];
  /** Small piece of UI shown at the bottom while the card is open. It is a picture and can't be focused. */
  media?: React.ReactNode;
  tone?: GradientTone;
}

export interface ConnectedCardsProps extends React.ComponentProps<"div"> {
  items: ConnectedCard[];
  /** Index of the card that starts open. */
  defaultOpen?: number;
}

const accents = ["var(--chart-1)", "var(--chart-5)", "var(--chart-2)"];
const patterns = ["var(--chart-1)", "var(--chart-4)", "var(--chart-5)", "var(--chart-2)", "var(--chart-3)"];

/**
 * The steps of a process as cards joined by small bridges. One card is open at a time and shows its
 * points and a visual. Hover, tap or focus opens another. The cards stack on small screens.
 */
export function ConnectedCards({ items, defaultOpen = 0, className, ...props }: ConnectedCardsProps) {
  const [active, setActive] = React.useState(defaultOpen);
  const id = React.useId();

  return (
    <div className={cn("@container w-full", className)} {...props}>
      <ol className="flex flex-col gap-6 drop-shadow-[0_16px_32px_color-mix(in_oklch,var(--foreground)_8%,transparent)] @4xl:h-[37rem] @4xl:flex-row dark:drop-shadow-none">
      {items.map((item, i) => {
        const open = i === active;
        return (
          <li
            key={item.title}
            // Move, not enter: the cards resize under a resting pointer, which would fire enter again.
            onPointerMove={(e) => e.pointerType === "mouse" && setActive(i)}
            className={cn(
              "relative min-w-0 transition-[flex-grow] duration-500 ease-out motion-reduce:transition-none @4xl:basis-0",
              open ? "@4xl:grow-[1.65]" : "@4xl:grow",
            )}
          >
            {i > 0 && (
              <>
                <CardBridge className="absolute right-full top-14 hidden @4xl:block" />
                <CardBridge orientation="vertical" className="absolute bottom-full left-1/2 -translate-x-1/2 @4xl:hidden" />
              </>
            )}
            <div className="relative isolate flex h-full flex-col overflow-hidden rounded-[2rem] bg-card text-card-foreground">
              {item.media && (
                <GradientPanel
                  aria-hidden
                  tone={item.tone ?? "sky"}
                  className={cn(
                    "absolute inset-x-2 bottom-2 -z-10 h-80 rounded-[1.6rem] transition-opacity @4xl:inset-x-0 @4xl:bottom-0 @4xl:rounded-none duration-500 [mask-image:linear-gradient(to_bottom,transparent,black_45%)] motion-reduce:transition-none",
                    open ? "opacity-100" : "opacity-0",
                  )}
                />
              )}
              <div
                aria-hidden
                className={cn(
                  "absolute inset-x-0 bottom-0 -z-10 hidden h-80 transition-opacity duration-500 motion-reduce:transition-none @4xl:block",
                  open ? "opacity-0" : "opacity-100",
                )}
              >
                {[0, 1, 2, 3].map((ring) => (
                  <span
                    key={ring}
                    className="absolute -bottom-px -right-px rounded-tl-[4rem] border-l border-t"
                    style={{
                      width: `${92 - ring * 22}%`,
                      height: `${100 - ring * 24}%`,
                      background: `color-mix(in oklch, ${patterns[i % patterns.length]} 6%, transparent)`,
                      borderColor: `color-mix(in oklch, ${patterns[i % patterns.length]} 22%, transparent)`,
                    }}
                  />
                ))}
              </div>

              <div className="p-6 @4xl:p-7 @4xl:pb-0">
                <h3 className="text-2xl font-semibold tracking-tight">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`${id}-${i}`}
                    onClick={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="text-left outline-none after:absolute after:inset-0 after:z-10 after:rounded-[2rem] focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring"
                  >
                    {item.title}
                  </button>
                </h3>
                <p className="mt-2 text-pretty text-muted-foreground">{item.description}</p>
              </div>

              <div
                id={`${id}-${i}`}
                inert={!open}
                className={cn(
                  "grid min-h-0 transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none @4xl:flex-1 @4xl:grid-rows-[1fr] @4xl:duration-300",
                  open ? "grid-rows-[1fr] opacity-100 @4xl:delay-150" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="flex min-h-0 flex-col overflow-hidden">
                  {item.points && (
                    <ul className="px-6 @4xl:px-7 @4xl:pt-5">
                      {item.points.map((point, p) => (
                        <li key={p} className="relative flex items-center gap-3 pb-4 text-sm">
                          {p < item.points!.length - 1 && (
                            <span aria-hidden className="absolute left-3.5 top-7 h-4 w-px bg-border" />
                          )}
                          <span
                            aria-hidden
                            className="grid size-7 shrink-0 place-items-center rounded-lg [&_svg]:size-4"
                            style={{ background: `color-mix(in oklch, ${accents[p % accents.length]} 35%, var(--card))` }}
                          >
                            {point.icon}
                          </span>
                          <span className="min-w-0">{point.label}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {item.media && (
                    <div inert aria-hidden className="mt-auto p-6 @4xl:p-7">
                      <div className="rounded-[1.75rem] border border-card/60 bg-card/40 p-2">
                        <div className="overflow-hidden rounded-3xl bg-card p-4 shadow-sm">{item.media}</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </li>
        );
      })}
      </ol>
    </div>
  );
}
