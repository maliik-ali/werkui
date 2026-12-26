import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/site/code-block";
import { InstallCommand } from "@/components/site/install-command";
import { agentPrompt, agentRules, mcpConfig, registryConfig } from "@/lib/agents";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI agents",
  description: "Let Claude Code, Cursor, Codex and other coding agents find and install WerkUI components.",
};

const inline = "rounded bg-muted px-1.5 py-0.5 text-xs";
const heading = "mt-14 text-2xl font-medium tracking-tight";
const text = "mt-3 text-muted-foreground";
const link = "text-primary-text underline underline-offset-4";

export default function AgentsPage() {
  return (
    <div className="max-w-3xl py-10">
      <p className="text-sm text-muted-foreground">Docs / Getting Started</p>
      <h1 className="mt-2 text-4xl font-medium tracking-tight">AI agents</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        Claude Code, Cursor, Codex and other coding agents can find WerkUI components, install them and build pages with them.
      </p>

      <h2 className={heading}>Start with one prompt</h2>
      <p className={text}>Paste this into your agent and add what you want to build. It needs no setup beyond a React project with Tailwind CSS.</p>
      <div className="mt-4"><CodeBlock code={agentPrompt} lang="md" className="[&_pre]:whitespace-pre-wrap [&_pre]:pr-10" /></div>

      <h2 className={heading}>Add the registry</h2>
      <p className={text}>
        Add WerkUI to the <code className={inline}>components.json</code> file that <code className={inline}>shadcn init</code> creates. Keep the settings that are already there.
      </p>
      <div className="mt-4"><CodeBlock code={registryConfig} lang="json" /></div>
      <p className={text}>Component names now work without the full address:</p>
      <div className="mt-4"><InstallCommand command="npx shadcn@latest add @werkui/stat-card" /></div>

      <h2 className={heading}>Connect the MCP server</h2>
      <p className={text}>
        The shadcn MCP server lets an agent search every registry in your <code className={inline}>components.json</code>, WerkUI included. For Claude Code, run this in your project:
      </p>
      <div className="mt-4"><InstallCommand command="npx shadcn@latest mcp init --client claude" /></div>
      <p className={text}>
        For Cursor, add this to <code className={inline}>.cursor/mcp.json</code>:
      </p>
      <div className="mt-4"><CodeBlock code={mcpConfig} lang="json" /></div>
      <p className={text}>Restart the agent, then ask for something like &ldquo;Build a pricing page with WerkUI&rdquo;.</p>

      <h2 className={heading}>Add a rules file</h2>
      <p className={text}>
        Put this in <code className={inline}>CLAUDE.md</code> or <code className={inline}>AGENTS.md</code> so the agent reaches for WerkUI every time.
      </p>
      <div className="mt-4"><CodeBlock code={agentRules} lang="md" className="[&_pre]:whitespace-pre-wrap [&_pre]:pr-10" /></div>

      <h2 className={heading}>Files for agents</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
        <li><a href="/llms.txt" className={link}>llms.txt</a> lists every page and component with a one-line description.</li>
        <li><a href="/r/registry.json" className={link}>r/registry.json</a> is the index of everything you can install.</li>
        <li>
          <code className={inline}>{site.url}/r/&lt;name&gt;.json</code> holds one component: its source, packages and CSS.
        </li>
      </ul>
      <p className={text}>
        Prefer to look around yourself? <Link href="/docs/components" className={link}>Browse the components</Link>.
      </p>
    </div>
  );
}
