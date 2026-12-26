"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp, Lightbulb, Mic, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PromptInputProps
  extends Omit<React.ComponentProps<"form">, "onSubmit" | "defaultValue" | "children"> {
  /** Controlled text. */
  value?: string;
  /** Starting text when uncontrolled. */
  defaultValue?: string;
  /** Called with the text on every change, and with "" after a prompt is sent. */
  onValueChange?: (value: string) => void;
  /** Called with the trimmed text on Enter or the send button. */
  onSubmit?: (value: string) => void;
  /** The answer is streaming: a light runs around the border and send becomes stop. */
  generating?: boolean;
  /** Called by the stop button. */
  onStop?: () => void;
  /** Placeholder. Pass several and they take turns while the field is empty. */
  placeholder?: string | string[];
  /** Accessible name of the text field. */
  label?: string;
  /** Shows the attach button. Called with the files the user picked. */
  onAttach?: (files: File[]) => void;
  /** File types the attach button accepts, e.g. "image/*,.pdf". */
  accept?: string;
  /** Whether Think mode is on. */
  thinking?: boolean;
  /** Shows the Think toggle. Called with the new state. */
  onThinkingChange?: (thinking: boolean) => void;
  /** Whether the microphone is on: the icon becomes a moving waveform. */
  listening?: boolean;
  /** Shows the voice button. Called with the new state. */
  onListeningChange?: (listening: boolean) => void;
  /** Slot before the voice button, usually a ModelSelector. */
  model?: React.ReactNode;
  /** Tallest the text field grows before it scrolls, in pixels. */
  maxHeight?: number;
  /** Ref to the textarea, e.g. to focus it from a prompt suggestion. */
  inputRef?: React.Ref<HTMLTextAreaElement>;
}

const iconButton =
  "flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none @sm:size-10";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;

/**
 * The composer of an AI chat: a prompt that grows with its text, with attach,
 * Think mode, model, voice and send. Enter sends, Shift + Enter adds a line.
 * Each optional button appears only when you pass its handler.
 */
