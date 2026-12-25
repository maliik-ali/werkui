"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { GradientPanel, type GradientTone } from "@/components/ui/gradient-panel";
import { cn } from "@/lib/utils";

export interface FeatureTab {
  /** Text on the tab. */
  label: string;
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Short lines with a check mark. */
  points?: React.ReactNode[];
  /** Button or link under the text. */
  action?: React.ReactNode;
  /** Product UI or image shown on the gradient. */
  media: React.ReactNode;
  tone?: GradientTone;
}

export interface FeatureTabsProps extends React.ComponentProps<"div"> {
  tabs: FeatureTab[];
  /** Accessible name of the tab list. */
  label?: string;
}

/** A pill tab bar over one large card: text on the left, product UI on a gradient on the right. */
export function FeatureTabs({ tabs, label = "Features", className, ...props }: FeatureTabsProps) {
  const [active, setActive] = React.useState(0);
  const id = React.useId();
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = tabs.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div className={cn("w-full min-w-0", className)} {...props}>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="mx-auto flex w-full max-w-full gap-1 overflow-x-auto rounded-full border bg-card p-1.5 shadow-xs [scrollbar-width:none] sm:w-fit"
      >
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-controls={`${id}-panel-${i}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              "flex h-11 flex-1 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:px-6 [&_svg]:size-4 max-sm:[&_svg]:hidden",
              i === active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div
          key={tab.label}
          role="tabpanel"
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          hidden={i !== active}
          className="mt-6 rounded-3xl border bg-card p-2 shadow-xs"
        >
          <div className="grid grid-cols-[minmax(0,1fr)] gap-2 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="flex flex-col items-start justify-center p-6 sm:p-10">
              <h3 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">{tab.title}</h3>
              {tab.description && <p className="mt-4 text-pretty text-muted-foreground">{tab.description}</p>}
              {tab.points && (
                <ul className="mt-6 flex flex-col gap-3 text-sm sm:text-base">
                  {tab.points.map((point, p) => (
                    <li key={p} className="flex items-start gap-3">
                      <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-primary-text" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
              {tab.action && <div className="mt-8">{tab.action}</div>}
            </div>
            <GradientPanel
              tone={tab.tone ?? "sky"}
              className="flex min-h-80 items-center justify-center rounded-2xl p-5 text-foreground sm:min-h-[30rem] sm:p-10"
            >
              <div className="w-full min-w-0">{tab.media}</div>
            </GradientPanel>
          </div>
        </div>
      ))}
    </div>
  );
}
