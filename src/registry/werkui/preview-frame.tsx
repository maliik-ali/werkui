"use client";

import * as React from "react";
import { Menu } from "@base-ui/react/menu";
import { ChevronDown, Maximize2, Monitor, Moon, RotateCcw, Smartphone, Sun, Tablet } from "lucide-react";
import { cn } from "@/lib/utils";

export type PreviewDevice = {
  name: string;
  /** Width of the page in pixels. Without it the page is as wide as the frame. */
  width?: number;
  /** Tallest the page gets before it scrolls inside the frame. */
  maxHeight?: number;
  icon: React.ReactNode;
};

export type PreviewScheme = {
  id: string;
  name: string;
  /** Main colour, any CSS colour. */
  color: string;
  /** Colours of the strip in the menu, from light to strong. */
  palette?: string[];
};

export const previewDevices: PreviewDevice[] = [
  { name: "Desktop", width: 1024, icon: <Monitor /> },
  { name: "Tablet", width: 768, maxHeight: 900, icon: <Tablet /> },
  { name: "Phone", width: 375, maxHeight: 720, icon: <Smartphone /> },
];

export interface PreviewFrameProps extends Omit<React.ComponentProps<"div">, "title" | "children"> {
  /** Address of the page to show. It must be on your own site. */
  src: string;
  /** Name of the page for screen readers. */
  title: string;
  devices?: PreviewDevice[];
  /** Colour schemes to choose from. The id is set as data-scheme on the html element of the page. */
  schemes?: PreviewScheme[];
  /** Id of the selected scheme when controlled. */
  scheme?: string;
  /** Called with the id of the chosen scheme. */
  onSchemeChange?: (id: string) => void;
  /** Whether the page is dark. Changing it later resets the choice made in the toolbar. */
  dark?: boolean;
  /** Shortest the page gets, in pixels. */
  minHeight?: number;
}

const iconButton =
  "grid size-8 cursor-pointer place-items-center rounded-md border border-transparent text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none aria-pressed:border-border aria-pressed:bg-card aria-pressed:text-foreground [&_svg]:size-4 [&_svg]:[stroke-width:1.5]";

/** The line around it keeps a black colour visible in dark. */
const Dot = ({ color }: { color: string }) => (
  <span aria-hidden className="size-4 shrink-0 rounded-[5px] dark:ring-1 dark:ring-foreground/25" style={{ background: color }} />
);

/**
 * Shows a page of your site at desktop, tablet and phone width, in a colour scheme and in light or dark.
 * The page is a real document, so its breakpoints and its popups behave as they do for visitors.
 */