export function PromptInput({
  value: controlled,
  defaultValue = "",
  onValueChange,
  onSubmit,
  generating = false,
  onStop,
  placeholder = "Ask anything…",
  label = "Prompt",
  onAttach,
  accept,
  thinking = false,
  onThinkingChange,
  listening = false,
  onListeningChange,
  model,
  maxHeight = 240,
  inputRef,
  className,
  ...props
}: PromptInputProps) {
  const reduce = useReducedMotion();
  const [inner, setInner] = React.useState(defaultValue);
  const value = controlled ?? inner;
  const textarea = React.useRef<HTMLTextAreaElement>(null);
  const file = React.useRef<HTMLInputElement>(null);
  React.useImperativeHandle(inputRef, () => textarea.current!, []);

  const prompts = Array.isArray(placeholder) ? placeholder : [placeholder];
  const rotates = prompts.length > 1 && !reduce;
  const [turn, setTurn] = React.useState(0);
  const empty = value.length === 0;

  React.useEffect(() => {
    if (!rotates || !empty) return;
    const id = window.setInterval(() => setTurn((t) => t + 1), 3000);
    return () => window.clearInterval(id);
  }, [rotates, empty]);

  // Grow with the text, and again when the width changes the wrapping.
  useIsomorphicLayoutEffect(() => {
    const el = textarea.current;
    if (!el) return;
    let width = 0;
    const fit = () => {
      width = el.clientWidth;
      el.style.height = "auto";
      el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`;
    };
    fit();
    const observer = new ResizeObserver(() => {
      if (el.clientWidth !== width) fit();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, maxHeight]);

  const change = (next: string) => {
    setInner(next);
    onValueChange?.(next);
  };

  const canSend = value.trim().length > 0 && !generating;
  const send = () => {
    if (!canSend) return;
    onSubmit?.(value.trim());
    change("");
  };

  return (
    <form
      className={cn("@container relative w-full max-w-[720px]", className)}
      onSubmit={(event) => {
        event.preventDefault();
        send();
      }}
      {...props}
    >
      <div
        className={cn(
          "relative flex cursor-text flex-col gap-2 rounded-2xl border bg-card px-3 pt-4 pb-3 shadow-sm transition-shadow",
          // The focus ring would hide the moving light.
          !generating && "has-[textarea:focus-visible]:ring-2 has-[textarea:focus-visible]:ring-ring",
        )}
        onClick={(event) => {
          if (!(event.target as HTMLElement).closest("button, input, textarea, [role=menu]")) textarea.current?.focus();
        }}
      >
        <AnimatePresence>
          {generating ? (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -inset-px overflow-hidden rounded-[inherit] p-[1.5px] [mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute top-1/2 left-1/2 aspect-square w-[120%] -translate-x-1/2 -translate-y-1/2">
                <div className="size-full animate-spin bg-[conic-gradient(transparent_55%,var(--chart-4)_75%,var(--primary)_92%,transparent)] [animation-duration:3s] motion-reduce:animate-none" />
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <div className="relative px-2">
          <textarea
            ref={textarea}
            rows={2}
            value={value}
            aria-label={label}
            placeholder={prompts[0]}
            onChange={(event) => change(event.target.value)}
            onKeyDown={(event) => {
              if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
              event.preventDefault();
              send();
            }}
            className={cn(
              "block min-h-12 w-full resize-none bg-transparent text-base leading-normal text-foreground outline-none placeholder:text-muted-foreground",
              rotates && "placeholder:text-transparent",
            )}
          />
          {rotates && empty ? (
            <div aria-hidden className="pointer-events-none absolute inset-x-2 top-0 h-6 overflow-hidden">
              <AnimatePresence initial={false}>
                <motion.span
                  key={turn}
                  className="absolute inset-x-0 truncate text-base leading-normal text-muted-foreground"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  {prompts[turn % prompts.length]}
                </motion.span>
              </AnimatePresence>
            </div>
          ) : null}
        </div>

        <div className="flex items-center justify-between gap-1">
          <div className="flex shrink-0 items-center gap-1">
            {onAttach ? (
              <>
                <input
                  ref={file}
                  type="file"
                  multiple
                  accept={accept}
                  hidden
                  onChange={(event) => {
                    const files = Array.from(event.target.files ?? []);
                    event.target.value = "";
                    if (files.length) onAttach(files);
                  }}
                />
                <button type="button" aria-label="Attach files" className={iconButton} onClick={() => file.current?.click()}>
                  <Plus className="size-5" strokeWidth={1.5} aria-hidden />
                </button>
              </>
            ) : null}
            {onThinkingChange ? (
              <button
                type="button"
                aria-label="Think"
                aria-pressed={thinking}
                onClick={() => onThinkingChange(!thinking)}
                className={cn(
                  iconButton,
                  "gap-2 text-sm font-medium @sm:w-auto @sm:px-4",
                  thinking && "bg-accent text-accent-foreground hover:bg-accent",
                )}
              >
                <motion.span
                  className="flex"
                  animate={thinking && !reduce ? { rotate: [0, -14, 10, 0], scale: [1, 1.2, 1] } : { rotate: 0, scale: 1 }}
                  transition={{ duration: 0.45 }}
                >
                  <Lightbulb className="size-4" strokeWidth={1.5} aria-hidden />
                </motion.span>
                <span className="hidden @sm:inline">Think</span>
              </button>
            ) : null}
          </div>

          <div className="flex min-w-0 items-center gap-1">
            {model}
            {onListeningChange ? (
              <button
                type="button"
                aria-label="Voice input"
                aria-pressed={listening}
                onClick={() => onListeningChange(!listening)}
                className={cn(iconButton, listening && "bg-accent text-accent-foreground hover:bg-accent")}
              >
                {listening ? (
                  <span aria-hidden className="flex h-4 items-center gap-0.5">
                    {[0.5, 1, 0.7, 0.9].map((peak, i) => (
                      <motion.span
                        key={i}
                        className="h-full w-0.5 rounded-full bg-current"
                        initial={{ scaleY: peak }}
                        animate={reduce ? { scaleY: peak } : { scaleY: [0.25, peak, 0.35, peak * 0.8, 0.25] }}
                        transition={reduce ? undefined : { duration: 0.9 + i * 0.12, repeat: Infinity, ease: "easeInOut" }}
                      />
                    ))}
                  </span>
                ) : (
                  <Mic className="size-5" strokeWidth={1.5} aria-hidden />
                )}
              </button>
            ) : null}
            <motion.button
              // The same button stays mounted, so focus is kept when send turns into stop.
              type={generating ? "button" : "submit"}
              aria-label={generating ? "Stop" : "Send"}
              // aria-disabled keeps keyboard focus on the button after the prompt is cleared.
              aria-disabled={!generating && !canSend}
              onClick={
                generating
                  ? (event) => {
                      event.preventDefault();
                      onStop?.();
                    }
                  : undefined
              }
              whileTap={reduce || (!generating && !canSend) ? undefined : { scale: 0.88 }}
              className={cn(
                "relative flex size-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card focus-visible:outline-none",
                generating
                  ? "cursor-pointer bg-foreground text-background"
                  : canSend
                    ? "cursor-pointer bg-primary text-primary-foreground"
                    : "cursor-not-allowed bg-muted text-muted-foreground",
              )}
            >
              <AnimatePresence initial={false}>
                <motion.span
                  key={generating ? "stop" : "send"}
                  aria-hidden
                  className="absolute flex"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4, y: generating ? 0 : 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4, y: generating ? 0 : -12 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                >
                  {generating ? (
                    <span className="size-3 rounded-[3px] bg-current" />
                  ) : (
                    <ArrowUp className="size-[18px]" strokeWidth={1.5} />
                  )}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>
    </form>
  );
}
