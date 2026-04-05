"use client";
import { FileText } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { formatDate } from "@/lib/utils";
import type { AdminSubmission } from "@/types";

interface SubmissionModalProps {
  submission: AdminSubmission;
  actionLoading: boolean;
  actionError: string;
  onClose: () => void;
  onApprove: (id: string) => void;
  onReject: (s: AdminSubmission) => void;
}

export function SubmissionModal({
  submission, actionLoading, actionError, onClose, onApprove, onReject,
}: SubmissionModalProps) {
  const fields: [string, string][] = [
    ["Owner",      submission.ownerName],
    ["Email",      submission.ownerEmail],
    ["Phone",      submission.phone || "—"],
    ["Industry",   submission.industry],
    ["Funding",    submission.fundingStage],
    ["Location",   submission.location],
    ["Website",    submission.website || "—"],
    ["Registered", formatDate(submission.registeredAt)],
  ];

  return (
    <Modal title={submission.businessName} onClose={onClose} dark>
      <div className="p-6 flex flex-col gap-4">
        <ErrorAlert message={actionError} dark />

        <dl className="grid grid-cols-2 gap-3">
          {fields.map(([k, v]) => (
            <div key={k}>
              <dt className="text-[11px] text-stone-500 mb-0.5">{k}</dt>
              <dd className="text-xs font-medium text-stone-200 break-all">{v}</dd>
            </div>
          ))}
        </dl>

        <div>
          <p className="text-[11px] text-stone-500 mb-1">Description</p>
          <p className="text-xs text-stone-300 leading-relaxed">{submission.description}</p>
        </div>

        <div>
          <p className="text-[11px] text-stone-500 mb-2">
            Documents ({submission.documents?.length ?? 0})
          </p>
          <div className="flex flex-wrap gap-2">
            {(submission.documents ?? []).map((doc) => (
              <span
                key={doc}
                className="flex items-center gap-1.5 rounded-lg border border-stone-700 bg-stone-800 px-3 py-1.5 text-xs text-stone-300"
              >
                <FileText size={11} />
                {doc}
              </span>
            ))}
          </div>
        </div>

        {/* Show actions for any status so admin can re-process mistakes */}
        {(submission.verificationStatus === "Pending" || submission.verificationStatus === "Approved" || submission.verificationStatus === "Rejected") && (
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => onApprove(submission.id)}
              disabled={actionLoading}
              className="flex-1 rounded-lg bg-emerald-800 py-2.5 text-sm font-semibold text-emerald-200 hover:bg-emerald-700 disabled:opacity-60"
            >
              {actionLoading ? "…" : "Approve"}
            </button>
            <button
              onClick={() => onReject(submission)}
              className="flex-1 rounded-lg bg-rose-950 py-2.5 text-sm font-semibold text-rose-300 hover:bg-rose-900"
            >
              Reject
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
}
