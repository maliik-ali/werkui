import { cn } from "@/lib/utils";
import type { RegistryComponent } from "@/lib/components-registry";

/** Non-interactive thumbnail of a component demo. Wide demos are rendered at `width` and scaled down to about a third. */
export function CardPreview({ component: c, width = 960, className }: { component: RegistryComponent; width?: number; className?: string }) {
  const wide = c.category === "Sections" || c.category === "Layout" || c.category === "Dashboard" || ["prompt-input", "prompt-suggestions", "chat-message", "ai-loader", "attachment"].includes(c.slug);
  return (
    <div
      inert
      aria-hidden
      className={cn("pointer-events-none relative h-48 overflow-hidden bg-muted/30", className)}
    >
      {wide ? (
        <div
          className={cn(
            "absolute left-1/2 -translate-x-1/2 scale-[0.34]",
            c.category === "Layout" ? "top-1/2 origin-center -translate-y-1/2" : "top-3 grid min-h-[26rem] origin-top grid-cols-[minmax(0,1fr)] content-center justify-items-center",
          )}
          style={{ width }}
        >
          <c.Demo />
        </div>
      ) : (
        <div className={cn("grid h-full place-items-center", c.category === "Text" && "absolute inset-y-0 left-1/2 w-[150%] -translate-x-1/2 scale-[0.66]")}>
          <c.Demo />
        </div>
      )}
    </div>
  );
}
