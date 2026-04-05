"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Eye, EyeOff, AlertCircle } from "lucide-react";
import { api, saveTokens } from "@/lib/api";

export default function AdminLoginPage() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw]     = useState(false);
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!email.trim())    { setError("Email is required."); return; }
    if (!password.trim()) { setError("Password is required."); return; }

    setLoading(true);
    const res = await api.post<{ accessToken: string; refreshToken: string; user: { role: string } }>(
      "/api/v1/auth/login", { email, password }
    );
    setLoading(false);

    if (!res.success) {
      // Always show "Incorrect password" — never "session expired" on a login form
      setError("Incorrect email or password. Please try again.");
      return;
    }
    if (res.data.user.role !== "admin") {
      setError("Access denied. This portal is for administrators only.");
      return;
    }

    saveTokens(res.data.accessToken, res.data.refreshToken);
    router.push("/admin/dashboard");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-950 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--primary)] text-white">
            <ShieldCheck size={26} />
          </div>
          <div className="text-center">
            <h1 className="font-heading text-2xl font-bold text-white">Admin Portal</h1>
            <p className="text-sm text-stone-400">Cambodia Business Hub Administration</p>
          </div>
        </div>

        <div className="rounded-2xl border border-stone-800 bg-stone-900 p-7">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-stone-300">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(""); }}
                className="w-full rounded-lg border border-stone-700 bg-stone-800 px-3 py-2.5 text-sm text-white outline-none focus:border-[var(--primary)] placeholder:text-stone-600 transition-colors"
                placeholder="admin@cbh.com"
                autoComplete="email"
                autoFocus
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-stone-300">Password</label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(""); }}
                  className="w-full rounded-lg border border-stone-700 bg-stone-800 px-3 py-2.5 pr-10 text-sm text-white outline-none focus:border-[var(--primary)] placeholder:text-stone-600 transition-colors"
                  placeholder="Your password"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-300"
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 rounded-lg border border-rose-900 bg-rose-950 px-3 py-2.5">
                <AlertCircle size={14} className="shrink-0 text-rose-400" />
                <p className="text-xs font-medium text-rose-300">{error}</p>
              </div>
            )}

            <div className="rounded-lg bg-stone-800 px-3 py-2.5 text-xs text-stone-500">
              <strong className="text-stone-400">Demo:</strong> admin@cbh.com / admin123
            </div>

            <button
              type="submit"
              disabled={loading || !email || !password}
              className="flex items-center justify-center rounded-lg bg-[var(--primary)] py-2.5 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors disabled:opacity-60"
            >
              {loading
                ? <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                : "Sign In to Admin"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
