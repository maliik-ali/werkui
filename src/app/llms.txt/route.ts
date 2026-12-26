import { componentGroups } from "@/lib/components-registry";
import { site } from "@/lib/site";
import { templates } from "@/lib/templates";

/** The site as plain Markdown for AI agents. See https://llmstxt.org */
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "Components are copied into the project as source code. They need React, Tailwind CSS v4 and the `cn` helper that `npx shadcn@latest init` creates.",
    "",
    `Install a component: \`npx shadcn@latest add ${site.url}/r/<name>.json\``,
    "",
    `The JSON file at that address also holds the full source, the npm packages and the CSS it needs. An index of every file is at ${site.url}/r/registry.json.`,
    "",
    "## Docs",
    "",
    `- [Introduction](${site.url}/docs): What WerkUI is and how it works`,
    `- [Installation](${site.url}/docs/installation): Set up a Next.js, Vite or Remix project`,
    `- [AI agents](${site.url}/docs/agents): Registry, MCP and rules file setup`,
    `- [Pricing](${site.url}/pricing): What is free and how WerkUI compares`,
    ...componentGroups.flatMap((group) => [
      "",
      `## Components: ${group.category}`,
      "",
      ...group.items.map((c) => `- [${c.title}](${site.url}/docs/components/${c.slug}) (\`${c.slug}\`): ${c.description}`),
    ]),
    "",
    "## Templates",
    "",
    ...templates.map((t) => `- [${t.title}](${site.url}/templates/${t.slug}): ${t.description} Built from ${t.uses.map((u) => `\`${u}\``).join(", ")}.`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
