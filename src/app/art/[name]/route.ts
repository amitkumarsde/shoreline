import { PAGE_ART } from "@/lib/art/page-art";
import type { ArtName } from "@/lib/art-url";

// Each artwork is built once and cached by the browser for a year.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(PAGE_ART).map((name) => ({ name: `${name}.svg` }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  const svg = PAGE_ART[name.replace(/\.svg$/, "") as ArtName];
  if (!svg) return new Response("Not found", { status: 404 });
  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
