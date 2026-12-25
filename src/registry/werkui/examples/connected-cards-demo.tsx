import { Blocks, Check, Code2, Copy, FileCode2, Layers, LayoutTemplate, Moon, Palette, Rocket, SquareTerminal, SwatchBook } from "lucide-react";
import { ConnectedCards } from "@/registry/werkui/connected-cards";
import { MetricCard } from "@/registry/werkui/metric-card";

const tokens = [
  { name: "--primary", className: "bg-primary" },
  { name: "--accent", className: "bg-accent" },
  { name: "--chart-2", className: "bg-chart-2" },
];

const files = ["navbar.tsx", "hero-section.tsx", "metric-card.tsx"];

export default function ConnectedCardsDemo() {
  return (
    <ConnectedCards
      items={[
        {
          title: "Theme",
          description: "Set your brand once, in one file.",
          tone: "sky",
          points: [
            { icon: <Palette />, label: "Pick your colours" },
            { icon: <SwatchBook />, label: "Set the radius and type" },
            { icon: <Moon />, label: "Dark mode comes with it" },
          ],
          media: (
            <ul className="flex flex-col gap-2">
              {tokens.map((token) => (
                <li key={token.name} className="flex items-center gap-3 rounded-xl bg-muted p-2.5">
                  <span className={`size-7 rounded-lg ring-1 ring-inset ring-foreground/10 ${token.className}`} />
                  <code className="text-sm">{token.name}</code>
                </li>
              ))}
            </ul>
          ),
        },
        {
          title: "Install",
          description: "Add a component with one command.",
          tone: "dusk",
          points: [
            { icon: <SquareTerminal />, label: "Run the install command" },
            { icon: <Copy />, label: "The source lands in your project" },
            { icon: <Check />, label: "It already matches your theme" },
          ],
          media: <MetricCard label="Active users" value="23.6K" delta={12.6} className="border-0 p-0 shadow-none" />,
        },
        {
          title: "Compose",
          description: "Put sections together into a page.",
          tone: "mint",
          points: [
            { icon: <Blocks />, label: "Start from a section" },
            { icon: <Layers />, label: "Stack the next one" },
            { icon: <LayoutTemplate />, label: "Or start from a template" },
          ],
          media: (
            <div className="flex flex-col gap-2 text-center text-sm font-medium">
              <span className="rounded-xl bg-muted py-2">Navbar</span>
              <span className="rounded-xl bg-primary py-5 text-primary-foreground">Hero</span>
              <span className="grid grid-cols-3 gap-2">
                {["Plan", "Price", "FAQ"].map((name) => (
                  <span key={name} className="rounded-xl bg-muted py-2">{name}</span>
                ))}
              </span>
            </div>
          ),
        },
        {
          title: "Own it",
          description: "The code is yours to change.",
          tone: "sunset",
          points: [
            { icon: <Code2 />, label: "Edit any file" },
            { icon: <FileCode2 />, label: "Plain React and Tailwind" },
            { icon: <Rocket />, label: "Ship without a new package" },
          ],
          media: (
            <ul className="flex flex-col gap-2">
              {files.map((file) => (
                <li key={file} className="flex items-center gap-3 rounded-xl bg-muted p-2.5">
                  <FileCode2 className="size-5 shrink-0 text-primary-text" />
                  <code className="truncate text-sm">{file}</code>
                </li>
              ))}
            </ul>
          ),
        },
      ]}
    />
  );
}
