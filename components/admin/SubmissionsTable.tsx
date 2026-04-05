"use client";
// components/admin/SubmissionsTable.tsx
// Shows Approve/Reject buttons for ALL statuses — not just Pending.
// This allows re-processing after a mistake.

import { Eye, FileText } from "lucide-react";
import { cn, statusStyles, formatDate, avatarColor } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import type { AdminSubmission } from "@/types";

interface SubmissionsTableProps {
  submissions: AdminSubmission[];
  loading: boolean;
  onView:    (s: AdminSubmission) => void;
  onApprove: (id: string) => void;
  onReject:  (s: AdminSubmission) => void;
}

export function SubmissionsTable({
  submissions, loading, onView, onApprove, onReject,
}: SubmissionsTableProps) {
  const skeletonRows = Array.from({ length: 5 });

  return (
    <>
      {/* ── Desktop table ─────────────────────────────────────────────────── */}
      <div className="hidden rounded-xl border border-stone-800 bg-stone-900 overflow-hidden lg:block">
        <table className="w-full text-sm">
          <thead className="border-b border-stone-800">
            <tr className="text-left">
              {["Business", "Owner", "Category", "Docs", "Registered", "Status", "Actions"].map((h) => (
                <th key={h} className="px-5 py-3 text-xs font-medium text-stone-500">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-800">
            {loading
              ? skeletonRows.map((_, i) => (
                <tr key={i}>
                  <td colSpan={7} className="px-5 py-4">
                    <div className="h-8 rounded bg-stone-800 animate-pulse" />
                  </td>
                </tr>
              ))
              : submissions.length === 0
                ? (
                  <tr>
                    <td colSpan={7} className="px-5 py-10 text-center text-sm text-stone-500">
                      No submissions found
                    </td>
                  </tr>
                )
                : submissions.map((sub) => (
                  <tr key={sub.id} className="hover:bg-stone-800/40 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2.5">
                        <Avatar initials={sub.logo} size="sm" shape="rounded" />
                        <span className="font-medium text-stone-200 truncate max-w-[140px]">
                          {sub.businessName}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-stone-400 text-xs">{sub.ownerName}</td>
                    <td className="px-5 py-4 text-stone-400 text-xs">{sub.industry}</td>
                    <td className="px-5 py-4 text-stone-400 text-xs">
                      <span className="flex items-center gap-1">
                        <FileText size={11} /> {sub.documents?.length ?? 0}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-stone-400 text-xs">{formatDate(sub.registeredAt)}</td>
                    <td className="px-5 py-4">
                      <Badge variant="status">{sub.verificationStatus}</Badge>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => onView(sub)}
                          className="flex items-center gap-1 rounded-lg border border-stone-700 px-2.5 py-1.5 text-[11px] font-medium text-stone-300 hover:bg-stone-700 transition-colors"
                        >
                          <Eye size={11} /> View
                        </button>
                        {/* Show Approve for non-Approved submissions */}
                        {sub.verificationStatus !== "Approved" && (
                          <button
                            onClick={() => onApprove(sub.id)}
                            className="rounded-lg bg-emerald-900 px-2.5 py-1.5 text-[11px] font-medium text-emerald-300 hover:bg-emerald-800 transition-colors"
                          >
                            Approve
                          </button>
                        )}
                        {/* Show Reject for non-Rejected submissions */}
                        {sub.verificationStatus !== "Rejected" && (
                          <button
                            onClick={() => onReject(sub)}
                            className="rounded-lg bg-rose-950 px-2.5 py-1.5 text-[11px] font-medium text-rose-400 hover:bg-rose-900 transition-colors"
                          >
                            Reject
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
            }
          </tbody>
        </table>
      </div>

      {/* ── Mobile cards ──────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-3 lg:hidden">
        {loading
          ? skeletonRows.map((_, i) => (
            <div key={i} className="h-24 rounded-xl border border-stone-800 bg-stone-900 animate-pulse" />
          ))
          : submissions.map((sub) => (
            <div key={sub.id} className="rounded-xl border border-stone-800 bg-stone-900 p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <Avatar initials={sub.logo} size="sm" shape="rounded" />
                  <div>
                    <p className="font-medium text-stone-200 text-sm">{sub.businessName}</p>
                    <p className="text-xs text-stone-400">{sub.ownerName} · {sub.industry}</p>
                  </div>
                </div>
                <Badge variant="status">{sub.verificationStatus}</Badge>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => onView(sub)}
                  className="flex-1 rounded-lg border border-stone-700 py-2 text-xs font-medium text-stone-300 hover:bg-stone-800"
                >
                  View
                </button>
                {sub.verificationStatus !== "Approved" && (
                  <button
                    onClick={() => onApprove(sub.id)}
                    className="flex-1 rounded-lg bg-emerald-900 py-2 text-xs font-medium text-emerald-300"
                  >
                    Approve
                  </button>
                )}
                {sub.verificationStatus !== "Rejected" && (
                  <button
                    onClick={() => onReject(sub)}
                    className="flex-1 rounded-lg bg-rose-950 py-2 text-xs font-medium text-rose-400"
                  >
                    Reject
                  </button>
                )}
              </div>
            </div>
          ))
        }
      </div>
    </>
  );
}
