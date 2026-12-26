"use client";

import * as React from "react";
import { Menu } from "@base-ui/react/menu";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type ModelOption = {
  id: string;
  name: string;
  /** One short line on what the model is good at. */
  description?: string;
  /** Small label after the name, e.g. "New". */
  badge?: string;
  disabled?: boolean;
};

export interface ModelSelectorProps
  extends Omit<React.ComponentProps<"button">, "value" | "defaultValue" | "children"> {
  models: ModelOption[];
  /** Id of the selected model when controlled. */
  value?: string;
  /** Id of the first selected model when uncontrolled. Defaults to the first one. */
  defaultValue?: string;
  /** Called with the id of the chosen model. */
  onValueChange?: (id: string) => void;
  /** Heading of the menu. */
  label?: string;
  /** Shows a last row that opens the full list. Called when it is chosen. */
  onMore?: () => void;
  /** Text of the last row. */
  moreLabel?: string;
  /** Side of the button the menu opens on. It flips when there is no room. */
  side?: "top" | "bottom";
  /** Edge of the button the menu lines up with. */
  align?: "start" | "center" | "end";
}

const row =
  "flex cursor-pointer items-center gap-3 rounded-md px-2.5 text-sm outline-none select-none data-highlighted:bg-muted data-disabled:cursor-not-allowed data-disabled:opacity-50";

/**
 * A compact button that shows the current AI model and opens a menu of models.
 * Arrow keys, type-ahead and Escape work as in any menu.
 */
export function ModelSelector({
  models,
  value: controlled,
  defaultValue,
  onValueChange,
  label = "Model",
  onMore,
  moreLabel = "More models",
  side = "bottom",
  align = "end",
  className,
  ...props
}: ModelSelectorProps) {
  const reduce = useReducedMotion();
  const [inner, setInner] = React.useState(defaultValue ?? models[0]?.id);
  const value = controlled ?? inner;
  const current = models.find((m) => m.id === value);

  return (
    <Menu.Root modal={false}>
      <Menu.Trigger
        aria-label={`${label}: ${current?.name ?? "none"}`}
        className={cn(
          "group flex h-8 min-w-0 cursor-pointer items-center gap-1 rounded-full pr-2 pl-3 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none data-popup-open:bg-muted",
          className,
        )}
        {...props}
      >
        <span className="relative min-w-0 overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={value}
              className="block truncate"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {current?.name ?? label}
            </motion.span>
          </AnimatePresence>
        </span>
        <ChevronDown
          strokeWidth={1.5}
          aria-hidden
          className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-popup-open:rotate-180 motion-reduce:transition-none"
        />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner side={side} align={align} sideOffset={8} collisionPadding={16} className="z-50 outline-none">
          <Menu.Popup className="flex max-h-(--available-height) w-80 max-w-(--available-width) origin-(--transform-origin) flex-col gap-0.5 overflow-y-auto rounded-xl border bg-popover p-1.5 text-popover-foreground shadow-lg transition-[opacity,scale,translate] duration-200 ease-out outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:-translate-y-1 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none">
            <Menu.RadioGroup
              value={value}
              onValueChange={(id: string) => {
                setInner(id);
                onValueChange?.(id);
              }}
              className="flex flex-col gap-0.5"
            >
              <Menu.GroupLabel className="px-2.5 pt-2 pb-1 text-xs font-medium text-muted-foreground">{label}</Menu.GroupLabel>
              {models.map((m) => (
                <Menu.RadioItem key={m.id} value={m.id} label={m.name} disabled={m.disabled} closeOnClick className={cn(row, "py-2")}>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="flex items-center gap-2">
                      <span className="truncate font-medium">{m.name}</span>
                      {m.badge ? (
                        <span className="shrink-0 rounded-full bg-accent px-1.5 text-xs font-medium text-accent-foreground">{m.badge}</span>
                      ) : null}
                    </span>
                    {m.description ? <span className="text-xs text-muted-foreground">{m.description}</span> : null}
                  </span>
                  <Menu.RadioItemIndicator className="shrink-0 text-primary transition-[opacity,scale] duration-200 data-starting-style:scale-50 data-starting-style:opacity-0">
                    <Check className="size-4" strokeWidth={1.5} aria-hidden />
                  </Menu.RadioItemIndicator>
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
            {onMore ? (
              <>
                <Menu.Separator className="h-px shrink-0 bg-border" />
                <Menu.Item onClick={onMore} className={cn(row, "justify-between py-2.5 font-medium")}>
                  {moreLabel}
                  <ChevronRight className="size-4 text-muted-foreground" strokeWidth={1.5} aria-hidden />
                </Menu.Item>
              </>
            ) : null}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