export function PreviewFrame({
  src,
  title,
  devices = previewDevices,
  schemes = [],
  scheme: controlled,
  onSchemeChange,
  dark: initialDark = false,
  minHeight = 352,
  className,
  ...props
}: PreviewFrameProps) {
  const frame = React.useRef<HTMLIFrameElement>(null);
  const stage = React.useRef<HTMLDivElement>(null);
  const observer = React.useRef<ResizeObserver>(undefined);
  const [picked, setPicked] = React.useState<number>();
  const [inner, setInner] = React.useState(schemes[0]?.id);
  const [dark, setDark] = React.useState(initialDark);
  const [base, setBase] = React.useState(initialDark);
  const [available, setAvailable] = React.useState(0);
  const [content, setContent] = React.useState(0);
  const [run, setRun] = React.useState(0);
  const [ready, setReady] = React.useState(false);
  const scheme = controlled ?? inner;
  const current = schemes.find((s) => s.id === scheme) ?? schemes[0];

  if (base !== initialDark) {
    setBase(initialDark);
    setDark(initialDark);
  }

  React.useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const resize = new ResizeObserver(() => setAvailable(el.clientWidth));
    resize.observe(el);
    return () => resize.disconnect();
  }, []);

  // On a phone the page is as wide as the frame until a device is picked.
  const device = picked === undefined && available < 640 ? undefined : devices[picked ?? 0];
  const width = device?.width ?? available;
  const scale = available && width > available ? available / width : 1;
  const height = Math.min(Math.max(content, minHeight / scale), device?.maxHeight ?? Infinity);

  const paint = React.useCallback(() => {
    const root = frame.current?.contentDocument?.documentElement;
    if (!root) return;
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
    if (scheme) root.dataset.scheme = scheme;
  }, [dark, scheme]);

  React.useEffect(paint, [paint]);

  const load = React.useCallback(() => {
    const doc = frame.current?.contentDocument;
    if (!doc?.body || doc.URL === "about:blank") return;
    paint();
    const target = doc.querySelector<HTMLElement>("[data-preview]") ?? doc.body;
    observer.current?.disconnect();
    observer.current = new ResizeObserver(() => setContent(target.offsetHeight));
    observer.current.observe(target);
    setReady(true);
  }, [paint]);

  // The page can finish loading before React listens for it.
  React.useEffect(() => {
    if (frame.current?.contentDocument?.readyState === "complete") load();
  }, [load, run]);
  React.useEffect(() => () => observer.current?.disconnect(), []);

  const query = new URLSearchParams({ ...(scheme ? { scheme } : {}), ...(dark ? { theme: "dark" } : {}) }).toString();

  return (
    <div className={cn("w-full overflow-hidden rounded-xl border bg-card", className)} {...props}>
      <div className="flex items-center justify-between gap-2 border-b bg-muted/50 px-3 py-2 sm:grid sm:grid-cols-[1fr_auto_1fr]">
        <div className="flex min-w-0">
          {current ? (
            <Menu.Root modal={false}>
              <Menu.Trigger
                aria-label={`Colour scheme: ${current.name}`}
                className="group inline-flex h-8 min-w-0 cursor-pointer items-center gap-2 rounded-lg border bg-card px-2.5 text-sm font-medium transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none data-popup-open:bg-muted"
              >
                <Dot color={current.color} />
                <span className="truncate">{current.name}</span>
                <ChevronDown
                  className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-popup-open:rotate-180 motion-reduce:transition-none"
                  strokeWidth={1.5}
                  aria-hidden
                />
              </Menu.Trigger>
              <Menu.Portal>
                <Menu.Positioner align="start" sideOffset={8} collisionPadding={16} className="z-50 outline-none">
                  <Menu.Popup className="w-60 max-w-(--available-width) origin-(--transform-origin) rounded-xl border bg-popover p-1.5 text-popover-foreground shadow-lg transition-[opacity,scale,translate] duration-200 ease-out outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:-translate-y-1 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none">
                    <Menu.RadioGroup
                      aria-label="Colour scheme"
                      value={current.id}
                      onValueChange={(id: string) => {
                        setInner(id);
                        onSchemeChange?.(id);
                      }}
                      className="flex flex-col gap-0.5"
                    >
                      {schemes.map((s) => (
                        <Menu.RadioItem
                          key={s.id}
                          value={s.id}
                          closeOnClick
                          className="flex h-10 cursor-pointer items-center gap-2.5 rounded-md px-2.5 text-sm font-medium text-muted-foreground outline-none select-none data-checked:bg-muted data-checked:text-foreground data-highlighted:bg-muted data-highlighted:text-foreground"
                        >
                          <Dot color={s.color} />
                          <span className="min-w-0 flex-1 truncate">{s.name}</span>
                          {s.palette ? (
                            <span aria-hidden className="flex h-4 w-20 shrink-0 overflow-hidden rounded-sm">
                              {s.palette.map((color, i) => (
                                <span key={i} className="flex-1" style={{ background: color }} />
                              ))}
                            </span>
                          ) : null}
                        </Menu.RadioItem>
                      ))}
                    </Menu.RadioGroup>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.Root>
          ) : null}
        </div>
        <div role="group" aria-label="Screen size" className="hidden gap-1 sm:flex">
          {devices.map((d, i) => (
            <button key={d.name} type="button" aria-label={d.name} title={d.name} aria-pressed={d === device} onClick={() => setPicked(i)} className={iconButton}>
              {d.icon}
            </button>
          ))}
        </div>
        <div className="flex justify-end gap-1">
          <button type="button" aria-label={dark ? "Show in light" : "Show in dark"} title={dark ? "Light" : "Dark"} onClick={() => setDark(!dark)} className={iconButton}>
            {dark ? <Sun /> : <Moon />}
          </button>
          <button
            type="button"
            aria-label="Replay animation"
            title="Replay"
            onClick={() => {
              setReady(false);
              setRun((n) => n + 1);
            }}
            className={iconButton}
          >
            <RotateCcw />
          </button>
          <a href={query ? `${src}?${query}` : src} target="_blank" aria-label="Open in a new tab" title="Full screen" className={iconButton}>
            <Maximize2 />
          </a>
        </div>
      </div>
      <div ref={stage} className="overflow-hidden bg-muted/30">
        <div
          className="mx-auto overflow-hidden transition-[width,height] duration-300 ease-out motion-reduce:transition-none"
          style={{ width: available ? Math.min(width, available) : "100%", height: height * scale }}
        >
          <iframe
            key={run}
            ref={frame}
            src={src}
            title={title}
            loading="lazy"
            onLoad={load}
            className={cn("block origin-top-left border-0 transition-opacity duration-200 motion-reduce:transition-none", ready ? "opacity-100" : "opacity-0")}
            style={{ width: width || "100%", height, transform: scale < 1 ? `scale(${scale})` : undefined }}
          />
        </div>
      </div>
    </div>
  );
}
