import { api } from "@/lib/api";
import type { AdminSubmission, AdminStats } from "@/types";

export interface AdminReportSummary {
  periodLabel: string;
  newUsers: number;
  newBusinesses: number;
  connectionRequests: number;
  verifiedApprovals: number;
  ecoClaimsReviewed: number;
  purchaseProofsUploaded: number;
  notes?: string;
}

export const adminService = {
  /** Load submissions with optional filters */
  listSubmissions: (params: URLSearchParams) =>
    api.get<AdminSubmission[]>(`/api/v1/admin/submissions?${params.toString()}`),

  /** Dashboard aggregate stats */
  getStats: () =>
    api.get<AdminStats>("/api/v1/admin/stats"),

  /** Approve a pending submission */
  approve: (id: string) =>
    api.patch(`/api/v1/admin/submissions/${id}/approve`, {}),

  /** Reject a pending submission with a reason */
  reject: (id: string, rejectionReason: string) =>
    api.patch(`/api/v1/admin/submissions/${id}/reject`, { rejectionReason }),

  /** Grants / funding metrics — backend implements aggregation */
  getReports: (range: "30d" | "90d" | "12m" = "30d") =>
    api.get<AdminReportSummary>(`/api/v1/admin/reports?range=${range}`),
};
