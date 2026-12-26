import { PreviewFrame } from "@/registry/werkui/preview-frame";

export default function PreviewFrameDemo() {
  return (
    <PreviewFrame
      src="/preview/stat-card"
      title="Stat Card preview"
      schemes={[
        { id: "blue", name: "Blue", color: "oklch(0.55 0.23 264)", palette: ["oklch(0.965 0.003 265)", "oklch(0.965 0.02 264)", "oklch(0.89 0.06 264)", "oklch(0.55 0.23 264)"] },
        { id: "black", name: "Black", color: "oklch(0.2 0.01 265)", palette: ["oklch(0.965 0.003 265)", "oklch(0.965 0.002 265)", "oklch(0.89 0.006 265)", "oklch(0.2 0.01 265)"] },
      ]}
    />
  );
}
