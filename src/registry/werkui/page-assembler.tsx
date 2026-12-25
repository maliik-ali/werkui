"use client";

import * as React from "react";
import { Check, Plus, RotateCcw } from "lucide-react";
import { motion, useInView, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

export interface PageBlock {
  /** Name on the chip and on the selection flag. */
  name: string;
  /** Text typed in the bar above the page while the block drops in. */
  command?: string;
  content: React.ReactNode;
}

export interface PageAssemblerProps extends React.ComponentProps<"div"> {
  /** Page sections from top to bottom. */
  blocks: PageBlock[];
  /** Seconds between two blocks. */
  interval?: number;
  /** Width in pixels the page is laid out at before it is scaled to fit. */
  pageWidth?: number;
  /** Classes for the page area. Set its height here. */
  canvasClassName?: string;
}

/**
 * A page that builds itself. Each block drops into place with its install command, once, when it
 * scrolls into view. After that the chips add and remove blocks. The page itself is only a picture:
 * it can't be focused and is hidden from screen readers.
 */
export function PageAssembler({
  blocks,
  interval = 1,
  pageWidth = 860,
  canvasClassName,
  className,
  ...props
}: PageAssemblerProps) {
  const canvasRef = React.useRef<HTMLDivElement>(null);
  const pageRef = React.useRef<HTMLDivElement>(null);
  const inView = useInView(canvasRef, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [shown, setShown] = React.useState<number[]>([]);
  const [step, setStep] = React.useState(0);
  const [current, setCurrent] = React.useState<number | null>(null);
  const [typed, setTyped] = React.useState<number | null>(null);
  const [playing, setPlaying] = React.useState(true);
  const [zoom, setZoom] = React.useState(0.6);
  const y = useSpring(0, { stiffness: 120, damping: 24 });
  const count = blocks.length;

  React.useEffect(() => {
    if (!playing || !inView) return;
    const last = step >= count;
    const wait = reduce ? 0 : last ? 1.4 : step === 0 ? 0.6 : interval;
    const timer = setTimeout(() => {
      if (reduce || last) {
        setShown(Array.from({ length: count }, (_, i) => i));
        setCurrent(null);
        setPlaying(false);
      } else {
        setShown((s) => [...s, step]);
        setCurrent(step);
        setTyped(step);
        setStep(step + 1);
      }
    }, wait * 1000);
    return () => clearTimeout(timer);
  }, [playing, inView, step, count, interval, reduce]);

  // Fit the page to the canvas, and keep the block that was added last in view.
  React.useEffect(() => {
    const canvas = canvasRef.current;
    const page = pageRef.current;
    if (!canvas || !page) return;
    const measure = () => {
      setZoom(canvas.clientWidth / Math.min(pageWidth, window.innerWidth));
      const block = current === null ? null : (page.children[current] as HTMLElement);
      const bottom = block ? block.offsetTop + block.offsetHeight : 0;
      const target = -Math.max(0, Math.min(bottom, page.offsetHeight) - canvas.clientHeight);
      if (reduce) y.jump(target);
      else y.set(target);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(canvas);
    observer.observe(page);
    return () => observer.disconnect();
  }, [current, pageWidth, reduce, y]);

  const toggle = (i: number) => {
    const on = shown.includes(i);
    setPlaying(false);
    setShown(on ? shown.filter((n) => n !== i) : [...shown, i]);
    setCurrent(on ? null : i);
    if (!on) setTyped(i);
  };

  const replay = () => {
    setShown([]);
    setCurrent(null);
    setTyped(null);
    setStep(0);
    setPlaying(true);
  };

  const command = typed === null ? undefined : blocks[typed].command;

  return (
    <div className={cn("w-full min-w-0", className)} {...props}>
      <div inert aria-hidden className="rounded-3xl border bg-card p-2 shadow-xl shadow-foreground/5">
        <div className="flex h-9 items-center gap-2 px-3 pb-1 font-mono text-xs text-muted-foreground">
          <span>$</span>
          {command && (
            <motion.span
              key={command}
              className="block overflow-hidden whitespace-nowrap text-foreground"
              initial={{ width: "0ch" }}
              animate={{ width: `${command.length}ch` }}
              transition={{ duration: reduce ? 0 : 0.45, ease: "linear" }}
            >
              {command}
            </motion.span>
          )}
          <span className="h-4 w-1.5 shrink-0 bg-primary" />
        </div>
        <div
          ref={canvasRef}
          className={cn(
            "relative h-[28rem] rounded-2xl border bg-background bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px]",
            // Blocks may stick out on the left while they fly in, never below the page.
            current === null
              ? "[clip-path:inset(0_round_var(--radius-2xl))]"
              : "[clip-path:inset(0_0_0_-6rem_round_0_var(--radius-2xl)_var(--radius-2xl)_0)]",
            canvasClassName,
          )}
        >
          <motion.div ref={pageRef} style={{ y }} className="absolute inset-x-0 top-0">
            {blocks.map((block, i) => {
              const on = shown.includes(i);
              return (
                <motion.div
                  key={block.name}
                  initial={false}
                  animate={{ gridTemplateRows: on ? "1fr" : "0fr" }}
                  transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={cn("grid grid-cols-[minmax(0,1fr)]", i === current && "relative z-10")}
                >
                  <motion.div
                    initial={false}
                    animate={
                      on
                        ? { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }
                        : { opacity: 0, x: -72, y: 28, rotate: -5, scale: 0.92 }
                    }
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 170, damping: 20, opacity: { duration: 0.2 } }
                    }
                    className="relative min-h-0"
                  >
                    <div style={{ zoom }} className="bg-background">
                      {block.content}
                    </div>
                    <span
                      className={cn(
                        "absolute inset-0 border-[1.5px] border-primary transition-opacity duration-300",
                        i === current ? "opacity-100" : "opacity-0",
                      )}
                    >
                      {["left-0 top-0", "right-0 top-0", "bottom-0 left-0", "bottom-0 right-0"].map((corner) => (
                        <span key={corner} className={cn("absolute size-2 border-[1.5px] border-primary bg-background", corner)} />
                      ))}
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-t-md bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
                        {block.name}
                      </span>
                    </span>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      <div role="group" aria-label="Blocks on the page" className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
        {blocks.map((block, i) => {
          const on = shown.includes(i);
          return (
            <button
              key={block.name}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(i)}
              className={cn(
                "inline-flex h-9 items-center gap-1 rounded-full border px-2.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&_svg]:size-3.5",
                on
                  ? "border-primary/30 bg-primary/10 text-primary-text"
                  : "bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {on ? <Check aria-hidden /> : <Plus aria-hidden />}
              {block.name}
            </button>
          );
        })}
        <button
          type="button"
          aria-label="Build the page again"
          onClick={replay}
          className="grid size-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none motion-reduce:hidden"
        >
          <RotateCcw aria-hidden className="size-4" />
        </button>
      </div>
    </div>
  );
}
