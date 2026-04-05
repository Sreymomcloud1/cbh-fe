"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Building2, Eye, EyeOff, CheckCircle2, AlertCircle } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { SiteHeader } from "@/components/layout";

function validateKhmerPhone(phone: string): boolean {
  if (!phone) return true;
  const c = phone.replace(/[\s\-().]/g, "");
  return /^(\+855|855)[1-9]\d{7,8}$/.test(c) || /^0[1-9]\d{7,8}$/.test(c);
}

export default function CustomerRegisterPage() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", company: "", title: "", password: "", confirm: "",
  });
  const [showPw, setShowPw]   = useState(false);
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone]       = useState(false);

  const { registerCustomer } = useAuth();
  const router = useRouter();

  function set(f: keyof typeof form, v: string) {
    setForm(p => ({ ...p, [f]: v }));
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.name.trim())        { setError("Full name is required."); return; }
    if (!form.email.trim())       { setError("Email is required."); return; }
    if (form.password.length < 8) { setError("Password must be at least 8 characters."); return; }
    if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
    if (form.phone && !validateKhmerPhone(form.phone)) {
      setError("Phone must be a valid Cambodian number, e.g. +855 12 345 678 or 012 345 678.");
      return;
    }

    setLoading(true);
    const result = await registerCustomer({
      name:    form.name.trim(),
      email:   form.email.trim(),
      password: form.password,
      phone:   form.phone   || undefined,
      company: form.company || undefined,
      title:   form.title   || undefined,
    });
    setLoading(false);

    if (!result.ok) {
      const msg = result.message ?? "";
      if (msg.toLowerCase().includes("phone") && msg.toLowerCase().includes("exist")) {
        setError("This phone number is already registered. Please use a different number.");
      } else if (msg.toLowerCase().includes("email") && msg.toLowerCase().includes("exist")) {
        setError("An account with this email already exists. Try signing in instead.");
      } else {
        setError(msg || "Registration failed. Please try again.");
      }
      return;
    }
    setDone(true);
  }

  const inp = "w-full rounded-lg border border-[var(--border)] px-3 py-2.5 text-sm outline-none focus:border-[var(--primary)] transition-colors";

  if (done) {
    return (
      <>
        <SiteHeader />
        <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[var(--background)] px-4 py-12">
          <div className="w-full max-w-md text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 size={32} />
            </div>
            <h1 className="font-heading text-2xl font-bold mb-2">Account Created!</h1>
            <p className="text-sm text-[var(--muted-foreground)] mb-8">
              Welcome to Cambodia Business Hub, {form.name.split(" ")[0]}. You can now explore startups and send connection requests.
            </p>
            <div className="rounded-xl border border-[var(--border)] bg-white p-5 mb-6 text-left">
              <h3 className="font-heading font-semibold mb-3 text-sm">Get started</h3>
              {[
                "Browse verified Cambodian startups",
                "Send invest, collaborate, or customer requests",
                "Track all your conversations in your inbox",
                "Manage your account from your dashboard",
              ].map((s, i) => (
                <div key={i} className="flex items-center gap-3 mb-2 last:mb-0">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[10px] font-bold text-[var(--primary)]">
                    {i + 1}
                  </span>
                  <p className="text-xs text-[var(--muted-foreground)]">{s}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => router.push("/customer/dashboard")}
                className="w-full rounded-lg bg-[var(--primary)] py-3 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors"
              >
                Go to Dashboard
              </button>
              <Link
                href="/businesses"
                className="w-full rounded-lg border border-[var(--border)] py-3 text-center text-sm font-medium text-[var(--foreground)] hover:bg-[var(--muted)] transition-colors"
              >
                Explore Startups
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <SiteHeader />
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[var(--background)] px-4 py-12">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-8 flex items-center justify-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary)] text-white">
              <Building2 size={16} />
            </div>
            <span className="font-heading text-lg font-semibold">CBH</span>
          </Link>

          <div className="mb-6 text-center">
            <h1 className="font-heading text-2xl font-bold">Create Your Account</h1>
            <p className="mt-1 text-sm text-[var(--muted-foreground)]">
              Connect with Cambodian startups as an investor or customer
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-white p-7 shadow-sm">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="mb-1 block text-xs font-semibold">Full Name *</label>
                <input
                  value={form.name}
                  onChange={e => set("name", e.target.value)}
                  className={inp}
                  placeholder="Your full name"
                  autoComplete="name"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold">Email Address *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => set("email", e.target.value)}
                  className={inp}
                  placeholder="you@company.com"
                  autoComplete="email"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold">
                  Phone Number{" "}
                  <span className="font-normal text-[var(--muted-foreground)]">(optional)</span>
                </label>
                <input
                  value={form.phone}
                  onChange={e => set("phone", e.target.value)}
                  className={inp}
                  placeholder="+855 12 345 678 or 012 345 678"
                  autoComplete="tel"
                />
                <p className="mt-1 text-[11px] text-[var(--muted-foreground)]">Cambodian numbers only</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Company{" "}
                    <span className="font-normal text-[var(--muted-foreground)]">(optional)</span>
                  </label>
                  <input
                    value={form.company}
                    onChange={e => set("company", e.target.value)}
                    className={inp}
                    placeholder="Your company"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Role / Title{" "}
                    <span className="font-normal text-[var(--muted-foreground)]">(optional)</span>
                  </label>
                  <input
                    value={form.title}
                    onChange={e => set("title", e.target.value)}
                    className={inp}
                    placeholder="e.g. Investor"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold">Password *</label>
                <div className="relative">
                  <input
                    type={showPw ? "text" : "password"}
                    value={form.password}
                    onChange={e => set("password", e.target.value)}
                    className={inp + " pr-10"}
                    placeholder="At least 8 characters"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(s => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  >
                    {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold">Confirm Password *</label>
                <input
                  type="password"
                  value={form.confirm}
                  onChange={e => set("confirm", e.target.value)}
                  className={inp}
                  placeholder="Repeat your password"
                  autoComplete="new-password"
                />
              </div>

              {error && (
                <div className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5">
                  <AlertCircle size={14} className="mt-0.5 shrink-0 text-rose-500" />
                  <p className="text-xs font-medium text-rose-700">{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={loading || !form.name || !form.email || !form.password}
                className="flex items-center justify-center rounded-lg bg-[var(--primary)] py-2.5 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors disabled:opacity-60"
              >
                {loading
                  ? <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  : "Create Account"}
              </button>
            </form>

            <p className="mt-5 text-center text-xs text-[var(--muted-foreground)]">
              Already have an account?{" "}
              <Link href="/dashboard" className="font-medium text-[var(--primary)] hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
