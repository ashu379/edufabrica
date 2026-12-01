import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/adminAuth";
import { pool } from "@/lib/db";
import { DeleteButton, LogoutButton } from "./Actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Blogs | Admin", robots: { index: false, follow: false } };

export default async function BlogAdminList() {
  if (!(await isAdmin())) redirect("/eduadmin/");
  const [posts] = await pool.query(
    "SELECT id,title,slug,status,views,published_at FROM blogs ORDER BY id DESC"
  );

  return (
    <div className="fixed inset-0 z-[9999] overflow-auto bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap gap-3 justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-semibold">Blogs</h1>
            <p className="text-gray-500 text-sm">Manage blog posts and SEO settings</p>
          </div>
          <div className="flex gap-2">
            <Link href="/eduadmin/blogs/edit/" className="bg-blue-700 text-white px-4 py-2 rounded-lg">+ New Post</Link>
            <LogoutButton />
          </div>
        </div>
        <div className="bg-white rounded-xl border overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-3">Title</th><th className="p-3">Status</th>
                <th className="p-3">Views</th><th className="p-3">Published</th><th className="p-3"></th>
              </tr>
            </thead>
            <tbody>
              {posts.length === 0 && (
                <tr><td colSpan={5} className="p-6 text-center text-gray-500">No posts yet. Click “+ New Post”.</td></tr>
              )}
              {posts.map((p) => (
                <tr key={p.id} className="border-t">
                  <td className="p-3">
                    {p.title}
                    <div className="text-xs text-gray-400">/blog/{p.slug}/</div>
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded text-xs ${p.status === "published" ? "bg-green-100 text-green-700" : "bg-gray-200"}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="p-3">{p.views}</td>
                  <td className="p-3">{p.published_at || "-"}</td>
                  <td className="p-3 flex gap-4">
                    <Link className="text-blue-700" href={`/eduadmin/blogs/edit/?id=${p.id}`}>Edit</Link>
                    {p.status === "published" && (
                      <a className="text-gray-600" href={`/blog/${p.slug}/`} target="_blank">View</a>
                    )}
                    <DeleteButton id={p.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
