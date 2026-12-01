import { pool } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";

export async function POST(req) {
  if (!(await isAdmin())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const form = await req.formData();
  const file = form.get("file");
  if (!file || typeof file === "string") return Response.json({ error: "No file" }, { status: 400 });
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type))
    return Response.json({ error: "Only JPG, PNG or WEBP allowed" }, { status: 400 });
  if (file.size > 2 * 1024 * 1024) return Response.json({ error: "Image must be under 2 MB" }, { status: 400 });

  const buf = Buffer.from(await file.arrayBuffer());
  const [r] = await pool.query("INSERT INTO blog_images (mime, data) VALUES (?, ?)", [file.type, buf]);
  return Response.json({ location: `/api/blog-image/${r.insertId}/` });
}
