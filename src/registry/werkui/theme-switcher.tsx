"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/** CSS variables of one theme, without the leading dashes, e.g. { primary: "#ff8e29" }. */
export type ThemeVars = Record<string, string>;

export type ThemeOption = {
  value: string;
  label: string;
  /** Colour of the dot in the pill. Defaults to the theme's light `primary`. */
  swatch?: string;
  light?: ThemeVars;
  dark?: ThemeVars;
};

export type ThemeSwitcherProps = Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> & {
  options: ThemeOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Accessible name of the group. */
  label?: string;
};

/** A row of pills that picks one theme. Arrow keys move between pills. */
export function ThemeSwitcher({
  options,
  value,
  defaultValue,
  onValueChange,
  label = "Theme",
  className,
  ...props
}: ThemeSwitcherProps) {
  const [inner, setInner] = React.useState(defaultValue ?? options[0]?.value);
  const current = value ?? inner;
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const select = (next: string) => {
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + options.length) % options.length;
    select(options[next].value);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn("inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border bg-card p-1 [scrollbar-width:none]", className)}
      {...props}
    >
      {options.map((option, index) => {
        const checked = option.value === current;
        const swatch = option.swatch ?? option.light?.primary;
        return (
          <button
            key={option.value}
            ref={(el) => {
              refs.current[index] = el;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            onClick={() => select(option.value)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cn(
              "inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none",
              checked && "bg-secondary text-foreground",
            )}
          >
            <span
              aria-hidden="true"
              className="size-2.5 shrink-0 rounded-full border border-black/10 bg-primary"
              style={swatch ? { background: swatch } : undefined}
            />
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

const safeName = /^[a-z0-9-]+$/;
const safeValue = /^[^;{}<>]+$/;

function declarations(vars: ThemeVars | undefined) {
  if (!vars) return "";
  return Object.entries(vars)
    .filter(([name, value]) => safeName.test(name) && safeValue.test(value))
    .map(([name, value]) => `--${name}:${value};`)
    .join("");
}

export type ThemeScopeProps = React.ComponentProps<"div"> & {
  /** The theme to apply to everything inside. Leave empty to keep the page theme. */
  theme?: Pick<ThemeOption, "light" | "dark">;
};

/** Applies a theme's CSS variables to its children only, in light and dark mode. */
export function ThemeScope({ theme, className, children, ...props }: ThemeScopeProps) {
  const id = React.useId().replace(/[^a-zA-Z0-9-]/g, "");
  const light = declarations(theme?.light);
  const dark = declarations(theme?.dark);
  const css = [
    light && `[data-theme-scope="${id}"]{${light}}`,
    dark && `.dark [data-theme-scope="${id}"]{${dark}}`,
  ]
    .filter(Boolean)
    .join("");

  return (
    <div data-theme-scope={id} className={cn(className)} {...props}>
      {css ? <style>{css}</style> : null}
      {children}
    </div>
  );
}
