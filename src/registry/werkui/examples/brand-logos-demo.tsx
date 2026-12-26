import { AntigravityLogo, ClaudeLogo, CodexLogo, FigmaLogo, GrokLogo } from "@/registry/werkui/brand-logos";

const logos = [
  { name: "Claude", Logo: ClaudeLogo },
  { name: "Codex", Logo: CodexLogo },
  { name: "Antigravity", Logo: AntigravityLogo },
  { name: "Grok", Logo: GrokLogo },
  { name: "Figma", Logo: FigmaLogo },
];

export default function BrandLogosDemo() {
  return (
    <ul className="flex flex-wrap justify-center gap-3">
      {logos.map(({ name, Logo }) => (
        <li key={name} className="flex w-28 flex-col items-center gap-3 rounded-xl border bg-card p-4 text-sm font-medium">
          <Logo className="size-8" />
          {name}
        </li>
      ))}
    </ul>
  );
}
