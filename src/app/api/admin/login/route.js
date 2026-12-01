import { NextResponse } from "next/server";
import { COOKIE_NAME, makeToken } from "@/lib/adminAuth";

export async function POST(req) {
  const { username, password } = await req.json();
  const ok =
    process.env.ADMIN_USER &&
    process.env.ADMIN_PASSWORD &&
    username === process.env.ADMIN_USER &&
    password === process.env.ADMIN_PASSWORD;
  if (!ok) return NextResponse.json({ error: "Wrong username or password" }, { status: 401 });

  const res = NextResponse.json({ success: true });
  res.cookies.set(COOKIE_NAME, makeToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return res;
}
