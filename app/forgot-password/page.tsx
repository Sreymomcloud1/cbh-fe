"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2 } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/layout";
import { api } from "@/lib/api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setMsg("");
    if (!email.trim()) {
      setErr("Email is required.");
      return;
    }
    setLoading(true);
    const res = await api.post("/api/v1/auth/forgot-password", { email: email.trim() });
    setLoading(false);
    if (res.success) {
      setMsg("If an account exists, we sent reset instructions. Check your inbox.");
    } else {
      setErr(res.message || "Request failed. Ensure the backend implements POST /api/v1/auth/forgot-password.");
    }
  }

  const inp =
    "w-full rounded-lg border border-[var(--border)] px-3 py-2.5 text-sm outline-none focus:border-[var(--primary)]";

  return (
    <>
      <SiteHeader />
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[var(--background)] px-4 py-12">
        <div className="w-full max-w-md">
          <Link href="/dashboard" className="mb-8 flex flex-col items-center gap-1">
            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary)] text-white">
              <Building2 size={22} />
            </div>
            <h1 className="font-heading text-2xl font-bold">Reset password</h1>
            <p className="text-sm text-[var(--muted-foreground)]">We will email a secure link when the API is ready.</p>
          </Link>
          <form onSubmit={(e) => void handleSubmit(e)} className="rounded-2xl border border-[var(--border)] bg-white p-7 shadow-sm">
            <label className="mb-1 block text-xs font-semibold">Email</label>
            <input
              type="email"
              className={inp}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
            {err && <p className="mt-2 text-xs text-rose-600">{err}</p>}
            {msg && <p className="mt-2 text-xs text-emerald-600">{msg}</p>}
            <button
              type="submit"
              disabled={loading}
              className="mt-4 w-full rounded-lg bg-[var(--primary)] py-2.5 text-sm font-semibold text-white disabled:opacity-60"
            >
              {loading ? "Sending…" : "Send reset link"}
            </button>
            <p className="mt-4 text-center text-xs">
              <Link href="/dashboard" className="text-[var(--primary)] hover:underline">
                Back to login
              </Link>
            </p>
          </form>
        </div>
      </div>
      <SiteFooter />
    </>
  );
}
