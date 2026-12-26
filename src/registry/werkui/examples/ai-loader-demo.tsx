"use client";

import * as React from "react";
import { AILoader, type AILoaderStep } from "@/registry/werkui/ai-loader";

const labels = ["Read pricing-notes.pdf", "Compare 3 pricing plans", "Write the summary"];

export default function AILoaderDemo() {
  const [current, setCurrent] = React.useState(1);

  // Stands in for the progress of a real agent.
  React.useEffect(() => {
    const id = window.setInterval(() => setCurrent((c) => (c + 1) % (labels.length + 1)), 1800);
    return () => window.clearInterval(id);
  }, []);

  const steps: AILoaderStep[] = labels.map((label, i) => ({
    label,
    status: i < current ? "done" : i === current ? "active" : "waiting",
  }));

  return (
    <div className="grid w-full max-w-md gap-8">
      <AILoader />
      <AILoader variant="thinking" />
      {/* The demo loops, so its changes are not announced. */}
      <AILoader variant="steps" steps={steps} aria-live="off" />
      <AILoader variant="skeleton" label="Loading the answer" />
    </div>
  );
}
