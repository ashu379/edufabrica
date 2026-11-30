const API = (process.env.API_BASE || "https://edufabrica.net/api") + "/Blogs";
export const SITE = "https://edufabrica.net";

async function get(url) {
  try {
    const res = await fetch(url, { next: { revalidate: 60 } });
    return await res.json();
  } catch { return { success: false }; }
}
