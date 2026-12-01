"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const EMPTY = {
  id: 0, title: "", slug: "", excerpt: "", content: "", featured_image: "", image_alt: "",
  category: "", tags: "", status: "draft", featured: 0, allow_comments: 1, views: 0, read_time: 0,
  published_at: "", meta_title: "", meta_description: "", meta_keywords: "", canonical_url: "",
  robots: "index", og_title: "", og_description: "", og_image: "", schema_type: "BlogPosting", schema_json: "",
};

const inCls = "w-full border border-gray-200 rounded-lg px-3 py-2.5";
const card = "bg-white border border-gray-200 rounded-xl p-5 mb-5";
const lbl = "block font-medium text-sm mt-4 mb-1";
const hint = "text-xs text-gray-400 mt-1";

export default function BlogForm({ post }) {
  const [f, setF] = useState({ ...EMPTY, ...(post || {}) });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);

  const set = (k) => (e) => {
    const v = e.target.type === "checkbox" ? (e.target.checked ? 1 : 0) : e.target.value;
    setF((p) => ({ ...p, [k]: v }));
  };

  // ---- TinyMCE editor ----
  useEffect(() => {
    const init = () => {
      if (window.tinymce.get("content")) return;
      window.tinymce.init({
        selector: "#content",
        height: 520,
        license_key: "gpl",
        plugins: "link lists table code image",
        menubar: "file edit view insert format tools table help",
        toolbar:
          "undo redo | blocks | bold italic forecolor backcolor | alignleft aligncenter alignright alignjustify | bullist numlist | link image | code",
        images_upload_handler: async (blobInfo) => {
          const fd = new FormData();
          fd.append("file", blobInfo.blob(), blobInfo.filename());
          const r = await fetch("/api/admin/upload/", { method: "POST", body: fd });
          const d = await r.json();
          if (!d.location) throw new Error(d.error || "Upload failed");
          return d.location;
        },
      });
    };
    if (window.tinymce) init();
    else {
      const s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/tinymce/6.8.3/tinymce.min.js";
      s.referrerPolicy = "origin";
      s.onload = init;
      document.body.appendChild(s);
    }
    return () => window.tinymce?.get("content")?.remove();
  }, []);

  async function uploadImage(file, key) {
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    const r = await fetch("/api/admin/upload/", { method: "POST", body: fd });
    const d = await r.json();
    if (d.location) setF((p) => ({ ...p, [key]: d.location }));
    else setMsg({ ok: false, text: d.error || "Image upload failed" });
  }

  function autoSchema() {
    const abs = (u) => (u && u.startsWith("/") ? "https://edufabrica.net" + u : u || "");
    const now = new Date().toISOString();
    const data = {
      "@context": "https://schema.org",
      "@type": f.schema_type,
      headline: f.title,
      description: f.meta_description || f.excerpt,
      image: abs(f.featured_image),
      datePublished: now,
      dateModified: now,
      author: { "@type": "Person", name: "Edufabrica" },
      publisher: {
        "@type": "Organization",
        name: "Edufabrica",
        logo: { "@type": "ImageObject", url: "https://edufabrica.net/favicon.ico" }, // replace with your logo URL
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": f.canonical_url || "" },
    };
    setF((p) => ({ ...p, schema_json: JSON.stringify(data, null, 2) }));
  }

  function validateSchema() {
    try { JSON.parse(f.schema_json); alert("✅ Valid JSON"); }
    catch (e) { alert("❌ Invalid JSON: " + e.message); }
  }

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    const content = window.tinymce?.get("content")?.getContent() ?? f.content;
    const published_at = f.published_at ? String(f.published_at).slice(0, 16).replace(" ", "T") : "";
    const res = await fetch("/api/admin/blogs/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...f, content, published_at }),
    });
    const d = await res.json().catch(() => ({}));
    setSaving(false);
    if (res.ok) {
      setMsg({ ok: true, text: "Saved ✔" });
      if (!f.id) window.location.href = `/eduadmin/blogs/edit/?id=${d.id}`;
      else setF((p) => ({ ...p, slug: d.slug }));
    } else {
      setMsg({ ok: false, text: d.error || "Save failed" });
    }
  }

  return (
    <div className="fixed inset-0 z-[9999] overflow-auto bg-gray-50 p-6">
      <form onSubmit={save} className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-between gap-3 mb-5">
          <div>
            <h1 className="text-2xl font-semibold">{f.id ? "Edit" : "New"} Blog Post</h1>
            <p className="text-gray-500 text-sm">Update blog post and SEO settings</p>
          </div>
          <div className="flex gap-2 h-fit">
            {f.id && f.status === "published" && (
              <a href={`/blog/${f.slug}/`} target="_blank" className="border bg-white px-4 py-2 rounded-lg">👁 View Post</a>
            )}
            <Link href="/eduadmin/blogs/" className="border bg-white px-4 py-2 rounded-lg">← Back to Blogs</Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2">
            <div className={card}>
              <h2 className="font-semibold">Basic Information</h2>
              <label className={lbl}>Title *</label>
              <input className={inCls} value={f.title} onChange={set("title")} required />
              <label className={lbl}>Slug</label>
              <input className={inCls} value={f.slug} onChange={set("slug")} placeholder="auto-created from title" />
              <label className={lbl}>Excerpt</label>
              <textarea className={inCls} rows={3} value={f.excerpt} onChange={set("excerpt")} />
              <label className={lbl}>Content *</label>
              <textarea id="content" defaultValue={f.content} />
            </div>

            <div className={card}>
              <h2 className="font-semibold">SEO Settings</h2>
              <label className={lbl}>Meta Title</label>
              <input className={inCls} value={f.meta_title} onChange={set("meta_title")} />
              <div className={hint}>Recommended: 50-60 characters — now {f.meta_title.length}</div>
              <label className={lbl}>Meta Description</label>
              <textarea className={inCls} rows={3} value={f.meta_description} onChange={set("meta_description")} />
              <div className={hint}>Recommended: 150-160 characters — now {f.meta_description.length}</div>
              <label className={lbl}>Meta Keywords</label>
              <input className={inCls} value={f.meta_keywords} onChange={set("meta_keywords")} />
              <label className={lbl}>Canonical URL</label>
              <input className={inCls} value={f.canonical_url} onChange={set("canonical_url")} placeholder="https://edufabrica.net/blog/your-slug/" />
              <label className={lbl}>Search engine indexing</label>
              <select className={inCls} value={f.robots} onChange={set("robots")}>
                <option value="index">index, follow</option>
                <option value="noindex">noindex, follow</option>
              </select>
            </div>

            <div className={card}>
              <h2 className="font-semibold">Social Media (Open Graph)</h2>
              <label className={lbl}>OG Title</label>
              <input className={inCls} value={f.og_title} onChange={set("og_title")} />
              <label className={lbl}>OG Description</label>
              <textarea className={inCls} rows={3} value={f.og_description} onChange={set("og_description")} />
              <label className={lbl}>OG Image</label>
              {f.og_image && <img src={f.og_image} alt="" className="w-48 mb-2 rounded" />}
              <input className={inCls} type="file" accept="image/*" onChange={(e) => uploadImage(e.target.files[0], "og_image")} />
            </div>

            <div className={card}>
              <div className="flex flex-wrap gap-2 items-center justify-between">
                <h2 className="font-semibold">Structured Data (JSON-LD Schema)</h2>
                <div className="flex flex-wrap gap-2">
                  <select className="border rounded-lg px-2 py-2" value={f.schema_type} onChange={set("schema_type")}>
                    {["BlogPosting", "Article", "FAQPage", "Course", "Event"].map((t) => <option key={t}>{t}</option>)}
                  </select>
                  <button type="button" onClick={autoSchema} className="bg-blue-600 text-white px-3 py-2 rounded-lg">Auto-Generate</button>
                  <button type="button" onClick={validateSchema} className="bg-green-600 text-white px-3 py-2 rounded-lg">Validate JSON</button>
                  <button type="button" onClick={() => setF((p) => ({ ...p, schema_json: "" }))} className="bg-gray-500 text-white px-3 py-2 rounded-lg">Clear</button>
                </div>
              </div>
              <textarea className={inCls + " font-mono text-xs mt-3"} rows={12} value={f.schema_json} onChange={set("schema_json")} />
            </div>
          </div>

          <div>
            <div className={card}>
              <h2 className="font-semibold">Publish</h2>
              <div className="grid grid-cols-2 gap-3 my-3 text-center">
                <div className="bg-gray-50 rounded-lg p-3"><div className="text-xl font-semibold">{f.views}</div><div className={hint}>Views</div></div>
                <div className="bg-gray-50 rounded-lg p-3"><div className="text-xl font-semibold">{f.read_time}</div><div className={hint}>Min Read</div></div>
              </div>
              <label className={lbl}>Status</label>
              <select className={inCls} value={f.status} onChange={set("status")}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
              <label className={lbl}>Publish date (optional)</label>
              <input
                type="datetime-local" className={inCls}
                value={f.published_at ? String(f.published_at).slice(0, 16).replace(" ", "T") : ""}
                onChange={set("published_at")}
              />
              <div className={hint}>Leave empty to publish now. A future date = scheduled.</div>
              <label className="flex gap-2 mt-4"><input type="checkbox" checked={!!f.featured} onChange={set("featured")} /> Featured Post</label>
              <label className="flex gap-2 mt-2"><input type="checkbox" checked={!!f.allow_comments} onChange={set("allow_comments")} /> Allow Comments</label>
              <button disabled={saving} className="w-full bg-blue-700 text-white py-2.5 rounded-lg mt-4 disabled:opacity-60">
                {saving ? "Saving..." : f.id ? "✓ Update Post" : "✓ Save Post"}
              </button>
              {msg && <p className={`text-sm mt-3 ${msg.ok ? "text-green-700" : "text-red-600"}`}>{msg.text}</p>}
            </div>

            <div className={card}>
              <h2 className="font-semibold">Featured Image</h2>
              {f.featured_image && <img src={f.featured_image} alt="" className="w-full rounded my-3" />}
              <input className={inCls} type="file" accept="image/*" onChange={(e) => uploadImage(e.target.files[0], "featured_image")} />
              <div className={hint}>JPG, PNG or WEBP, max 2 MB</div>
              <label className={lbl}>Image Alt Text</label>
              <input className={inCls} value={f.image_alt} onChange={set("image_alt")} />
            </div>

            <div className={card}>
              <h2 className="font-semibold">Organization</h2>
              <label className={lbl}>Category</label>
              <input className={inCls} value={f.category} onChange={set("category")} />
              <label className={lbl}>Tags</label>
              <input className={inCls} value={f.tags} onChange={set("tags")} />
              <div className={hint}>Separate tags with commas</div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
