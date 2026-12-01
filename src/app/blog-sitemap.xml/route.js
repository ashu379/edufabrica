import { getBlogSlugs, SITE } from "@/lib/blogApi";
export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await getBlogSlugs();
  const urls = rows
    .map((r) => {
      const d = new Date(String(r.updated_at).replace(" ", "T") + "Z");
      const last = isNaN(d) ? new Date() : d;
      return `<url><loc>${SITE}/blog/${r.slug}/</loc><lastmod>${last.toISOString()}</lastmod></url>`;
    })
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml" } }
  );
}
