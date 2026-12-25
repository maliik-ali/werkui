import { getComponent } from "@/lib/components-registry";
import { cn } from "@/lib/utils";

/** Renders a docs demo at desktop width and scales it down to fit a card. */
export function ScaledDemo({ slug, scale = 0.5, className }: { slug: string; scale?: number; className?: string }) {
  const Demo = getComponent(slug)?.Demo;
  if (!Demo) return null;
  return (
    <div inert aria-hidden className={cn("relative overflow-hidden", className)}>
      <div className="absolute left-0 top-0 origin-top-left p-6" style={{ width: `${100 / scale}%`, transform: `scale(${scale})` }}>
        <Demo />
      </div>
    </div>
  );
}
