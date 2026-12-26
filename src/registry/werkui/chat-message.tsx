"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, CircleAlert, Copy, RefreshCw, Sparkles, ThumbsDown, ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { AILoader } from "@/components/ui/ai-loader";

export type ChatFeedback = "up" | "down" | null;

export interface ChatMessageProps extends Omit<React.ComponentProps<"div">, "role"> {
  /** Who wrote the message. */
  from: "user" | "assistant";
  /** done: finished. loading: no words yet. streaming: words are arriving. error: the answer failed. */
  status?: "done" | "loading" | "streaming" | "error";
  /** Replaces the default AI avatar. Pass null to hide it. */
  avatar?: React.ReactNode;
  /** Slot above the text, usually Attachments. */
  attachments?: React.ReactNode;
  /** Replaces the default loader while status is "loading". */
  loader?: React.ReactNode;
  /** Text shown when status is "error". */
  errorMessage?: string;
  /** Shows the copy button and is what it copies. */
  copyText?: string;
  /** The chosen thumb, when controlled. */
  feedback?: ChatFeedback;
  /** Shows the thumbs. Called with the new choice, or null when it is taken back. */
  onFeedbackChange?: (feedback: ChatFeedback) => void;
  /** Shows the try again button, under an answer and in the error. */
  onRetry?: () => void;
}

const ease = [0.16, 1, 0.3, 1] as const;
const focus = "focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";
const action = cn(
  "flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
  focus,
);

const prose =
  "min-w-0 text-base leading-normal break-words text-foreground [&_a]:underline [&_a]:underline-offset-4 [&_code]:rounded-sm [&_code]:bg-muted [&_code]:px-1 [&_code]:font-mono [&_code]:text-[0.9em] [&_li]:pl-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_pre]:overflow-x-auto [&_ul]:list-disc [&_ul]:pl-5 [&>*+*]:mt-3";

/** Splits plain text into words that fade in as they arrive. */
function StreamedText({ text }: { text: string }) {
  return (
    <p className="whitespace-pre-wrap">
      {text.split(/(?<=\s)(?=\S)/).map((word, i) => (
        <motion.span key={i} initial={{ opacity: 0, filter: "blur(4px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ duration: 0.35 }}>
          {word}
        </motion.span>
      ))}
    </p>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  return (
    <button
      type="button"
      aria-label={copied ? "Copied" : "Copy"}
      className={action}
      onClick={() => {
        navigator.clipboard?.writeText(text).then(
          () => setCopied(true),
          () => {},
        );
      }}
    >
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={copied ? "copied" : "copy"}
          aria-hidden
          className="flex"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.18 }}
        >
          {copied ? <Check className="size-4" strokeWidth={1.5} /> : <Copy className="size-4" strokeWidth={1.5} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

/**
 * One message in an AI chat. User messages sit on the right in a bubble;
 * answers sit on the left without one, so long text stays easy to read.
 */
export function ChatMessage({
  from,
  status = "done",
  avatar,
  attachments,
  loader,
  errorMessage = "The answer stopped before it finished.",
  copyText,
  feedback: controlled,
  onFeedbackChange,
  onRetry,
  className,
  children,
  ...props
}: ChatMessageProps) {
  const reduce = useReducedMotion();
  const [inner, setInner] = React.useState<ChatFeedback>(null);
  const feedback = controlled === undefined ? inner : controlled;
  const user = from === "user";

  const vote = (next: "up" | "down") => {
    const value = feedback === next ? null : next;
    setInner(value);
    onFeedbackChange?.(value);
  };

  const hasContent = children !== undefined && children !== null && children !== "";
  const hasActions = copyText !== undefined || onFeedbackChange !== undefined || onRetry !== undefined;

  return (
    <div data-from={from} data-status={status} className={cn("@container w-full", className)} {...props}>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 12, scale: user ? 0.97 : 1 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease }}
        className={cn(
          user ? "flex origin-bottom-right flex-col items-end gap-2" : "flex flex-col gap-2 @md:flex-row @md:gap-3",
          !user && (status === "loading" || status === "error") && !hasContent && "@md:items-center",
        )}
      >
        <span className="sr-only">{user ? "You said:" : "The assistant said:"}</span>

        {user ? (
          <>
            {attachments}
            {hasContent ? (
              <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-3 text-base leading-normal break-words whitespace-pre-wrap text-primary-foreground">
                {children}
              </div>
            ) : null}
          </>
        ) : (
          <>
            {avatar === undefined ? (
              <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Sparkles className="size-4" strokeWidth={1.5} />
              </span>
            ) : (
              avatar
            )}
            <div className={cn("flex min-w-0 flex-1 flex-col gap-3", hasContent && "@md:pt-1")}>
              {attachments}
              {status === "loading" ? (loader ?? <AILoader variant="thinking" showIcon={false} />) : null}
              {status !== "loading" && hasContent ? (
                <div className={prose} aria-busy={status === "streaming" || undefined}>
                  {typeof children !== "string" ? (
                    children
                  ) : status === "streaming" && !reduce ? (
                    <StreamedText text={children} />
                  ) : (
                    <p className="whitespace-pre-wrap">{children}</p>
                  )}
                </div>
              ) : null}
              {status === "error" ? (
                <div role="alert" className="flex flex-col items-start gap-3 rounded-xl bg-destructive/10 py-3 pr-3 pl-4 text-sm @md:flex-row @md:items-center">
                  <span className="flex min-w-0 flex-1 items-start gap-2">
                    <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" strokeWidth={1.5} aria-hidden />
                    {errorMessage}
                  </span>
                  {onRetry ? (
                    <button
                      type="button"
                      onClick={onRetry}
                      className={cn("h-8 shrink-0 cursor-pointer rounded-lg border bg-card px-3 text-xs font-medium transition-colors hover:bg-muted", focus)}
                    >
                      Try again
                    </button>
                  ) : null}
                </div>
              ) : null}
              {status === "done" && hasActions ? (
                <motion.div
                  className="-ml-2 flex items-center gap-1"
                  initial={reduce ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1, ease }}
                >
                  {copyText !== undefined ? <CopyButton text={copyText} /> : null}
                  {onFeedbackChange
                    ? (["up", "down"] as const).map((v) => {
                        const Icon = v === "up" ? ThumbsUp : ThumbsDown;
                        const on = feedback === v;
                        return (
                          <button
                            key={v}
                            type="button"
                            aria-label={v === "up" ? "Good answer" : "Bad answer"}
                            aria-pressed={on}
                            onClick={() => vote(v)}
                            className={cn(action, on && "text-foreground")}
                          >
                            <motion.span
                              className="flex"
                              animate={on && !reduce ? { rotate: [0, v === "up" ? -18 : 18, 0], scale: [1, 1.2, 1] } : { rotate: 0, scale: 1 }}
                              transition={{ duration: 0.4 }}
                            >
                              <Icon className={cn("size-4", on && "fill-current")} strokeWidth={1.5} aria-hidden />
                            </motion.span>
                          </button>
                        );
                      })
                    : null}
                  {onRetry ? (
                    <button type="button" aria-label="Try again" onClick={onRetry} className={cn(action, "group")}>
                      <RefreshCw
                        className="size-4 transition-transform duration-500 group-hover:rotate-180 motion-reduce:transition-none motion-reduce:group-hover:rotate-0"
                        strokeWidth={1.5}
                        aria-hidden
                      />
                    </button>
                  ) : null}
                </motion.div>
              ) : null}
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
