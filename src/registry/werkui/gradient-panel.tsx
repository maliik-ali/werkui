import * as React from "react";
import { cn } from "@/lib/utils";

export type GradientTone = "brand" | "sky" | "dusk" | "sunset" | "mint" | "fade";

export interface GradientPanelProps extends React.ComponentProps<"div"> {
  /** Colour mix. "brand" and "fade" are dark enough at the top for white text, and "fade" runs out into the page background. The others are light backdrops for product UI. */
  tone?: GradientTone;
}

const mix = (token: string, amount: number, base = "var(--card)") =>
  `color-mix(in oklch, var(${token}) ${amount}%, ${base})`;
const glow = (at: string, color: string, stop = 60) => `radial-gradient(ellipse at ${at}, ${color}, transparent ${stop}%)`;

const backgrounds: Record<GradientTone, string> = {
  brand: [
    glow("0% 110%", "var(--chart-3)", 42),
    glow("100% 90%", "var(--chart-4)", 45),
    glow("60% 128%", "var(--chart-2)", 40),
    `linear-gradient(to bottom, ${mix("--primary", 72, "black")}, var(--primary) 65%, color-mix(in oklch, var(--primary) 70%, var(--chart-4)))`,
  ].join(", "),
  fade: [
    "linear-gradient(to bottom, transparent 72%, var(--background))",
    glow("100% 45%", "color-mix(in oklch, var(--chart-4) 75%, transparent)", 50),
    glow("5% 95%", "color-mix(in oklch, var(--chart-3) 22%, transparent)", 40),
    glow("100% 85%", "color-mix(in oklch, var(--chart-3) 28%, transparent)", 45),
    `linear-gradient(to bottom, ${mix("--primary", 72, "black")}, var(--primary) 38%, ${mix("--primary", 35, "var(--background)")} 70%, var(--background))`,
  ].join(", "),
  sky: [
    glow("15% 25%", mix("--chart-1", 6), 45),
    glow("100% 60%", mix("--chart-5", 45), 50),
    `linear-gradient(to bottom, ${mix("--chart-1", 45)}, ${mix("--chart-1", 30)} 45%, ${mix("--chart-1", 90)})`,
  ].join(", "),
  dusk: [
    glow("0% 0%", mix("--chart-3", 45), 55),
    glow("100% 100%", mix("--chart-1", 65), 60),
    `linear-gradient(to bottom, ${mix("--chart-4", 30)}, ${mix("--chart-4", 65)})`,
  ].join(", "),
  sunset: [
    glow("100% 0%", mix("--chart-4", 45), 55),
    glow("0% 100%", mix("--chart-2", 80), 65),
    `linear-gradient(to bottom, ${mix("--chart-3", 25)}, ${mix("--chart-3", 45)})`,
  ].join(", "),
  mint: [
    glow("0% 100%", mix("--chart-2", 40), 55),
    glow("100% 0%", mix("--chart-1", 40), 60),
    `linear-gradient(to bottom, ${mix("--chart-5", 30)}, ${mix("--chart-5", 55)})`,
  ].join(", "),
};

/** A rounded surface with a soft mesh gradient mixed from your theme's chart and primary colours. */
export function GradientPanel({ tone = "brand", className, children, ...props }: GradientPanelProps) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-3xl",
        (tone === "brand" || tone === "fade") && "text-primary-foreground",
        className,
      )}
      {...props}
    >
      <div aria-hidden className="absolute inset-0 -z-10" style={{ background: backgrounds[tone] }} />
      {children}
    </div>
  );
}
