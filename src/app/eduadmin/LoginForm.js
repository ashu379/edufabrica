"use client";
import { useState } from "react";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/admin/login/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (res.ok) {
      window.location.href = "/eduadmin/blogs/";
    } else {
      const d = await res.json().catch(() => ({}));
      setError(d.error || "Login failed");
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[9999] bg-gray-50 flex items-center justify-center p-4">
      <form onSubmit={submit} className="bg-white border rounded-xl p-8 w-full max-w-sm shadow-sm">
        <h1 className="text-2xl font-semibold mb-1">Admin Panel</h1>
        <p className="text-gray-500 text-sm mb-6">Sign in to manage blogs and SEO</p>
        <label className="block text-sm font-medium mb-1">Username</label>
        <input className="w-full border rounded-lg px-3 py-2 mb-4" value={username} onChange={(e) => setUsername(e.target.value)} required />
        <label className="block text-sm font-medium mb-1">Password</label>
        <input type="password" className="w-full border rounded-lg px-3 py-2 mb-4" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
        <button disabled={loading} className="w-full bg-blue-700 text-white py-2.5 rounded-lg disabled:opacity-60">
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </div>
  );
}
