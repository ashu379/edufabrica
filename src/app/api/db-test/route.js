import { pool } from "@/lib/db";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [rows] = await pool.query("SELECT COUNT(*) AS posts FROM blogs");
    return Response.json({ connected: true, posts: rows[0].posts });
  } catch (e) {
    return Response.json({ connected: false, error: e.code || e.message }, { status: 500 });
  }
}