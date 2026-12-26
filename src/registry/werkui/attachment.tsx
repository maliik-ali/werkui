"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { CircleAlert, FileText, Image as ImageIcon, LoaderCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AttachmentProps extends Omit<HTMLMotionProps<"div">, "children"> {
  /** File name. */
  name: string;
  /** Second line, for example "PDF · 1.2 MB". Upload and error text replace it. */
  meta?: string;
  /** A card with the name, or a square thumbnail. */
  type?: "file" | "image";
  /** Image URL of the thumbnail. */
  src?: string;
  /** Icon of the file card. */
  icon?: React.ReactNode;
  status?: "ready" | "uploading" | "error";
  /** Upload progress from 0 to 100. */
  progress?: number;
  /** Text shown when status is "error". */
  errorMessage?: string;
  /** Turns the error text into a button that tries again. */
  onRetry?: () => void;
  /** Shows the remove button. */
  onRemove?: () => void;
}

const ease = [0.16, 1, 0.3, 1] as const;
const focus = "focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

function StatusIcon({ status, children }: { status: "ready" | "uploading" | "error"; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence initial={false}>
      <motion.span
        key={status}
        aria-hidden
        className="absolute flex [&>svg]:size-5 [&>svg]:[stroke-width:1.5]"
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.5 }}
        transition={{ duration: 0.25, ease }}
      >
        {status === "uploading" ? (
          <LoaderCircle className="animate-spin text-primary motion-reduce:animate-none" />
        ) : status === "error" ? (
          <CircleAlert className="text-destructive" />
        ) : (
          children
        )}
      </motion.span>
    </AnimatePresence>
  );
}

/**
 * A file or image added to a prompt, or shown in a sent message. Leave
 * onRemove out once the message is sent.
 */
export function Attachment({
  name,
  meta,
  type = "file",
  src,
  icon,
  status = "ready",
  progress,
  errorMessage = "Upload failed",
  onRetry,
  onRemove,
  className,
  ...props
}: AttachmentProps) {
  const reduce = useReducedMotion();
  const error = status === "error";
  const percent = progress === undefined ? undefined : Math.round(Math.min(100, Math.max(0, progress)));
  const image = type === "image";

  const enter: HTMLMotionProps<"div"> = {
    layout: reduce ? false : "position",
    initial: reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 6 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92 },
    transition: { duration: 0.3, ease },
  };

  if (image) {
    const state = status === "uploading" ? `Uploading${percent === undefined ? "" : `, ${percent}%`}` : error ? errorMessage : "";
    const tile = (
      <>
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={name}
            className={cn("size-full rounded-[inherit] object-cover transition-opacity", status !== "ready" && "opacity-30")}
          />
        ) : (
          <span className="sr-only">{name}</span>
        )}
        {src && status === "ready" ? null : (
          <StatusIcon status={status}>
            <ImageIcon className="text-muted-foreground" />
          </StatusIcon>
        )}
      </>
    );
    const box = cn(
      "relative flex size-16 items-center justify-center rounded-xl border bg-muted",
      error && "border-destructive bg-destructive/10",
    );
    return (
      <motion.div {...enter} className={cn("relative size-16 shrink-0", className)} {...props}>
        {error && onRetry ? (
          <button type="button" aria-label={`${name}: ${errorMessage}, try again`} title={`${errorMessage}, try again`} onClick={onRetry} className={cn(box, "cursor-pointer", focus)}>
            {tile}
          </button>
        ) : (
          <div className={box} title={state || undefined}>
            {tile}
          </div>
        )}
        <span role="status" className="sr-only">
          {state}
        </span>
        {onRemove ? (
          <button
            type="button"
            aria-label={`Remove ${name}`}
            onClick={onRemove}
            className={cn(
              "absolute -top-2 -right-2 flex size-6 cursor-pointer items-center justify-center rounded-full bg-foreground text-background transition-transform hover:scale-110 motion-reduce:transition-none",
              focus,
            )}
          >
            <X className="size-3.5" strokeWidth={1.5} aria-hidden />
          </button>
        ) : null}
      </motion.div>
    );
  }

  return (
    <motion.div
      {...enter}
      className={cn(
        "flex w-[280px] max-w-full items-center gap-3 rounded-xl border bg-card p-2 text-left text-card-foreground shadow-sm transition-colors",
        error && "border-destructive",
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          "relative flex size-11 shrink-0 items-center justify-center rounded-md bg-muted transition-colors",
          error && "bg-destructive/10",
        )}
      >
        <StatusIcon status={status}>{icon ?? <FileText />}</StatusIcon>
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate text-sm font-medium" title={name}>
          {name}
        </span>
        {error ? (
          <span role="alert" className="truncate text-xs text-destructive">
            {errorMessage}
            {onRetry ? (
              <>
                {", "}
                <button type="button" onClick={onRetry} className={cn("cursor-pointer rounded-sm underline underline-offset-2", focus)}>
                  try again
                </button>
              </>
            ) : null}
          </span>
        ) : status === "uploading" ? (
          <>
            <span className="truncate text-xs text-muted-foreground tabular-nums">
              Uploading{percent === undefined ? "…" : `, ${percent}%`}
            </span>
            {percent === undefined ? null : (
              <span
                role="progressbar"
                aria-label={`Uploading ${name}`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percent}
                className="block h-1 overflow-hidden rounded-full bg-border"
              >
                <span
                  className="block h-full rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none"
                  style={{ width: `${percent}%` }}
                />
              </span>
            )}
          </>
        ) : meta ? (
          <span className="truncate text-xs text-muted-foreground">{meta}</span>
        ) : null}
      </div>
      {onRemove ? (
        <button
          type="button"
          aria-label={`Remove ${name}`}
          onClick={onRemove}
          className={cn("flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-muted", focus)}
        >
          <X className="size-4" strokeWidth={1.5} aria-hidden />
        </button>
      ) : null}
    </motion.div>
  );
}

/** Wraps attachments in a row, and lets removed ones animate out. Give each child a key. */
export function AttachmentList({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex min-w-0 flex-wrap items-center gap-3", className)} {...props}>
      <AnimatePresence initial={false} mode="popLayout">
        {children}
      </AnimatePresence>
    </div>
  );
}
