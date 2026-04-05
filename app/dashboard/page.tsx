"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Building2, Eye, EyeOff, AlertCircle } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/layout";
import { SocialAuthButtons } from "@/components/auth/SocialAuthButtons";
import { useAuth } from "@/lib/auth-context";
import type { UserRole } from "@/types";

export default function SignInPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <span className="h-6 w-6 animate-spin rounded-full border-2 border-[var(--primary)]/30 border-t-[var(--primary)]" />
        </div>
      }
    >
      <SignInInner />
    </Suspense>
  );
}

function SignInInner() {
  const [role, setRole] = useState<"startup" | "customer">("startup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login, isLoggedIn, user, loading: authLoading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const redirectTo = searchParams.get("redirect") ?? "";
  const purpose = searchParams.get("purpose") ?? "";
  const guided = searchParams.get("guided") ?? "";

  useEffect(() => {
    if (!authLoading && isLoggedIn && user) {
      if (redirectTo) {
        const q = new URLSearchParams();
        if (purpose) q.set("openModal", purpose);
        if (guided === "1") q.set("guided", "1");
        const dest = q.toString() ? `${redirectTo}?${q.toString()}` : redirectTo;
        router.replace(dest);
        return;
      }
      const dest =
        user.role === "admin"
          ? "/admin/dashboard"
          : user.role === "startup"
            ? "/dashboard/overview"
            : "/customer/dashboard";
      router.replace(dest);
    }
  }, [authLoading, isLoggedIn, user, router, redirectTo, purpose, guided]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!email.trim()) {
      setError("Email is required.");
      return;
    }
    if (!password) {
      setError("Password is required.");
      return;
    }

    setLoading(true);
    const result = await login(email.trim(), password, role as UserRole);
    setLoading(false);

    if (!result.ok) {
      const msg = result.message ?? "";
      if (msg.toLowerCase().includes("session") || msg.toLowerCase().includes("expired")) {
        setError("Incorrect email or password. Please try again.");
      } else {
        setError(result.message);
      }
    }
  }

  if (authLoading)
    return (
      <div className="flex min-h-screen items-center justify-center">
        <span className="h-6 w-6 animate-spin rounded-full border-2 border-[var(--primary)]/30 border-t-[var(--primary)]" />
      </div>
    );

  const inp =
    "w-full rounded-lg border border-[var(--border)] px-3 py-2.5 text-sm outline-none transition-colors focus:border-[var(--primary)]";

  return (
    <>
      <SiteHeader />
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[var(--background)] px-4 py-12">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-8 flex flex-col items-center gap-1">
            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary)] text-white">
              <Building2 size={22} />
            </div>
            <h1 className="font-heading text-2xl font-bold">Welcome back</h1>
            {redirectTo && purpose ? (
              <p className="text-center text-sm text-[var(--muted-foreground)]">
                Log in to send your <strong>{purpose}</strong> request
              </p>
            ) : guided === "1" ? (
              <p className="text-center text-sm text-[var(--muted-foreground)]">
                Log in to continue your guided buy / collaborate / invest request
              </p>
            ) : (
              <p className="text-sm text-[var(--muted-foreground)]">Secure session · auto-saved on this device</p>
            )}
          </Link>

          <div className="rounded-2xl border border-[var(--border)] bg-white p-7 shadow-sm">
            <div className="mb-6 flex rounded-xl border border-[var(--border)] bg-[var(--muted)] p-1">
              {(["startup", "customer"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    setRole(r);
                    setError("");
                  }}
                  className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-all ${
                    role === r
                      ? "bg-white text-[var(--foreground)] shadow-sm"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {r === "customer" ? "Buyer" : "Startup"}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="mb-1 block text-xs font-semibold">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  className={inp}
                  placeholder={role === "startup" ? "startup@demo.com" : "customer@demo.com"}
                  autoComplete="email"
                  autoFocus
                />
              </div>
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label className="block text-xs font-semibold">Password</label>
                  <Link
                    href="/forgot-password"
                    className="text-[11px] font-medium text-[var(--primary)] hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <input
                    type={showPw ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    className={inp + " pr-10"}
                    placeholder="Your password"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  >
                    {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5">
                  <AlertCircle size={14} className="shrink-0 text-rose-500" />
                  <p className="text-xs font-medium text-rose-700">{error}</p>
                </div>
              )}

              <div className="rounded-lg bg-[var(--muted)] px-3 py-2.5 text-xs text-[var(--muted-foreground)]">
                <strong className="text-[var(--foreground)]">Demo: </strong>
                {role === "startup" ? "startup@demo.com" : "customer@demo.com"} / demo1234
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center rounded-lg bg-[var(--primary)] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--primary)]/90 disabled:opacity-60"
              >
                {loading ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                ) : (
                  "Login"
                )}
              </button>
            </form>

            <div className="mt-6">
              <SocialAuthButtons disabled={loading} />
            </div>

            <div className="mt-5 text-center text-xs text-[var(--muted-foreground)]">
              No account?{" "}
              <Link href="/dashboard/register" className="font-medium text-[var(--primary)] hover:underline">
                Business sign up
              </Link>{" "}
              or{" "}
              <Link href="/customer/register" className="font-medium text-[var(--primary)] hover:underline">
                Buyer / investor
              </Link>
            </div>
          </div>

          <p className="mt-4 text-center text-xs text-[var(--muted-foreground)]">
            Admin?{" "}
            <Link href="/admin" className="font-medium text-[var(--primary)] hover:underline">
              Admin login →
            </Link>
          </p>
        </div>
      </div>
      <SiteFooter />
    </>
  );
}
