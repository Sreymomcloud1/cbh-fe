"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Inbox,
  Trophy,
  Upload,
  User,
  Sparkles,
  X,
} from "lucide-react";
import { DashboardSidebar, DashboardMobileNav } from "@/components/layout/DashboardSidebar";
import { InboxPanel } from "@/components/dashboard/InboxPanel";
import { PageSpinner } from "@/components/ui/Spinner";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { useAuth } from "@/lib/auth-context";
import { usePasswordChange } from "@/hooks/usePasswordChange";
import { connectionService } from "@/services/connectionService";
import { buyerService, type BuyerRewards } from "@/services/buyerService";
import { userService } from "@/services/userService";
import type { CustomerStats } from "@/types";

type Panel = "overview" | "activity" | "rewards" | "proof" | "account";

const NAV = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "activity", label: "Messages", icon: Inbox },
  { id: "rewards", label: "Rewards", icon: Trophy },
  { id: "proof", label: "Proof of purchase", icon: Upload },
  { id: "account", label: "Account", icon: User },
] as const;

const ONBOARD_KEY = "cbh_onboarding_done";

const defaultRewards: BuyerRewards = {
  points: 0,
  pointsToNextDiscount: 500,
  discountPercentNext: 5,
  badges: [],
  activity: {
    requestsSubmitted: 0,
    purchasesCompleted: 0,
    meetingsScheduled: 0,
    feedbackGiven: 0,
  },
};

