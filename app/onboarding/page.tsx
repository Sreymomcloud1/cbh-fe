"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/layout";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { PageSpinner } from "@/components/ui/Spinner";

const ONBOARD_KEY = "cbh_onboarding_done";

const STEPS = [
  {
    title: "Discover",
    body: "Use Explore Local Businesses with filters for location, eco score, bulk orders, and verification.",
  },
  {
    title: "Connect",
    body: "Use Guided request for buy, collaborate, or invest — preview and confirm your email before sending.",
  },
  {
    title: "Earn",
    body: "Upload proof of purchase for points, unlock badges, and benefit from member discounts.",
  },
];

export default function OnboardingPage() {
  const { user, loading } = useRequireAuth("/dashboard");
  const router = useRouter();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (loading || !user) return;
    if (user.role === "admin") router.replace("/admin/dashboard");
    else if (user.role === "startup") router.replace("/dashboard/overview");
  }, [loading, user, router]);

  function finish() {
    localStorage.setItem(ONBOARD_KEY, "1");
    router.push("/customer/dashboard");
  }

  if (loading || !user || user.role !== "customer") return <PageSpinner />;

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-lg px-4 py-12">
        <p className="mb-2 text-center text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
          Step {i + 1} / {STEPS.length}
        </p>
        <h1 className="font-heading mb-4 text-center text-2xl font-bold">{STEPS[i]!.title}</h1>
        <p className="mb-8 text-center text-sm text-[var(--muted-foreground)] leading-relaxed">{STEPS[i]!.body}</p>
        <div className="rounded-xl border border-[var(--border)] bg-white p-6">
          <ul className="space-y-3">
            {STEPS.map((s, idx) => (
              <li key={s.title} className="flex items-start gap-2 text-sm">
                <CheckCircle2
                  size={18}
                  className={idx <= i ? "shrink-0 text-emerald-500" : "shrink-0 text-stone-300"}
                />
                <span className={idx === i ? "font-medium" : "text-[var(--muted-foreground)]"}>{s.title}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            {i < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={() => setI((x) => x + 1)}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--primary)] py-2.5 text-sm font-semibold text-white"
              >
                Next <ArrowRight size={14} />
              </button>
            ) : (
              <button
                type="button"
                onClick={finish}
                className="flex-1 rounded-lg bg-[var(--primary)] py-2.5 text-sm font-semibold text-white"
              >
                Go to dashboard
              </button>
            )}
            <Link
              href="/customer/dashboard"
              className="flex flex-1 items-center justify-center rounded-lg border border-[var(--border)] py-2.5 text-sm font-medium hover:bg-[var(--muted)]"
            >
              Skip
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
