import * as React from "react";
import { Marquee } from "@/components/ui/marquee";
import { cn } from "@/lib/utils";

export interface TiltedShowcaseProps extends React.ComponentProps<"div"> {
  /** Screens or cards to show. They are dealt into columns in order. */
  items: React.ReactNode[];
  /** Number of columns. */
  columns?: number;
  /** Seconds for one full loop of a column. */
  duration?: number;
}

/**
 * A wall of screens laid out in columns on a tilted 3D plane. Columns drift up
 * and down in opposite directions and fade out at the edges. Decorative only:
 * the content is hidden from screen readers and can't be focused. Motion stops
 * when the user prefers reduced motion.
 */
export function TiltedShowcase({ items, columns = 3, duration = 60, className, style, ...props }: TiltedShowcaseProps) {
  const cols = Array.from({ length: columns }, (_, c) => items.filter((_, i) => i % columns === c));

  return (
    <div
      inert
      aria-hidden
      className={cn(
        "pointer-events-none relative h-full min-h-[28rem] w-full overflow-hidden [perspective:1600px]",
        "[mask-composite:intersect] [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent),linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
        className,
      )}
      style={style}
      {...props}
    >
      <div
        className="absolute left-1/2 top-1/2 grid w-[150%] gap-4 [transform-style:preserve-3d] [transform:translate(-50%,-50%)_rotateX(28deg)_rotateZ(-22deg)_skewX(8deg)]"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {cols.map((col, c) => (
          <Marquee
            key={c}
            vertical
            repeat={2}
            reverse={c % 2 === 1}
            className="h-[140%] p-0 [--gap:1rem]"
            style={{ "--duration": `${duration + c * 8}s` } as React.CSSProperties}
          >
            {col.map((item, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-xl border bg-card shadow-[0_2px_4px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.18)]"
              >
                {item}
              </div>
            ))}
          </Marquee>
        ))}
      </div>
    </div>
  );
}
