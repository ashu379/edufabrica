import crypto from "crypto";
import { cookies } from "next/headers";

export const COOKIE_NAME = "edu_admin";
const sign = (v) =>
  crypto.createHmac("sha256", process.env.ADMIN_SECRET || "change-me").update(v).digest("hex");

export function makeToken() {
  const exp = Date.now() + 1000 * 60 * 60 * 12; // 12 hours
  return `admin.${exp}.${sign(`admin.${exp}`)}`;
}

export function verifyToken(token) {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const a = Buffer.from(parts[2]);
  const b = Buffer.from(sign(`${parts[0]}.${parts[1]}`));
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  return Number(parts[1]) > Date.now();
}

export async function isAdmin() {
  const c = await cookies();
  return verifyToken(c.get(COOKIE_NAME)?.value);
}
