import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { components, getComponent } from "@/lib/components-registry";
import { colorSchemes, schemeCss } from "@/lib/color-schemes";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return components.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = getComponent((await params).slug);
  return { title: c ? `${c.title} preview` : "Preview", robots: { index: false } };
}

// Runs before the first paint. The preview frame changes the same two things later.
const setup = `(() => {
  const root = document.documentElement, query = new URLSearchParams(location.search), scheme = query.get("scheme");
  if (query.get("theme") === "dark") { root.classList.add("dark"); root.style.colorScheme = "dark"; }
  if (${JSON.stringify(colorSchemes.map((s) => s.id))}.includes(scheme)) root.dataset.scheme = scheme;
})()`;

/** One component demo on an empty page. The docs show it in a frame, so breakpoints follow the frame's width. */
export default function PreviewPage({ params }: Params) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: schemeCss }} />
      <script dangerouslySetInnerHTML={{ __html: setup }} />
      <main className="grid min-h-svh grid-cols-[minmax(0,1fr)] items-center bg-card [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:20px_20px]">
        <div data-preview className="flex justify-center px-4 py-8 sm:px-6 sm:py-10">
          <Suspense>
            <Preview params={params} />
          </Suspense>
        </div>
      </main>
    </>
  );
}

async function Preview({ params }: Params) {
  const c = getComponent((await params).slug);
  if (!c) notFound();
  return <c.Demo />;
}
