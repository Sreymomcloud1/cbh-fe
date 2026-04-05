"use client";
import Link from "next/link";
import { Lock } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/layout";
import { InboxPanel } from "@/components/dashboard/InboxPanel";
import { PageSpinner } from "@/components/ui/Spinner";
import { useAuth } from "@/lib/auth-context";

export default function InboxPage() {
  const { isLoggedIn, loading } = useAuth();

  if (loading) return <PageSpinner />;

  if (!isLoggedIn) return (
    <>
      <SiteHeader />
      <main className="flex flex-col items-center justify-center gap-5 py-36 px-4 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--muted)] text-[var(--muted-foreground)]">
          <Lock size={28} />
        </div>
        <div>
          <h1 className="font-heading text-xl font-bold mb-2">Sign in to view your inbox</h1>
          <p className="text-sm text-[var(--muted-foreground)]">You need an account to send and receive messages.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/dashboard" className="rounded-lg bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors">Sign In</Link>
          <Link href="/dashboard/register" className="rounded-lg border border-[var(--border)] px-5 py-2.5 text-sm font-medium hover:bg-[var(--muted)] transition-colors">Register</Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-8 lg:px-8">
        <InboxPanel standalone />
      </main>
      <SiteFooter />
    </>
  );
}
