import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/adminAuth";
import { pool } from "@/lib/db";
import BlogForm from "./BlogForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit Blog Post | Admin", robots: { index: false, follow: false } };

export default async function EditPage({ searchParams }) {
  if (!(await isAdmin())) redirect("/eduadmin/");
  const sp = await searchParams;
  const id = Number(sp?.id) || 0;
  let post = null;
  if (id) {
    const [rows] = await pool.query("SELECT * FROM blogs WHERE id=?", [id]);
    post = rows[0] || null;
  }
  return <BlogForm post={post} />;
}
