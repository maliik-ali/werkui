"use client";

import * as React from "react";
import { useInView, useReducedMotion } from "motion/react";
import { GradientPanel, type GradientTone } from "@/components/ui/gradient-panel";
import { cn } from "@/lib/utils";

export interface FeatureStep {
  icon?: React.ReactNode;
  title: string;
  description: React.ReactNode;
  /** Product UI or image shown on the gradient while this row is open. */
  media: React.ReactNode;
  tone?: GradientTone;
}

export interface FeatureStepsProps extends React.ComponentProps<"div"> {
  items: FeatureStep[];
  /** Seconds each row stays open. 0 turns off the automatic change. */
  interval?: number;
  /** Put the media on the left from the lg breakpoint. */
  reverse?: boolean;
}

/**
 * A list of features next to one large visual. The open row changes on its own while the
 * section is on screen, pauses on hover and focus, and stops once someone picks a row.
 */
export function FeatureSteps({ items, interval = 6, reverse = false, className, ...props }: FeatureStepsProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [active, setActive] = React.useState(0);
  const [picked, setPicked] = React.useState(false);
  const id = React.useId();
  const auto = interval > 0 && inView && !picked && !reduce;

  return (
    <div
      ref={ref}
      className={cn("group/steps grid w-full grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-2 lg:gap-16", className)}
      {...props}
    >
      <ul className={cn("flex flex-col lg:min-h-[26rem]", reverse && "lg:order-2")}>
        {items.map((item, i) => {
          const open = i === active;
          return (
            <li key={item.title} className="relative border-b">
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`${id}-${i}`}
                  onClick={() => {
                    setActive(i);
                    setPicked(true);
                  }}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-md py-5 text-left text-lg font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&_svg]:size-5 [&_svg]:shrink-0",
                    open ? "text-foreground [&_svg]:text-primary-text" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.icon}
                  {item.title}
                </button>
              </h3>
              <div
                id={`${id}-${i}`}
                inert={!open}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none",
                  open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <p className="overflow-hidden text-pretty text-muted-foreground">
                  <span className="block pb-6">{item.description}</span>
                </p>
              </div>
              {open && (
                <span
                  key={String(auto)}
                  aria-hidden
                  style={auto ? { animationDuration: `${interval}s` } : undefined}
                  onAnimationEnd={() => setActive((active + 1) % items.length)}
                  className={cn(
                    "absolute inset-x-0 -bottom-px h-0.5 origin-left bg-primary",
                    auto &&
                      "animate-step-progress group-focus-within/steps:[animation-play-state:paused] group-hover/steps:[animation-play-state:paused]",
                  )}
                />
              )}
            </li>
          );
        })}
      </ul>
      <div className="grid min-w-0">
        {items.map((item, i) => (
          <GradientPanel
            key={item.title}
            tone={item.tone ?? "sky"}
            inert={i !== active}
            className={cn(
              "col-start-1 row-start-1 flex min-h-80 items-center justify-center rounded-[2.5rem] p-6 text-foreground transition-opacity duration-500 motion-reduce:transition-none sm:min-h-[30rem] sm:p-12",
              i === active ? "opacity-100" : "opacity-0",
            )}
          >
            <div className="w-full min-w-0">{item.media}</div>
          </GradientPanel>
        ))}
      </div>
    </div>
  );
}
