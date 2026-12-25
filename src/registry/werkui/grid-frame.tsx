import * as React from "react";
import { cn } from "@/lib/utils";

const frame = "relative mx-auto w-[calc(100%-2rem)] max-w-6xl border-x";

/** The small square handles that sit on the corners where frame lines cross. */
function Handles() {
  return (
    <>
      {["-left-[3px] -top-[3px]", "-right-[3px] -top-[3px]", "-bottom-[3px] -left-[3px]", "-bottom-[3px] -right-[3px]"].map(
        (position) => (
          <span key={position} aria-hidden className={cn("absolute size-[5px] bg-muted-foreground", position)} />
        ),
      )}
    </>
  );
}

/** A page section between two vertical guide lines, like an artboard. Stack several with GridFrameDivider in between. */
export function GridFrame({ className, ...props }: React.ComponentProps<"section">) {
  return <section className={cn(frame, className)} {...props} />;
}

/** A hatched band with full-width lines and corner handles that separates two GridFrame sections. */
export function GridFrameDivider({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div aria-hidden className={cn("overflow-x-clip border-y", className)} {...props}>
      <div
        className={cn(
          frame,
          "h-7 bg-[repeating-linear-gradient(135deg,transparent_0_7px,var(--border)_7px_8px)]",
        )}
      >
        <Handles />
      </div>
    </div>
  );
}
