import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type SelectProps = Omit<React.ComponentProps<"select">, "size"> & {
  /** Height of the control. */
  size?: "sm" | "md";
  /** Icon shown before the value, e.g. a calendar. */
  icon?: React.ReactNode;
};

/**
 * A styled native select: keyboard, screen reader and mobile pickers work as the
 * browser provides. Pass <option> elements as children. Give it an aria-label or a <label>.
 */
export function Select({ size = "md", icon, className, children, ...props }: SelectProps) {
  return (
    <div className={cn("relative inline-flex max-w-full min-w-0 items-center", className)}>
      {icon ? (
        <span className="pointer-events-none absolute left-3 flex size-4 items-center justify-center text-muted-foreground [&>svg]:size-4 [&>svg]:[stroke-width:1.5]">
          {icon}
        </span>
      ) : null}
      <select
        className={cn(
          "w-full min-w-0 cursor-pointer appearance-none truncate rounded-lg border bg-card pr-9 text-foreground transition-colors hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          size === "sm" ? "h-8 text-xs" : "h-9 text-sm",
          icon ? "pl-9" : "pl-3",
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        strokeWidth={1.5}
        className="pointer-events-none absolute right-3 size-4 text-muted-foreground"
        aria-hidden="true"
      />
    </div>
  );
}
