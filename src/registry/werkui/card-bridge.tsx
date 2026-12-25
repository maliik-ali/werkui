import * as React from "react";
import { cn } from "@/lib/utils";

export interface CardBridgeProps extends React.ComponentProps<"svg"> {
  /** "horizontal" joins cards that sit side by side, "vertical" joins cards in a stack. */
  orientation?: "horizontal" | "vertical";
}

/**
 * A narrow neck that joins two cards across the gap between them, so they read as one shape.
 * Place it in the gap and give it the width of the gap. It takes the colour of the cards.
 */
export function CardBridge({ orientation = "horizontal", className, ...props }: CardBridgeProps) {
  const horizontal = orientation === "horizontal";
  return (
    <svg
      aria-hidden
      viewBox={horizontal ? "0 0 24 64" : "0 0 64 24"}
      preserveAspectRatio="none"
      className={cn("pointer-events-none overflow-visible fill-card", horizontal ? "h-16 w-6" : "h-6 w-16", className)}
      {...props}
    >
      {/* The path reaches one unit into each card so no seam shows. */}
      <path
        d={
          horizontal
            ? "M-1 0H0A12 28 0 0 0 24 0H25V64H24A12 28 0 0 0 0 64H-1Z"
            : "M0 -1V0A28 12 0 0 1 0 24V25H64V24A28 12 0 0 1 64 0V-1Z"
        }
      />
    </svg>
  );
}
