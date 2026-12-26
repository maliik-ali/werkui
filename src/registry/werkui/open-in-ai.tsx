"use client";

import * as React from "react";
import { Menu } from "@base-ui/react/menu";
import { Check, ChevronDown, Copy } from "lucide-react";
import { AntigravityLogo, ClaudeLogo, CodexLogo, GrokLogo } from "@/components/ui/brand-logos";
import { cn } from "@/lib/utils";

export type AiTool = {
  name: string;
  /** Address of a new chat. {prompt} is replaced by the encoded prompt. */
  href: string;
  icon?: React.ReactNode;
};

/** Claude opens in the browser. The others open their desktop app. Every tool waits for the visitor to press send. */
export const aiTools: AiTool[] = [
  { name: "Claude", href: "https://claude.ai/new?q={prompt}", icon: <ClaudeLogo /> },
  { name: "Codex", href: "codex://threads/new?prompt={prompt}", icon: <CodexLogo /> },
  { name: "Antigravity", href: "antigravity://chat?prompt={prompt}", icon: <AntigravityLogo /> },
  { name: "Grok Bot", href: "grokbot://app/v1/prompt?text={prompt}", icon: <GrokLogo /> },
];

export interface OpenInAiProps extends Omit<React.ComponentProps<"div">, "children"> {
  /** Text the visitor starts the chat with. */
  prompt: string;
  /** The first tool is the main button. All of them are in the menu. */
  tools?: AiTool[];
  /** Text before the name of the tool. */
  label?: string;
  /** Text of the last row, which copies the prompt. */
  copyLabel?: string;
  /** Called after the prompt was copied. */
  onCopied?: () => void;
}

const row =
  "flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm outline-none select-none data-highlighted:bg-muted [&_svg]:size-4 [&_svg]:shrink-0";
const part =
  "inline-flex h-full cursor-pointer items-center transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset";

/** A split button that opens a ready prompt in an AI tool. The menu has every tool and a copy action. */
export function OpenInAi({
  prompt,
  tools = aiTools,
  label = "Open with",
  copyLabel = "Copy prompt",
  onCopied,
  className,
  ...props
}: OpenInAiProps) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  React.useEffect(() => () => clearTimeout(timer.current), []);

  const main = tools[0];
  const link = (tool: AiTool) => ({
    href: tool.href.replace("{prompt}", () => encodeURIComponent(prompt)),
    // An app link in a new tab would leave an empty tab behind.
    ...(tool.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {}),
  });

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      return; // The clipboard is not available.
    }
    setCopied(true);
    onCopied?.();
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className={cn("inline-flex h-9 items-stretch overflow-hidden rounded-lg border bg-card text-sm font-medium text-foreground", className)} {...props}>
      {main ? (
        <a {...link(main)} className={cn(part, "gap-2 rounded-l-[calc(var(--radius-lg)-1px)] px-3 whitespace-nowrap [&_svg]:size-4 [&_svg]:shrink-0")}>
          {main.icon ? <span aria-hidden className="contents">{main.icon}</span> : null}
          {label} {main.name}
        </a>
      ) : null}
      <Menu.Root modal={false}>
        <Menu.Trigger
          aria-label="More ways to use this prompt"
          className={cn(part, "group rounded-r-[calc(var(--radius-lg)-1px)] border-l px-2 data-popup-open:bg-muted")}
        >
          {copied ? (
            <Check className="size-4 text-primary-text" strokeWidth={1.5} aria-hidden />
          ) : (
            <ChevronDown
              className="size-4 text-muted-foreground transition-transform duration-200 group-data-popup-open:rotate-180 motion-reduce:transition-none"
              strokeWidth={1.5}
              aria-hidden
            />
          )}
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner align="end" sideOffset={8} collisionPadding={16} className="z-50 outline-none">
            <Menu.Popup className="flex w-56 max-w-(--available-width) origin-(--transform-origin) flex-col gap-0.5 rounded-xl border bg-popover p-1.5 text-popover-foreground shadow-lg transition-[opacity,scale,translate] duration-200 ease-out outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:-translate-y-1 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none">
              {tools.map((tool) => (
                <Menu.LinkItem key={tool.name} {...link(tool)} closeOnClick className={row}>
                  {tool.icon ? <span aria-hidden className="contents">{tool.icon}</span> : null}
                  {label} {tool.name}
                </Menu.LinkItem>
              ))}
              {tools.length > 0 ? <Menu.Separator className="my-0.5 h-px shrink-0 bg-border" /> : null}
              <Menu.Item onClick={copy} className={row}>
                <Copy aria-hidden className="text-muted-foreground" strokeWidth={1.5} />
                {copyLabel}
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
      <span role="status" className="sr-only">
        {copied ? "Prompt copied" : ""}
      </span>
    </div>
  );
}
