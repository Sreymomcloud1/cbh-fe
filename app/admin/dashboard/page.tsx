"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Search, LogOut, Home } from "lucide-react";
import { AdminStatsBar, SubmissionsTable, SubmissionModal, RejectDialog } from "@/components/admin";
import { cn } from "@/lib/utils";
import { adminService, type AdminReportSummary } from "@/services/adminService";
import { clearTokens } from "@/lib/api";
import type { AdminSubmission, AdminStats } from "@/types";

const STATUS_OPTIONS = ["All", "Pending", "Approved", "Rejected"];

type AdminNavId = "submissions" | "users" | "analytics" | "reports";

export default function AdminDashboardPage() {
  const router = useRouter();

  const [activeNav, setActiveNav] = useState<AdminNavId>("submissions");
  const [reportRange, setReportRange] = useState<"30d" | "90d" | "12m">("30d");
  const [reportData, setReportData] = useState<AdminReportSummary | null>(null);
  const [reportLoading, setReportLoading] = useState(false);

  const [submissions, setSubmissions]     = useState<AdminSubmission[]>([]);
  const [stats, setStats]                 = useState<AdminStats | null>(null);
  const [search, setSearch]               = useState("");
  const [statusFilter, setStatusFilter]   = useState("All");
  const [loading, setLoading]             = useState(true);
  const [selected, setSelected]           = useState<AdminSubmission | null>(null);
  const [rejectTarget, setRejectTarget]   = useState<AdminSubmission | null>(null);
  const [rejectReason, setRejectReason]   = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError]     = useState("");

  useEffect(() => { loadData(); }, [search, statusFilter]);

  useEffect(() => {
    if (activeNav !== "reports") return;
    setReportLoading(true);
    adminService
      .getReports(reportRange)
      .then((r) => {
        if (r.success && r.data) setReportData(r.data);
        else
          setReportData({
            periodLabel: reportRange === "30d" ? "Last 30 days" : reportRange === "90d" ? "Last 90 days" : "Last 12 months",
            newUsers: 0,
            newBusinesses: 0,
            connectionRequests: 0,
            verifiedApprovals: 0,
            ecoClaimsReviewed: 0,
            purchaseProofsUploaded: 0,
            notes: "Connect /api/v1/admin/reports for live grant and engagement metrics.",
          });
      })
      .finally(() => setReportLoading(false));
  }, [activeNav, reportRange]);

  async function loadData() {
    setLoading(true);
    const params = new URLSearchParams({ limit: "50" });
    if (search)                  params.set("search", search);
    if (statusFilter !== "All")  params.set("status", statusFilter);

    const [subRes, statRes] = await Promise.all([
      adminService.listSubmissions(params),
      adminService.getStats(),
    ]);
    if (subRes.success)  setSubmissions(Array.isArray((subRes as any).data) ? (subRes as any).data : []);
    if (statRes.success) setStats(statRes.data);
    setLoading(false);
  }

  async function approve(id: string) {
    setActionLoading(true); setActionError("");
    const res = await adminService.approve(id);
    setActionLoading(false);
    if (res.success) { setSelected(null); loadData(); return; }
    // Backend returns 404 if already approved — treat as success (idempotent)
    if ((res as any).status === 404 || res.message?.toLowerCase().includes("not found")) {
      setSelected(null); loadData(); return;
    }
    setActionError(res.message || "Failed to approve submission.");
  }

  async function reject() {
    if (!rejectTarget) return;
    if (!rejectReason.trim()) { setActionError("A rejection reason is required."); return; }
    setActionLoading(true); setActionError("");
    const res = await adminService.reject(rejectTarget.id, rejectReason.trim());
    setActionLoading(false);
    if (res.success) { closeRejectDialog(); loadData(); return; }
    // Optimistic update for already-processed submissions
    if ((res as any).status === 404 || res.message?.toLowerCase().includes("not found")) {
      setSubmissions((prev) =>
        prev.map((s) => s.id === rejectTarget.id
          ? { ...s, verificationStatus: "Rejected", rejectionReason: rejectReason }
          : s
        )
      );
      closeRejectDialog();
    } else {
      setActionError(res.message || "Failed to reject submission.");
    }
  }

  function openRejectDialog(sub: AdminSubmission) {
    setRejectTarget(sub); setSelected(null); setRejectReason(""); setActionError("");
  }
  function closeRejectDialog() {
    setRejectTarget(null); setRejectReason(""); setActionError("");
  }

  // FIX: Admin logout → homepage, not admin login
  function handleLogout() { clearTokens(); router.push("/"); }

  return (
    <div className="flex min-h-screen bg-stone-950">
      {/* Sidebar */}
      <aside className="hidden w-56 shrink-0 flex-col border-r border-stone-800 bg-stone-900 lg:flex">
        <div className="flex items-center gap-2 border-b border-stone-800 px-5 py-4">
          <ShieldCheck size={18} className="text-[var(--primary)]" />
          <span className="font-heading font-semibold text-white text-sm">Admin Panel</span>
        </div>
        <nav className="flex flex-col gap-1 p-3 flex-1">
          {(
            [
              ["submissions", "Submissions"],
              ["users", "Users"],
              ["analytics", "Analytics"],
              ["reports", "Reports"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveNav(id)}
              className={cn(
                "rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors",
                activeNav === id
                  ? "bg-[var(--primary)]/20 text-[var(--primary)]"
                  : "text-stone-400 hover:bg-stone-800 hover:text-stone-200"
              )}
            >
              {label}
            </button>
          ))}
        </nav>
        <div className="border-t border-stone-800 p-3 flex flex-col gap-1">
          <div className="mb-2 px-3">
            <p className="text-xs font-medium text-stone-300">CBH Admin</p>
            <p className="text-[11px] text-stone-500">admin@cbh.com</p>
          </div>
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-stone-400 hover:bg-stone-800 hover:text-stone-200 transition-colors"
          >
            <Home size={14} /> Back to Site
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-stone-400 hover:bg-rose-950 hover:text-rose-400 transition-colors"
          >
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        {/* Mobile header */}
        <div className="border-b border-stone-800 bg-stone-900 px-4 py-3 flex items-center justify-between lg:hidden">
          <p className="font-heading font-semibold text-white text-sm">Admin Dashboard</p>
          <button onClick={handleLogout} className="text-stone-400 hover:text-rose-400">
            <LogOut size={16} />
          </button>
        </div>

        <div className="p-6 lg:p-8">
          {activeNav === "submissions" && (
            <>
              <h1 className="font-heading mb-6 text-2xl font-bold text-white">Business Submissions</h1>
              <div className="mb-6">
                <AdminStatsBar stats={stats} loading={loading} />
              </div>
              <div className="mb-4 flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full rounded-xl border border-stone-700 bg-stone-800 py-2.5 pl-9 pr-4 text-sm text-white outline-none transition-colors placeholder:text-stone-500 focus:border-[var(--primary)]"
                    placeholder="Search by business name or owner…"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-stone-700 bg-stone-800 px-4 py-2.5 text-sm text-stone-200 outline-none transition-colors focus:border-[var(--primary)]"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s === "All" ? "All Status" : s}
                    </option>
                  ))}
                </select>
              </div>
              <SubmissionsTable
                submissions={submissions}
                loading={loading}
                onView={setSelected}
                onApprove={approve}
                onReject={openRejectDialog}
              />
            </>
          )}

          {activeNav === "users" && (
            <div className="rounded-xl border border-stone-800 bg-stone-900/80 p-8 text-stone-400">
              <h1 className="font-heading mb-2 text-xl font-bold text-white">Users</h1>
              <p className="text-sm">
                Wire <code className="text-[var(--primary)]">GET /api/v1/admin/users</code> to list buyers and business
                owners. This panel is ready for your backend.
              </p>
            </div>
          )}

          {activeNav === "analytics" && (
            <div className="rounded-xl border border-stone-800 bg-stone-900/80 p-8 text-stone-400">
              <h1 className="font-heading mb-2 text-xl font-bold text-white">Platform analytics</h1>
              <p className="text-sm">
                Aggregate engagement charts (requests, eco validations, proofs) can plug into{" "}
                <code className="text-[var(--primary)]">/api/v1/admin/analytics</code>.
              </p>
            </div>
          )}

          {activeNav === "reports" && (
            <div>
              <h1 className="font-heading mb-2 text-2xl font-bold text-white">Reports for grants & partners</h1>
              <p className="mb-6 text-sm text-stone-400">
                Export-ready metrics for NGOs, government programs, and internal strategy.
              </p>
              <div className="mb-6 flex gap-2">
                {(["30d", "90d", "12m"] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setReportRange(r)}
                    className={cn(
                      "rounded-lg px-4 py-2 text-xs font-semibold transition-colors",
                      reportRange === r
                        ? "bg-[var(--primary)] text-white"
                        : "bg-stone-800 text-stone-300 hover:bg-stone-700"
                    )}
                  >
                    {r === "30d" ? "30 days" : r === "90d" ? "90 days" : "12 months"}
                  </button>
                ))}
              </div>
              {reportLoading ? (
                <div className="h-40 animate-pulse rounded-xl bg-stone-800" />
              ) : reportData ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {(
                    [
                      ["Period", reportData.periodLabel],
                      ["New users", String(reportData.newUsers)],
                      ["New businesses", String(reportData.newBusinesses)],
                      ["Connection requests", String(reportData.connectionRequests)],
                      ["Verifications approved", String(reportData.verifiedApprovals)],
                      ["Eco claims reviewed", String(reportData.ecoClaimsReviewed)],
                      ["Purchase proofs", String(reportData.purchaseProofsUploaded)],
                    ] as const
                  ).map(([k, v]) => (
                    <div key={k} className="rounded-xl border border-stone-800 bg-stone-900/80 p-4">
                      <p className="text-xs text-stone-500">{k}</p>
                      <p className="font-heading mt-1 text-lg font-semibold text-white">{v}</p>
                    </div>
                  ))}
                  {reportData.notes && (
                    <p className="sm:col-span-2 lg:col-span-3 text-xs text-stone-500">{reportData.notes}</p>
                  )}
                </div>
              ) : null}
            </div>
          )}
        </div>
      </main>

      {selected && (
        <SubmissionModal
          submission={selected}
          actionLoading={actionLoading}
          actionError={actionError}
          onClose={() => { setSelected(null); setActionError(""); }}
          onApprove={approve}
          onReject={openRejectDialog}
        />
      )}

      {rejectTarget && (
        <RejectDialog
          submission={rejectTarget}
          reason={rejectReason}
          actionLoading={actionLoading}
          actionError={actionError}
          onReasonChange={setRejectReason}
          onConfirm={reject}
          onClose={closeRejectDialog}
        />
      )}
    </div>
  );
}
