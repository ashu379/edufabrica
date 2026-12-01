import { pool } from "@/lib/db";
export const dynamic = "force-dynamic";

export async function GET(_req, { params }) {
  const { id } = await params;
  const [rows] = await pool.query("SELECT mime, data FROM blog_images WHERE id=?", [Number(id)]);
  if (!rows.length) return new Response("Not found", { status: 404 });
  return new Response(rows[0].data, {
    headers: { "Content-Type": rows[0].mime, "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
