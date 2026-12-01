import Link from "next/link";
import { getBlogs, SITE } from "@/lib/blogApi";
import "./blog.css";

export const revalidate = 60;

export const metadata = {
  title: "Edufabrica Blog | Insights on Skills, Training & Careers",
  description: "Articles, guides and updates from Ethical Edufabrica.",
  alternates: { canonical: `${SITE}/blog/` },
  robots: { index: true, follow: true },
};

export default async function BlogList() {
  const posts = await getBlogs(50);
  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-semibold text-[#143D60] mb-8">Blog</h1>
      {posts.length === 0 && <p>No posts yet.</p>}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <Link key={p.id} href={`/blog/${p.slug}/`} className="rounded-xl border overflow-hidden hover:shadow-lg transition bg-white">
            {p.featured_image && (
              <img src={p.featured_image} alt={p.image_alt || p.title} className="w-full aspect-[16/9] object-cover" loading="lazy" />
            )}
            <div className="p-5">
              <div className="text-xs text-gray-500 mb-2">{p.category} · {p.read_time} min read</div>
              <h2 className="text-lg font-semibold text-[#143D60] mb-2">{p.title}</h2>
              <p className="text-sm text-gray-600 line-clamp-3">{p.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
