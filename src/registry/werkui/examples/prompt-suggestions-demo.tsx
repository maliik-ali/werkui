"use client";

import * as React from "react";
import { ChartColumn, Lightbulb, PenLine, SquareCode } from "lucide-react";
import { PromptSuggestions } from "@/registry/werkui/prompt-suggestions";

const suggestions = [
  { label: "Write a launch email", icon: <PenLine /> },
  { label: "Analyze a CSV", icon: <ChartColumn /> },
  { label: "Fix a bug", icon: <SquareCode /> },
  { label: "Brainstorm names", icon: <Lightbulb /> },
];

export default function PromptSuggestionsDemo() {
  const [picked, setPicked] = React.useState("");
  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-8">
      <PromptSuggestions suggestions={suggestions} onSelect={setPicked} />
      <PromptSuggestions aria-label="Suggestions as rows" variant="row" suggestions={suggestions.slice(0, 3)} onSelect={setPicked} />
      <p aria-live="polite" className="h-5 text-sm text-muted-foreground">
        {picked ? `Picked: ${picked}` : "Pick a suggestion"}
      </p>
    </div>
  );
}
