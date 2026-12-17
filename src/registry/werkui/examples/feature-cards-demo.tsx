import { Accessibility, Moon, Rocket } from "lucide-react";
import { FeatureCards } from "@/registry/werkui/feature-cards";

export default function FeatureCardsDemo() {
  return (
    <FeatureCards
      className="max-w-5xl"
      items={[
        { icon: <Rocket />, title: "Fast by default", description: "Server components first, motion only where it adds something.", href: "#", linkLabel: "Learn more" },
        { icon: <Moon />, title: "Light and dark", description: "Built on theme tokens, so every card follows your palette.", href: "#", linkLabel: "Theming" },
        { icon: <Accessibility />, title: "Accessible", description: "Semantic markup, visible focus and reduced-motion support.", badge: "AA" },
      ]}
    />
  );
}
