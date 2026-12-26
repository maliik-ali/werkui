import { colorSchemes, schemeTokens } from "@/lib/color-schemes";

export function generateStaticParams() {
  return colorSchemes.map((s) => ({ id: s.id }));
}

/** The colours of one scheme as plain CSS, so a prompt can link to them instead of carrying them. */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const css = schemeTokens((await params).id);
  return css ? new Response(`${css}\n`, { headers: { "Content-Type": "text/css; charset=utf-8" } }) : new Response("Not found", { status: 404 });
}
