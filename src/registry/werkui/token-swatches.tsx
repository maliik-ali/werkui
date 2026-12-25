import * as React from "react";
import { cn } from "@/lib/utils";

export interface TokenSwatch {
  /** Label under the colour, e.g. "Primary". */
  name: string;
  /** CSS variable that holds the colour, e.g. "--primary". */
  token: string;
}

export interface TokenSwatchesProps extends React.ComponentProps<"ul"> {
  swatches: TokenSwatch[];
}

/** Theme colours read live from CSS variables, so they always match the active theme and mode. */
export function TokenSwatches({ swatches, className, ...props }: TokenSwatchesProps) {
  return (
    <ul
      className={cn("grid w-full grid-cols-[repeat(auto-fill,minmax(min(6.5rem,100%),1fr))] gap-3", className)}
      {...props}
    >
      {swatches.map((swatch) => (
        <li key={swatch.token} className="min-w-0 rounded-xl border bg-card p-1.5">
          <span
            aria-hidden
            className="block h-14 rounded-lg ring-1 ring-inset ring-foreground/10"
            style={{ background: `var(${swatch.token})` }}
          />
          <span className="block px-1.5 pb-1 pt-2">
            <span className="block truncate text-sm font-medium">{swatch.name}</span>
            <code className="block truncate text-xs text-muted-foreground">{swatch.token}</code>
          </span>
        </li>
      ))}
    </ul>
  );
}
