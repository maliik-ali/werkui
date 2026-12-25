import {
  Bell, Calendar, ChartColumn, CreditCard, Folder, Heart, House, Layers, Mail, MessageCircle, Search, Settings, Star, Users, Zap,
} from "lucide-react";
import {
  FoundationCard, FoundationGrid, IconSpecimen, ModeSpecimen, RadiusSpecimen, TypeSpecimen,
} from "@/registry/werkui/foundation-grid";
import { TokenSwatches } from "@/registry/werkui/token-swatches";

const swatches = [
  { name: "Primary", token: "--primary" },
  { name: "Foreground", token: "--foreground" },
  { name: "Background", token: "--background" },
  { name: "Card", token: "--card" },
  { name: "Accent", token: "--accent" },
  { name: "Chart 1", token: "--chart-1" },
  { name: "Chart 2", token: "--chart-2" },
  { name: "Chart 3", token: "--chart-3" },
  { name: "Chart 4", token: "--chart-4" },
  { name: "Chart 5", token: "--chart-5" },
];

export default function FoundationGridDemo() {
  return (
    <FoundationGrid>
      <FoundationCard
        size="wide"
        title="Colour"
        description="Named by role, not by shade. Set your brand once and every component picks it up."
      >
        <TokenSwatches swatches={swatches} className="grid-cols-2 sm:grid-cols-5" />
      </FoundationCard>
      <FoundationCard className="sm:col-span-2 lg:col-span-2" title="Typography" description="Geist for the interface, Geist Mono for code.">
        <TypeSpecimen
          styles={[
            { name: "Regular", className: "font-normal" },
            { name: "Medium", className: "font-medium" },
            { name: "Semibold", className: "font-semibold" },
            { name: "Mono", className: "font-mono" },
          ]}
        />
      </FoundationCard>
      <FoundationCard title="Shape" description="One radius value sets every corner size.">
        <RadiusSpecimen />
      </FoundationCard>
      <FoundationCard title="Icons" description="Lucide icons at one stroke width.">
        <IconSpecimen>
          <House /><Search /><Bell /><Mail /><Calendar />
          <ChartColumn /><CreditCard /><Users /><Folder /><Settings />
          <Star /><Heart /><Layers /><MessageCircle /><Zap />
        </IconSpecimen>
      </FoundationCard>
      <FoundationCard className="sm:col-span-2 lg:col-span-2" title="Light and dark" description="Every colour has a value for both modes.">
        <ModeSpecimen />
      </FoundationCard>
    </FoundationGrid>
  );
}
