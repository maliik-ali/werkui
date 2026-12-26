import { PreviewFrame } from "@/registry/werkui/preview-frame";

export default function PreviewFrameDemo() {
  return (
    <PreviewFrame
      src="/preview/stat-card"
      title="Stat Card preview"
      schemes={[
        { id: "blue", name: "Blue", color: "oklch(0.55 0.23 264)" },
        { id: "black", name: "Black", color: "oklch(0.2 0.01 265)" },
      ]}
    />
  );
}
