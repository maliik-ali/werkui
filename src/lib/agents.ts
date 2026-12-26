import type { RegistryComponent } from "@/lib/components-registry";
import { installCommand, site } from "@/lib/site";

/** One prompt people paste into a coding agent. */
export const agentPrompt = `Build this page with WerkUI, a React and Tailwind CSS design system.
Read ${site.url}/llms.txt for the list of components.
Install what you need with the shadcn CLI and use theme tokens only.`;

/** Prompt of the "Open with" button on a component page. */
export const componentPrompt = (c: RegistryComponent) => `Add the WerkUI ${c.title} component to my project.
${c.description}
Install it with: ${installCommand(c.slug)}
The example, code and props are at ${site.url}/docs/components/${c.slug}
It is a React component for Tailwind CSS v4. Do not retype its code. Use theme tokens only, never fixed colours.`;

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
