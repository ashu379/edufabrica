import { pool } from "./db";

export const SITE = "https://edufabrica.net";
export const absUrl = (u) => (!u ? undefined : u.startsWith("/") ? SITE + u : u);
const LIVE = "status='published' AND published_at <= NOW()";

export async function getBlogs(limit = 12) {
  try {
    const [rows] = await pool.query(
      `SELECT id,title,slug,excerpt,featured_image,image_alt,category,author,published_at,read_time
       FROM blogs WHERE ${LIVE} ORDER BY featured DESC, published_at DESC LIMIT ?`,
      [Number(limit)]
    );
    return rows;
  } catch (e) { console.error(e); return []; }
}

export async function getBlogSlugs() {
  try {
    const [rows] = await pool.query(`SELECT slug, updated_at FROM blogs WHERE ${LIVE}`);
    return rows;
  } catch (e) { console.error(e); return []; }
}

export async function getBlog(slug) {
  try {
    const [rows] = await pool.query(`SELECT * FROM blogs WHERE slug=? AND ${LIVE} LIMIT 1`, [slug]);
    return rows[0] || null;
  } catch (e) { console.error(e); return null; }
}
