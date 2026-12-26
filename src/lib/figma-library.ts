/**
 * Address of the free WerkUI Figma file. Its node ids are the same as in the library.
 * If it is empty, the docs show no Figma button. Never put the private library here: it holds the paid screens.
 */
const file: string = "https://www.figma.com/design/N9WyqKrW3tWkKZWKrutSTd/WerkUI-Free";

/** Node of each component that has a Figma version. Add a line when a new one is drawn. */
const nodes: Record<string, string> = {
  "ai-prompt-hero": "164:791",
  "area-chart-card": "26:133",
  avatar: "24:178",
  "bar-chart-card": "65:902",
  "data-table": "28:269",
  "gauge-chart-card": "27:51",
  "insight-card": "109:311",
  "metric-card": "25:86",
  "model-selector": "137:45",
  "open-in-ai": "167:50",
  "page-header": "23:20",
  "preview-frame": "167:120",
  "progress-list": "27:80",
  "prompt-input": "138:132",
  "prompt-suggestions": "137:103",
  select: "24:132",
  sidebar: "21:152",
  "sparkline-card": "27:50",
  "stat-card": "16:60",
};

export const figmaUrl = (slug: string) => (file && nodes[slug] ? `${file}?node-id=${nodes[slug].replace(":", "-")}` : undefined);