export default function BuyerDashboardPage() {
  const { user, logout, loading: authLoading } = useAuth();
  const { loading: gateLoading } = useRequireAuth();
  const router = useRouter();
  const password = usePasswordChange();

  const [panel, setPanel] = useState<Panel>("overview");
  const [stats, setStats] = useState<CustomerStats | null>(null);
  const [rewards, setRewards] = useState<BuyerRewards>(defaultRewards);
  const [loadingData, setLoadingData] = useState(false);
  const [showOnboardBanner, setShowOnboardBanner] = useState(false);
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [proofNote, setProofNote] = useState("");
  const [proofMsg, setProofMsg] = useState("");
  const [proofErr, setProofErr] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    setShowOnboardBanner(!localStorage.getItem(ONBOARD_KEY));
  }, []);

  useEffect(() => {
    if (authLoading || !user) return;
    if (user.role === "admin") {
      router.replace("/admin/dashboard");
      return;
    }
    if (user.role === "startup") {
      router.replace("/dashboard/overview");
      return;
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    if (!user || user.role !== "customer") return;
    setLoadingData(true);
    Promise.all([connectionService.stats(), buyerService.rewards()])
      .then(([s, r]) => {
        if (s.success && s.data) setStats(s.data as CustomerStats);
        if (r.success && r.data) setRewards(r.data);
        else setRewards(defaultRewards);
      })
      .finally(() => setLoadingData(false));
  }, [user]);

  async function submitProof(e: React.FormEvent) {
    e.preventDefault();
    setProofErr("");
    setProofMsg("");
    if (!proofFile) {
      setProofErr("Choose a receipt or photo.");
      return;
    }
    const fd = new FormData();
    fd.append("file", proofFile);
    if (proofNote.trim()) fd.append("notes", proofNote.trim());
    const res = await buyerService.submitPurchaseProof(fd);
    if (res.success) {
      setProofMsg("Upload received. Points will update after review.");
      setProofFile(null);
      setProofNote("");
    } else {
      setProofErr(res.message || "Upload failed. Backend may still be implementing this endpoint.");
    }
  }

  async function handleDeactivate() {
    if (!confirm("Deactivate your buyer account?")) return;
    await userService.deactivate();
    logout();
    router.push("/");
  }

  if (authLoading || gateLoading) return <PageSpinner />;
  if (!user || user.role !== "customer") return <PageSpinner />;

  const dismissOnboarding = () => {
    localStorage.setItem(ONBOARD_KEY, "1");
    setShowOnboardBanner(false);
  };

  return (
    <div className="flex min-h-screen bg-[var(--background)]">
      <div className="flex min-h-screen flex-1">
        <DashboardSidebar
          title={user.name || "Buyer"}
          subtitle={user.email}
          avatarInitials={user.avatar ?? "B"}
          nav={NAV}
          activePanel={panel}
          onNavClick={(id) => setPanel(id as Panel)}
          onLogout={() => {
            logout();
            router.push("/");
          }}
        />

        <main className="flex-1 overflow-y-auto">
          <DashboardMobileNav
            nav={NAV}
            activePanel={panel}
            onNavClick={(id) => setPanel(id as Panel)}
          />

          <div className="p-6 lg:p-8">
            {showOnboardBanner && (
              <div className="mb-6 flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/80 p-4">
                <div className="flex gap-3">
                  <Sparkles className="mt-0.5 shrink-0 text-emerald-600" size={20} />
                  <div>
                    <p className="font-heading text-sm font-semibold text-emerald-900">Finish onboarding</p>
                    <p className="mt-1 text-xs text-emerald-800/90">
                      Take a quick tour: how buying, collaborating, and investing work — and how you earn loyalty
                      points.
                    </p>
                    <Link
                      href="/onboarding"
                      className="mt-2 inline-block text-xs font-semibold text-[var(--primary)] hover:underline"
                    >
                      Start guided tour →
                    </Link>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={dismissOnboarding}
                  className="rounded-lg p-1 text-emerald-700 hover:bg-emerald-100"
                  aria-label="Dismiss"
                >
                  <X size={16} />
                </button>
              </div>
            )}

            {panel === "overview" && (
              <div className="animate-fade-in space-y-6">
                <h1 className="font-heading text-2xl font-bold">
                  Hello, {user.name?.split(" ")[0] ?? "there"}
                </h1>
                <p className="text-sm text-[var(--muted-foreground)]">
                  Browse without an account — sign in was only required for requests, purchases proof, and investment
                  flows. Here is your activity snapshot.
                </p>
                {loadingData ? (
                  <div className="h-32 animate-pulse rounded-xl bg-[var(--muted)]" />
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      ["Requests sent", stats?.requestsSent ?? rewards.activity.requestsSubmitted],
                      ["Responses", stats?.responsesReceived ?? "—"],
                      ["Points", rewards.points],
                      ["Badges", rewards.badges.length],
                    ].map(([label, val]) => (
                      <div
                        key={label}
                        className="rounded-xl border border-[var(--border)] bg-white p-5"
                      >
                        <p className="text-xs font-medium text-[var(--muted-foreground)]">{label}</p>
                        <p className="font-heading mt-2 text-2xl font-bold">{val}</p>
                      </div>
                    ))}
                  </div>
                )}
                <div className="rounded-xl border border-[var(--border)] bg-white p-5">
                  <h2 className="font-heading mb-2 font-semibold">Platform perks</h2>
                  <ul className="list-inside list-disc text-sm text-[var(--muted-foreground)]">
                    <li>Member businesses offer typically 5–10% platform discounts when you complete verified purchases.</li>
                    <li>Upload receipts after deals to grow points and unlock badges.</li>
                    <li>Leave ratings after interactions to improve trust for everyone.</li>
                  </ul>
                  <Link
                    href="/leaderboard"
                    className="mt-3 inline-block text-sm font-medium text-[var(--primary)] hover:underline"
                  >
                    View optional leaderboard →
                  </Link>
                </div>
              </div>
            )}

            {panel === "activity" && (
              <div className="animate-fade-in">
                <h1 className="font-heading mb-4 text-2xl font-bold">Messages</h1>
                <InboxPanel standalone={false} />
                <Link href="/inbox" className="mt-4 inline-block text-sm font-medium text-[var(--primary)] hover:underline">
                  Open full inbox →
                </Link>
              </div>
            )}

            {panel === "rewards" && (
              <div className="animate-fade-in space-y-6">
                <h1 className="font-heading text-2xl font-bold">Rewards & gamification</h1>
                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="rounded-xl border border-[var(--border)] bg-white p-6">
                    <h2 className="font-heading mb-2 font-semibold">Points</h2>
                    <p className="text-3xl font-bold text-[var(--primary)]">{rewards.points}</p>
                    <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                      {rewards.pointsToNextDiscount
                        ? `${rewards.pointsToNextDiscount} points to your next ~${rewards.discountPercentNext ?? 5}% discount`
                        : "Keep engaging to earn convertible points."}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--border)] bg-white p-6">
                    <h2 className="font-heading mb-3 font-semibold">Activity tracked</h2>
                    <ul className="space-y-2 text-sm">
                      <li>Requests submitted: {rewards.activity.requestsSubmitted}</li>
                      <li>Purchases completed: {rewards.activity.purchasesCompleted}</li>
                      <li>Meetings scheduled: {rewards.activity.meetingsScheduled}</li>
                      <li>Feedback given: {rewards.activity.feedbackGiven}</li>
                    </ul>
                  </div>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-white p-6">
                  <h2 className="font-heading mb-3 font-semibold">Badges</h2>
                  {rewards.badges.length === 0 ? (
                    <p className="text-sm text-[var(--muted-foreground)]">
                      No badges yet — try completing a purchase proof or sending a structured request.
                    </p>
                  ) : (
                    <ul className="flex flex-wrap gap-2">
                      {rewards.badges.map((b) => (
                        <li
                          key={b.id}
                          className="rounded-full bg-[var(--muted)] px-3 py-1 text-xs font-medium"
                        >
                          {b.label}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}

            {panel === "proof" && (
              <div className="animate-fade-in max-w-lg space-y-4">
                <h1 className="font-heading text-2xl font-bold">Proof of purchase</h1>
                <p className="text-sm text-[var(--muted-foreground)]">
                  Upload a receipt or photo after you pay a CBH business offline or online. We use this to award points
                  and validate platform discounts — without controlling the full payment flow.
                </p>
                <form onSubmit={(e) => void submitProof(e)} className="space-y-4 rounded-xl border border-[var(--border)] bg-white p-6">
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Receipt / photo</label>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      className="w-full text-sm"
                      onChange={(e) => setProofFile(e.target.files?.[0] ?? null)}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Notes (optional)</label>
                    <textarea
                      className="w-full rounded-lg border border-[var(--border)] px-3 py-2 text-sm"
                      rows={3}
                      value={proofNote}
                      onChange={(e) => setProofNote(e.target.value)}
                      placeholder="Business name, amount, date…"
                    />
                  </div>
                  <ErrorAlert message={proofErr} />
                  {proofMsg && <p className="text-xs font-medium text-emerald-600">{proofMsg}</p>}
                  <button
                    type="submit"
                    className="rounded-lg bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    Submit proof
                  </button>
                </form>
              </div>
            )}

            {panel === "account" && (
              <div className="animate-fade-in max-w-md space-y-6">
                <h1 className="font-heading text-2xl font-bold">Account</h1>
                <p className="text-sm text-[var(--muted-foreground)]">
                  Role: <strong className="capitalize text-[var(--foreground)]">Buyer</strong> (customer account). Need a
                  business profile?{" "}
                  <Link href="/dashboard/register" className="font-medium text-[var(--primary)] hover:underline">
                    Register a business
                  </Link>
                  .
                </p>
                <div className="rounded-xl border border-[var(--border)] bg-white p-6">
                  <h2 className="font-heading mb-3 font-semibold">Change password</h2>
                  <div className="space-y-3">
                    <input
                      type="password"
                      className="w-full rounded-lg border border-[var(--border)] px-3 py-2 text-sm"
                      placeholder="Current password"
                      value={password.form.current}
                      onChange={(e) => password.setField("current", e.target.value)}
                    />
                    <input
                      type="password"
                      className="w-full rounded-lg border border-[var(--border)] px-3 py-2 text-sm"
                      placeholder="New password"
                      value={password.form.next}
                      onChange={(e) => password.setField("next", e.target.value)}
                    />
                    <input
                      type="password"
                      className="w-full rounded-lg border border-[var(--border)] px-3 py-2 text-sm"
                      placeholder="Confirm new password"
                      value={password.form.confirm}
                      onChange={(e) => password.setField("confirm", e.target.value)}
                    />
                    <ErrorAlert message={password.error} />
                    {password.success && (
                      <p className="text-xs font-medium text-emerald-600">{password.success}</p>
                    )}
                    <button
                      type="button"
                      onClick={() => void password.submit()}
                      disabled={password.loading}
                      className="rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
                    >
                      {password.loading ? "Saving…" : "Update password"}
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void handleDeactivate()}
                  className="text-sm font-medium text-rose-600 hover:underline"
                >
                  Deactivate account
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
