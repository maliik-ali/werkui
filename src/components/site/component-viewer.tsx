"use client";

import { useTheme } from "next-themes";
import { useState } from "react";
import { CodeFrame } from "./code-frame";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { colorSchemes } from "@/lib/color-schemes";
import { site } from "@/lib/site";
import { FigmaLogo } from "@/registry/werkui/brand-logos";
import { OpenInAi } from "@/registry/werkui/open-in-ai";
import { PreviewFrame, previewDevices } from "@/registry/werkui/preview-frame";

const fluidDevices = previewDevices.map((d, i) => (i === 0 ? { ...d, width: undefined } : d));

export function ComponentViewer({
  slug,
  title,
  prompt,
  figma,
  fluid,
  codeHtml,
  source,
}: {
  slug: string;
  title: string;
  prompt: string;
  /** Address of the component in the Figma library. */
  figma?: string;
  /** Small components keep their real size on desktop instead of being scaled down with a wide page. */
  fluid?: boolean;
  codeHtml: string;
  source: string;
}) {
  const { resolvedTheme } = useTheme();
  const [scheme, setScheme] = useState(colorSchemes[0].id);

  return (
    <Tabs defaultValue="preview" className="w-full">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <TabsList variant="line">
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        <div className="flex items-center gap-2">
          {figma && (
            <a
              href={figma}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${title} in Figma`}
              className="inline-flex h-9 items-center gap-2 rounded-lg border bg-card px-3 text-sm font-medium transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <FigmaLogo className="size-4" /> Figma
            </a>
          )}
          <OpenInAi prompt={scheme === colorSchemes[0].id ? prompt : `${prompt}\nPut these colours in globals.css: ${site.url}/schemes/${scheme}`} />
        </div>
      </div>
      <TabsContent value="preview" keepMounted className="data-hidden:hidden">
        <PreviewFrame
          src={`/preview/${slug}`}
          title={`${title} preview`}
          devices={fluid ? fluidDevices : previewDevices}
          schemes={colorSchemes}
          scheme={scheme}
          onSchemeChange={setScheme}
          dark={resolvedTheme === "dark"}
        />
      </TabsContent>
      <TabsContent value="code">
        <CodeFrame html={codeHtml} source={source} />
      </TabsContent>
    </Tabs>
  );
}
