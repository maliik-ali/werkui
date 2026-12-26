"use client";

import * as React from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavbarItem {
  label: string;
  href: string;
  description?: string;
  icon?: React.ReactNode;
}

export interface NavbarLink {
  label: string;
  /** Address of a plain link. Leave it out when the link opens a menu. */
  href?: string;
  /** Turns the link into a menu with these entries. */
  items?: NavbarItem[];
}

export interface NavbarProps extends Omit<React.ComponentProps<"header">, "children"> {
  /** Logo or brand, usually a link to the home page. */
  logo: React.ReactNode;
  links: NavbarLink[];
  /** Buttons shown on the right, e.g. "Sign in" and a call to action. */
  actions?: React.ReactNode;
  /** Small controls that stay visible on phones next to the menu button, e.g. search or a theme toggle. */
  tools?: React.ReactNode;
  /** Element used for the links, e.g. Link from next/link. From a server component, pass a client component. */
  linkAs?: React.ElementType;
}

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/** A label that opens a panel of links. Opens on hover with a mouse, and on click or Enter everywhere. */
function NavbarMenu({ label, items, linkAs: LinkTag }: { label: string; items: NavbarItem[]; linkAs: React.ElementType }) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  const button = React.useRef<HTMLButtonElement>(null);
  const hovered = React.useRef(false);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const id = React.useId();

  React.useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <div
      ref={ref}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(timer.current);
        hovered.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hovered.current = false;
        // A short wait, so the pointer can cross the gap to the panel.
        timer.current = setTimeout(() => setOpen(false), 120);
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        button.current?.focus();
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        // The hover already opened it for a mouse, so a click must not close it again.
        onClick={() => setOpen((v) => hovered.current || !v)}
        className={cn(
          "flex items-center gap-1 rounded-md transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
          open ? "text-foreground" : "text-muted-foreground",
        )}
      >
        {label}
        <ChevronDown aria-hidden className={cn("size-3.5 transition-transform duration-200 motion-reduce:transition-none", open && "rotate-180")} />
      </button>
      <div
        id={id}
        inert={!open}
        className={cn(
          "absolute -left-4 top-full z-10 pt-6 transition-[opacity,translate,visibility] duration-200 ease-out motion-reduce:transition-none",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <ul
          className={cn(
            "grid gap-1 rounded-2xl border bg-popover p-2 text-popover-foreground shadow-xl shadow-foreground/5",
            items.length > 3 ? "w-80 lg:w-[36rem] lg:grid-cols-2" : "w-80",
          )}
        >
          {items.map((item) => (
            <li key={item.href + item.label}>
              <LinkTag
                href={item.href}
                onClick={() => setOpen(false)}
                className="group/item flex h-full items-start gap-3 rounded-xl p-3 transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-none"
              >
                {item.icon && (
                  <span
                    aria-hidden
                    className="grid size-9 shrink-0 place-items-center rounded-[10px] border bg-card text-muted-foreground shadow-xs transition-colors group-hover/item:text-primary-text [&_svg]:size-4"
                  >
                    {item.icon}
                  </span>
                )}
                <span className="min-w-0">
                  <span className="block font-medium">{item.label}</span>
                  {item.description && <span className="mt-0.5 block text-muted-foreground">{item.description}</span>}
                </span>
              </LinkTag>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Navbar({ logo, links, actions, tools, linkAs: LinkTag = "a", className, onKeyDown, ...props }: NavbarProps) {
  // True once the page has scrolled, so the bar can gain a blurred background.
  const scrolled = React.useSyncExternalStore(
    subscribe,
    () => window.scrollY > 8,
    () => false,
  );
  const [open, setOpen] = React.useState(false);
  const menuId = React.useId();

  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
        onKeyDown?.(e);
      }}
      className={cn(
        "sticky top-0 z-40 w-full border-b transition-colors",
        scrolled || open ? "border-border bg-background/80 backdrop-blur" : "border-transparent",
        className,
      )}
      {...props}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6 md:gap-6 lg:gap-8">
        <div className="shrink-0">{logo}</div>
        <nav aria-label="Main" className="hidden items-center gap-6 text-sm md:flex">
          {links.map((link) =>
            link.items ? (
              <NavbarMenu key={link.label} label={link.label} items={link.items} linkAs={LinkTag} />
            ) : (
              <LinkTag key={link.label} href={link.href} className="text-muted-foreground transition-colors hover:text-foreground">
                {link.label}
              </LinkTag>
            ),
          )}
        </nav>
        {tools && <div className="ml-auto flex items-center gap-1.5 sm:gap-2">{tools}</div>}
        {actions && <div className={cn("hidden items-center gap-2 md:flex", tools ? "-ml-2 lg:-ml-5" : "ml-auto")}>{actions}</div>}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "grid size-9 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground md:hidden",
            tools ? "-ml-1.5" : "ml-auto",
          )}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      <div id={menuId} hidden={!open} className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t px-4 pb-4 pt-2 sm:px-6 md:hidden">
        <nav aria-label="Mobile" className="flex flex-col">
          {links.map((link) =>
            link.items ? (
              <div key={link.label} role="group" aria-label={link.label} className="border-b py-3 last:border-b-0">
                <p className="px-2 pb-1 text-xs font-medium text-muted-foreground">{link.label}</p>
                {link.items.map((item) => (
                  <LinkTag
                    key={item.href + item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-md px-2 py-2.5 text-sm font-medium transition-colors hover:bg-accent [&_svg]:size-4 [&_svg]:text-muted-foreground"
                  >
                    {item.icon}
                    {item.label}
                  </LinkTag>
                ))}
              </div>
            ) : (
              <LinkTag
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                {link.label}
              </LinkTag>
            ),
          )}
        </nav>
        {actions && <div className="mt-3 flex flex-col gap-2 [&>*]:w-full">{actions}</div>}
      </div>
    </header>
  );
}
