import { GradientPanel, type GradientTone } from "@/registry/werkui/gradient-panel";

const tones: GradientTone[] = ["brand", "sky", "dusk", "sunset", "mint"];

export default function GradientPanelDemo() {
  return (
    <div className="grid w-full max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
      {tones.map((tone) => (
        <GradientPanel
          key={tone}
          tone={tone}
          className={tone === "brand" ? "col-span-2 flex h-64 items-start p-6 sm:col-span-4 sm:h-72" : "flex h-40 items-start p-5"}
        >
          <p className="font-medium">{tone}</p>
        </GradientPanel>
      ))}
    </div>
  );
}
