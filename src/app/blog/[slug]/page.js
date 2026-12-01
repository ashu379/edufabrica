import { notFound } from "next/navigation";
import { getBlog, SITE, absUrl } from "@/lib/blogApi";
import ViewCounter from "./ViewCounter";
import "../blog.css";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = await getBlog(slug);
  if (!p) return {};
  const url = p.canonical_url || `${SITE}/blog/${p.slug}/`;
  const img = absUrl(p.og_image || p.featured_image);
  return {
    title: p.meta_title || p.title,
    description: p.meta_description || p.excerpt,
    keywords: p.meta_keywords || undefined,
    robots: { index: p.robots !== "noindex", follow: true },
    alternates: { canonical: url },
    openGraph: {
      title: p.og_title || p.meta_title || p.title,
      description: p.og_description || p.meta_description || p.excerpt,
      url,
      type: "article",
      siteName: "Edufabrica",
      publishedTime: p.published_at ? p.published_at.replace(" ", "T") : undefined,
      images: img ? [{ url: img }] : [],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const p = await getBlog(slug);
  if (!p) notFound();

  let schema = null;
  try { schema = p.schema_json ? JSON.parse(p.schema_json) : null; } catch {}

  return (
    <article className="max-w-3xl mx-auto px-6 py-12">
      {schema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      )}
      <ViewCounter slug={p.slug} />
      <div className="text-sm text-gray-500 mb-2">{p.category} · {p.read_time} min read</div>
      <h1 className="text-3xl md:text-4xl font-semibold text-[#143D60] mb-6">{p.title}</h1>
      {p.featured_image && (
        <img src={p.featured_image} alt={p.image_alt || p.title} className="w-full rounded-xl mb-8" />
      )}
      <div className="blog-content" dangerouslySetInnerHTML={{ __html: p.content }} />
    </article>
  );
}
