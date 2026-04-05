"use client";
import { Modal } from "@/components/ui/Modal";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import type { AdminSubmission } from "@/types";

interface RejectDialogProps {
  submission: AdminSubmission;
  reason: string;
  actionLoading: boolean;
  actionError: string;
  onReasonChange: (value: string) => void;
  onConfirm: () => void;
  onClose: () => void;
}

export function RejectDialog({
  submission, reason, actionLoading, actionError,
  onReasonChange, onConfirm, onClose,
}: RejectDialogProps) {
  return (
    <Modal title="Reject Submission" onClose={onClose} dark className="max-w-md">
      <div className="p-6 flex flex-col gap-4">
        <p className="text-sm text-stone-400">
          Provide a reason for rejecting{" "}
          <strong className="text-stone-200">{submission.businessName}</strong>.
        </p>

        <textarea
          value={reason}
          onChange={(e) => onReasonChange(e.target.value)}
          rows={3}
          className="w-full resize-none rounded-lg border border-stone-700 bg-stone-800 px-3 py-2.5 text-sm text-white outline-none focus:border-rose-500 placeholder:text-stone-600 transition-colors"
          placeholder="e.g. Incomplete documentation — please resubmit with certified ID."
        />

        <ErrorAlert message={actionError} dark />

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-lg border border-stone-700 py-2.5 text-sm font-medium text-stone-300 hover:bg-stone-800"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={!reason.trim() || actionLoading}
            className="flex-1 rounded-lg bg-rose-600 py-2.5 text-sm font-semibold text-white hover:bg-rose-700 disabled:opacity-50"
          >
            {actionLoading ? "Rejecting…" : "Confirm Rejection"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
