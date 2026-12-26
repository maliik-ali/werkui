import { site } from "@/lib/site";

/** One prompt people paste into a coding agent. */
export const agentPrompt = `Build this page with WerkUI, a React and Tailwind CSS design system.
Read ${site.url}/llms.txt for the list of components.
Install what you need with the shadcn CLI and use theme tokens only.`;

export const registryConfig = `{
  "registries": {
    "@werkui": "${site.url}/r/{name}.json"
  }
}`;

export const mcpConfig = `{
  "mcpServers": {
    "shadcn": {
      "command": "npx",
      "args": ["shadcn@latest", "mcp"]
    }
  }
}`;

export const agentRules = `## UI

- Use WerkUI components before writing new UI. The list is at ${site.url}/llms.txt.
- Install a component with \`npx shadcn@latest add @werkui/<name>\`. Do not retype its code.
- Read the installed file for its props, then edit it if the design needs it.
- Use theme tokens such as bg-card and text-muted-foreground, never fixed colours.
- Check every page in light and dark mode and at phone width.`;
