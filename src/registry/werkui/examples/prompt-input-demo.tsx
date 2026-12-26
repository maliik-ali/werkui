"use client";

import * as React from "react";
import { ChartColumn, Lightbulb, PenLine, SquareCode } from "lucide-react";
import { ModelSelector } from "@/registry/werkui/model-selector";
import { PromptInput } from "@/registry/werkui/prompt-input";
import { PromptSuggestions } from "@/registry/werkui/prompt-suggestions";

const models = [
  { id: "fast", name: "Werk Fast", description: "Quick answers for everyday tasks" },
  { id: "pro", name: "Werk Pro", description: "Best for writing, code and analysis" },
  { id: "reason", name: "Werk Reason", description: "Thinks step by step on hard problems", badge: "New" },
];

const suggestions = [
  { label: "Write an email", prompt: "Write a launch email for our new pricing page", icon: <PenLine /> },
  { label: "Analyze a CSV", prompt: "Find the three biggest changes in this CSV", icon: <ChartColumn /> },
  { label: "Fix a bug", prompt: "Help me fix a flaky checkout test", icon: <SquareCode /> },
  { label: "Brainstorm names", prompt: "Brainstorm ten names for an analytics tool", icon: <Lightbulb /> },
];

export default function PromptInputDemo() {
  const input = React.useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = React.useState("");
  const [generating, setGenerating] = React.useState(false);
  const [thinking, setThinking] = React.useState(false);
  const [listening, setListening] = React.useState(false);
  const [files, setFiles] = React.useState(0);

  // Stands in for a streaming answer.
  React.useEffect(() => {
    if (!generating) return;
    const id = window.setTimeout(() => setGenerating(false), 5000);
    return () => window.clearTimeout(id);
  }, [generating]);

  return (
    <div className="flex w-full max-w-[720px] flex-col items-center gap-5">
      <PromptInput
        inputRef={input}
        value={value}
        onValueChange={setValue}
        onSubmit={() => {
          setGenerating(true);
          setFiles(0);
        }}
        generating={generating}
        onStop={() => setGenerating(false)}
        placeholder={["Ask WerkUI anything…", "Draft a launch plan with owners…", "Turn this CSV into a chart…"]}
        onAttach={(picked) => setFiles((n) => n + picked.length)}
        thinking={thinking}
        onThinkingChange={setThinking}
        listening={listening}
        onListeningChange={setListening}
        model={<ModelSelector models={models} defaultValue="pro" />}
      />
      <PromptSuggestions
        suggestions={suggestions}
        onSelect={(prompt) => {
          setValue(prompt);
          input.current?.focus();
        }}
      />
      <p aria-live="polite" className="h-5 text-sm text-muted-foreground">
        {generating ? "Generating…" : files > 0 ? `${files} ${files === 1 ? "file" : "files"} attached` : ""}
      </p>
    </div>
  );
}
