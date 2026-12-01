"use client";
import { useRouter } from "next/navigation";

export function DeleteButton({ id }) {
  const router = useRouter();
  async function del() {
    if (!confirm("Delete this post?")) return;
    await fetch(`/api/admin/blogs/?id=${id}`, { method: "DELETE" });
    router.refresh();
  }
  return <button onClick={del} className="text-red-600">Delete</button>;
}

export function LogoutButton() {
  async function out() {
    await fetch("/api/admin/logout/", { method: "POST" });
    window.location.href = "/eduadmin/";
  }
  return <button onClick={out} className="border bg-white px-4 py-2 rounded-lg">Logout</button>;
}
