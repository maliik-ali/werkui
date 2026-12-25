import { TokenSwatches } from "@/registry/werkui/token-swatches";

export default function TokenSwatchesDemo() {
  return (
    <TokenSwatches
      className="max-w-2xl"
      swatches={[
        { name: "Primary", token: "--primary" },
        { name: "Foreground", token: "--foreground" },
        { name: "Muted", token: "--muted" },
        { name: "Accent", token: "--accent" },
        { name: "Card", token: "--card" },
        { name: "Chart 1", token: "--chart-1" },
        { name: "Chart 2", token: "--chart-2" },
        { name: "Chart 3", token: "--chart-3" },
        { name: "Chart 4", token: "--chart-4" },
        { name: "Chart 5", token: "--chart-5" },
      ]}
    />
  );
}
