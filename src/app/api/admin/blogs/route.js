import { pool } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";

const slugify = (s) =>
  String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "post";

export async function POST(req) {
  if (!(await isAdmin())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const b = await req.json();
    const id = Number(b.id) || 0;
    if (!b.title?.trim() || !b.content?.trim())
      return Response.json({ error: "Title and content are required" }, { status: 400 });

    const base = slugify(b.slug || b.title);
    let slug = base, n = 2;
    while (true) {
      const [r] = await pool.query("SELECT id FROM blogs WHERE slug=? AND id<>?", [slug, id]);
      if (!r.length) break;
      slug = `${base}-${n++}`;
    }

    const words = b.content.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
    const data = {
      title: b.title.trim(),
      slug,
      excerpt: b.excerpt || "",
      content: b.content,
      featured_image: b.featured_image || "",
      image_alt: b.image_alt || "",
      category: b.category || "",
      tags: b.tags || "",
      status: b.status === "published" ? "published" : "draft",
      featured: b.featured ? 1 : 0,
      allow_comments: b.allow_comments ? 1 : 0,
      read_time: Math.max(1, Math.ceil(words / 200)),
      meta_title: b.meta_title || "",
      meta_description: b.meta_description || "",
      meta_keywords: b.meta_keywords || "",
      canonical_url: b.canonical_url || "",
      robots: b.robots === "noindex" ? "noindex" : "index",
      og_title: b.og_title || "",
      og_description: b.og_description || "",
      og_image: b.og_image || "",
      schema_type: b.schema_type || "BlogPosting",
      schema_json: b.schema_json || "",
    };
    // "2026-11-30T14:05" or "2026-11-30 14:05:00"  ->  "2026-11-30 14:05:00"
    if (b.published_at) {
      const t = String(b.published_at).replace("T", " ");
      data.published_at = t.length === 16 ? t + ":00" : t;
    }

    let savedId = id;
    if (id) {
      await pool.query("UPDATE blogs SET ? WHERE id=?", [data, id]);
    } else {
      const [r] = await pool.query("INSERT INTO blogs SET ?", [data]);
      savedId = r.insertId;
    }
    // published but no date chosen -> publish right now (uses the database clock)
    await pool.query(
      "UPDATE blogs SET published_at = NOW() WHERE id=? AND status='published' AND published_at IS NULL",
      [savedId]
    );
    return Response.json({ success: true, id: savedId, slug });
  } catch (e) {
    console.error(e);
    return Response.json({ error: e.code || e.message }, { status: 500 });
  }
}

export async function DELETE(req) {
  if (!(await isAdmin())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const id = Number(new URL(req.url).searchParams.get("id"));
  if (id) await pool.query("DELETE FROM blogs WHERE id=?", [id]);
  return Response.json({ success: true });
}
