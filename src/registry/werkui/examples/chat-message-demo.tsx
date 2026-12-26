"use client";

import * as React from "react";
import { Attachment } from "@/registry/werkui/attachment";
import { ChatMessage } from "@/registry/werkui/chat-message";
import { PromptInput } from "@/registry/werkui/prompt-input";

type Message = { from: "user" | "assistant"; text: string; status?: "loading" | "streaming" | "done" };

const answers = [
  "Launch the Team plan first. It solves the problem your notes mention most, and it is the easiest to explain on a pricing page.",
  "This is a scripted demo, so I can't answer that one. Connect your own model and stream its words into ChatMessage.",
];

export default function ChatMessageDemo() {
  const log = React.useRef<HTMLDivElement>(null);
  const [messages, setMessages] = React.useState<Message[]>([
    { from: "user", text: "Compare these three pricing plans and tell me which one to launch first." },
    { from: "assistant", text: "", status: "loading" },
  ]);

  const last = messages[messages.length - 1];
  const busy = last.status === "loading" || last.status === "streaming";

  // Stands in for a streaming answer: a short wait, then a word at a time.
  React.useEffect(() => {
    if (!busy) return;
    const answer = messages.length > 2 ? answers[1] : answers[0];
    const id = window.setTimeout(
      () => {
        const words = answer.split(" ");
        const next = last.text ? last.text.split(" ").length + 1 : 1;
        setMessages((m) => [
          ...m.slice(0, -1),
          { from: "assistant", text: words.slice(0, next).join(" "), status: next >= words.length ? "done" : "streaming" },
        ]);
      },
      last.status === "loading" ? 1800 : 70,
    );
    return () => window.clearTimeout(id);
  }, [busy, last, messages.length]);

  React.useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages]);

  return (
    <div className="flex w-full max-w-[720px] flex-col gap-6">
      <div
        ref={log}
        role="log"
        aria-label="Conversation"
        tabIndex={0}
        className="flex h-[300px] flex-col gap-6 overflow-x-hidden overflow-y-auto rounded-xl p-1 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        {messages.map((m, i) => (
          <ChatMessage
            key={i}
            from={m.from}
            status={m.status}
            attachments={i === 0 ? <Attachment name="pricing-notes.pdf" meta="PDF · 1.2 MB" /> : undefined}
            {...(m.from === "assistant" && {
              copyText: m.text,
              onFeedbackChange: () => {},
              onRetry:
                i === messages.length - 1
                  ? () => setMessages((all) => [...all.slice(0, -1), { from: "assistant", text: "", status: "loading" }])
                  : undefined,
            })}
          >
            {m.text}
          </ChatMessage>
        ))}
      </div>
      <PromptInput
        placeholder="Reply to WerkUI…"
        generating={busy}
        onStop={() => setMessages((m) => [...m.slice(0, -1), { ...last, text: last.text || "Stopped.", status: "done" }])}
        onSubmit={(text) => setMessages((m) => [...m, { from: "user", text }, { from: "assistant", text: "", status: "loading" }])}
      />
    </div>
  );
}
