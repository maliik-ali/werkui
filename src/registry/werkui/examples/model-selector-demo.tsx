"use client";

import { ModelSelector } from "@/registry/werkui/model-selector";

export default function ModelSelectorDemo() {
  return (
    <ModelSelector
      align="center"
      defaultValue="pro"
      models={[
        { id: "fast", name: "Werk Fast", description: "Quick answers for everyday tasks" },
        { id: "pro", name: "Werk Pro", description: "Best for writing, code and analysis" },
        { id: "reason", name: "Werk Reason", description: "Thinks step by step on hard problems", badge: "New" },
      ]}
      onMore={() => {}}
    />
  );
}
