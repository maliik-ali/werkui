"use client";

import * as React from "react";
import { Maximize2, Monitor, Moon, RotateCcw, Smartphone, Sun, Tablet } from "lucide-react";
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
  /** Colour of the swatch, any CSS colour. */
  color: string;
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
        <div role="group" aria-label="Colour scheme" className="flex min-w-0 flex-wrap gap-1">
          {schemes.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-label={s.name}
              title={s.name}
              aria-pressed={s.id === scheme}
              onClick={() => {
                setInner(s.id);
                onSchemeChange?.(s.id);
              }}
              className="grid size-7 cursor-pointer place-items-center rounded-full border border-transparent transition-colors hover:border-border focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none aria-pressed:border-foreground"
            >
              <span className="size-4 rounded-full ring-1 ring-foreground/25" style={{ background: s.color }} />
            </button>
          ))}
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
