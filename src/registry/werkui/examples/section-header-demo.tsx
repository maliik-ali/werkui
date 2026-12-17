import { Layers } from "lucide-react";
import { SectionHeader } from "@/registry/werkui/section-header";

export default function SectionHeaderDemo() {
  return (
    <SectionHeader
      icon={<Layers />}
      eyebrow="Components"
      title="Design fast. Build consistently."
      description="Every block shares the same tokens, spacing and type, so pages feel like one product."
    />
  );
}
