import * as React from "react";
import { cn } from "@/lib/utils";

const sizes = {
  sm: "size-6 text-[10px]",
  md: "size-8 text-xs",
  lg: "size-10 text-sm",
} as const;

export type AvatarProps = Omit<React.ComponentProps<"span">, "children"> & {
  /** Full name. Used for the alt text and the initials. */
  name: string;
  /** Image URL. Initials are shown when missing. */
  src?: string;
  size?: keyof typeof sizes;
  /** Small dot at the bottom right. */
  status?: "online" | "away" | "offline";
};

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const statusColor = {
  online: "bg-success",
  away: "bg-warning",
  offline: "bg-muted-foreground",
} as const;

/** A round user picture, or initials on the primary colour. */
export function Avatar({ name, src, size = "md", status, className, ...props }: AvatarProps) {
  return (
    <span className={cn("relative inline-flex shrink-0", sizes[size], className)} {...props}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={name} className="size-full rounded-full object-cover" />
      ) : (
        <span
          role="img"
          aria-label={name}
          className="flex size-full items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground"
        >
          {initials(name)}
        </span>
      )}
      {status ? (
        <span
          aria-label={status}
          role="img"
          className={cn("absolute right-0 bottom-0 size-2.5 rounded-full ring-2 ring-card", statusColor[status])}
        />
      ) : null}
    </span>
  );
}

export type AvatarGroupProps = React.ComponentProps<"div"> & {
  /** Show at most this many avatars, then a "+N" chip. */
  max?: number;
  size?: keyof typeof sizes;
};

/** Overlapping avatars with a "+N" chip for the rest. */
export function AvatarGroup({ max = 4, size = "md", className, children, ...props }: AvatarGroupProps) {
  const items = React.Children.toArray(children);
  const shown = items.slice(0, max);
  const rest = items.length - shown.length;
  return (
    <div className={cn("flex items-center -space-x-2", className)} {...props}>
      {shown.map((child, i) => (
        <span key={i} className="inline-flex rounded-full ring-2 ring-card">
          {child}
        </span>
      ))}
      {rest > 0 ? (
        <span
          className={cn(
            "inline-flex shrink-0 items-center justify-center rounded-full bg-muted font-medium text-muted-foreground ring-2 ring-card",
            sizes[size],
          )}
        >
          +{rest}
        </span>
      ) : null}
    </div>
  );
}
