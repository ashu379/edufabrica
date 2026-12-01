import { pool } from "@/lib/db";

export async function POST(req) {
  try {
    const { slug } = await req.json();
    await pool.query("UPDATE blogs SET views = views + 1 WHERE slug=?", [slug]);
  } catch {}
  return Response.json({ success: true });
}
