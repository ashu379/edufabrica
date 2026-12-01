import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/adminAuth";
import LoginForm from "./LoginForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function AdminHome() {
  if (await isAdmin()) redirect("/eduadmin/blogs/");
  return <LoginForm />;
}
