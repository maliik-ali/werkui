"use client";

import * as React from "react";
import { useInView, useReducedMotion } from "motion/react";
import { CardBridge } from "@/components/ui/card-bridge";
import { cn } from "@/lib/utils";

export interface SpotlightItem {
  title: string;
  /** Text under the title, e.g. a summary or a customer quote. */
  description: React.ReactNode;
  /** Small labels under the text, e.g. a name and a company. */
  tags?: React.ReactNode[];
  /** Link or button at the bottom of the open card. */
  action?: React.ReactNode;
  /** Fills its frame, which shrinks to a slim strip in the side cards. Give images "h-full w-full object-cover". */
  media: React.ReactNode;
}

export interface SpotlightCarouselProps extends React.ComponentProps<"section"> {
  /** Works best with five items or more. */
  items: SpotlightItem[];
  /** Name of the carousel for screen readers. */
  label: string;
  /** Seconds each card stays open. 0 turns off the automatic change. */
  interval?: number;
}

const sides = "var(--near) + var(--far) + 2 * var(--gap)";

/** Position and width of a card by its distance from the open one. */
function slot(offset: number): React.CSSProperties {
  if (offset === 0) return { left: `calc(${sides})`, width: `calc(100% - 2 * (${sides}))`, height: "100%" };
  const near = Math.abs(offset) === 1;
  const edge = near ? "var(--far) + var(--gap)" : "0px";
  const width = near ? "var(--near)" : "var(--far)";
  return {
    left: offset < 0 ? `calc(${edge})` : `calc(100% - (${edge}) - ${width})`,
    width,
    height: near ? "67%" : "40%",
  };
}

const bridges = [
  { left: "var(--far)" },
  { left: "calc(var(--far) + var(--gap) + var(--near))" },
  { right: "calc(var(--far) + var(--gap) + var(--near))" },
  { right: "var(--far)" },
];

/**
 * One large open card with its neighbours as slim, joined cards on both sides. It moves on by itself
 * while on screen, pauses on hover and focus, and stops once someone picks a card. Phones show one card.
 */
export function SpotlightCarousel({ items, label, interval = 7, className, ...props }: SpotlightCarouselProps) {
  const ref = React.useRef<HTMLElement>(null);
  const touchX = React.useRef(0);
  const inView = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [active, setActive] = React.useState(0);
  const [picked, setPicked] = React.useState(false);
  const count = items.length;
  const auto = interval > 0 && inView && !picked && !reduce;

  const pick = (i: number) => {
    setActive((i + count) % count);
    setPicked(true);
  };

  return (
    <section
      ref={ref}
      aria-label={label}
      aria-roledescription="carousel"
      className={cn("group/spotlight @container w-full", className)}
      {...props}
    >
      <div
        className="relative h-[36rem] [--far:0px] [--gap:0px] [--near:0px] @2xl:[--far:2.75rem] @2xl:[--gap:1rem] @2xl:[--near:4rem] @4xl:[--far:4.5rem] @4xl:[--gap:1.5rem] @4xl:[--near:6.5rem] drop-shadow-[0_16px_32px_color-mix(in_oklch,var(--foreground)_10%,transparent)] @4xl:h-[31rem] dark:drop-shadow-none"
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const moved = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(moved) > 48) pick(active + (moved < 0 ? 1 : -1));
        }}
      >
        {items.map((item, i) => {
          const forward = (i - active + count) % count;
          const offset = forward > count / 2 ? forward - count : forward;
          const open = offset === 0;
          const shown = Math.abs(offset) <= 2;
          return (
            <div
              key={item.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              inert={!shown}
              style={slot(Math.max(-2, Math.min(2, offset)))}
              className={cn(
                "absolute top-1/2 -translate-y-1/2 overflow-hidden rounded-[1.5rem] bg-card text-card-foreground transition-[left,width,height,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none @4xl:rounded-[2rem]",
                open ? "z-10 opacity-100" : "@max-2xl:invisible @max-2xl:opacity-0",
                !shown && "opacity-0",
              )}
            >
              <div
                className={cn(
                  "absolute overflow-hidden rounded-2xl bg-muted transition-[inset] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none @4xl:rounded-[1.4rem]",
                  open ? "inset-x-3 bottom-[54%] top-3 @4xl:bottom-3 @4xl:left-[46%]" : "inset-x-2 bottom-2 top-2 @4xl:inset-x-3 @4xl:bottom-3 @4xl:top-3",
                )}
              >
                {item.media}
              </div>
              <div
                inert={!open}
                className={cn(
                  "absolute inset-x-6 bottom-6 top-[49%] flex flex-col transition-opacity motion-reduce:transition-none @4xl:bottom-10 @4xl:left-10 @4xl:right-[58%] @4xl:top-10",
                  open ? "opacity-100 delay-300 duration-300" : "opacity-0 duration-100",
                )}
              >
                <h3 className="text-balance text-2xl font-semibold tracking-tight @4xl:text-4xl @4xl:leading-[1.1]">{item.title}</h3>
                <p className="mt-2 text-pretty text-muted-foreground @4xl:mt-4 @4xl:text-lg">{item.description}</p>
                <div className="mt-auto flex flex-col items-start gap-4 pt-4 @4xl:gap-6">
                  {item.tags && (
                    <ul className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag, t) => (
                        <li key={t} className="rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground @4xl:text-sm">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                  {item.action}
                </div>
              </div>
              {!open && (
                <button
                  type="button"
                  aria-label={`Show ${item.title}`}
                  onClick={() => pick(i)}
                  className="absolute inset-0 rounded-[inherit] outline-none transition-colors hover:bg-primary/10 focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring"
                />
              )}
            </div>
          );
        })}
        {count > 4 &&
          bridges.map((position, i) => (
            <CardBridge
              key={i}
              style={position}
              className="absolute top-1/2 hidden w-(--gap) -translate-y-1/2 @2xl:block"
            />
          ))}
      </div>

      <div className="mt-8 flex justify-center @4xl:mt-10">
        {items.map((item, i) => (
          <button
            key={item.title}
            type="button"
            aria-label={`Show ${item.title}`}
            aria-current={i === active}
            onClick={() => pick(i)}
            className="group/dot grid h-6 place-items-center px-1 outline-none"
          >
            <span
              className={cn(
                "block h-2 overflow-hidden rounded-full bg-foreground/20 transition-[width,background-color] duration-300 group-hover/dot:bg-foreground/40 group-focus-visible/dot:ring-2 group-focus-visible/dot:ring-ring group-focus-visible/dot:ring-offset-2 motion-reduce:transition-none",
                i === active ? "w-20" : "w-4",
              )}
            >
              {i === active && (
                <span
                  key={String(auto)}
                  style={auto ? { animationDuration: `${interval}s` } : undefined}
                  onAnimationEnd={() => setActive((active + 1) % count)}
                  className={cn(
                    "block h-full origin-left rounded-full bg-primary",
                    auto &&
                      "animate-step-progress group-focus-within/spotlight:[animation-play-state:paused] group-hover/spotlight:[animation-play-state:paused]",
                  )}
                />
              )}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
