"use client";
import { Reply } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { formatDate } from "@/lib/utils";
import type { ConnectionRequest } from "@/types";

interface RequestModalProps {
  request: ConnectionRequest;
  onClose: () => void;
  onUpdateStatus: (id: string, status: string) => void;
}

export function RequestModal({ request, onClose, onUpdateStatus }: RequestModalProps) {
  return (
    <Modal title={request.subject} onClose={onClose}>
      <div className="p-6">
        {/* Sender info */}
        <div className="flex items-center gap-3 mb-4">
          <Avatar initials={request.from.avatar} size="lg" />
          <div>
            <p className="font-medium text-sm">{request.from.name}</p>
            <p className="text-xs text-[var(--muted-foreground)]">
              {request.from.company} · {formatDate(request.date)}
            </p>
          </div>
          <div className="ml-auto flex gap-2">
            <Badge variant="status">{request.status}</Badge>
            <Badge variant="purpose">{request.purpose}</Badge>
          </div>
        </div>

        <p className="text-sm text-[var(--muted-foreground)] leading-relaxed mb-5">{request.message}</p>

        {request.budgetRange && (
          <p className="mb-5 text-xs font-medium text-[var(--muted-foreground)]">
            Budget: {request.budgetRange}
          </p>
        )}

        {/* Actions */}
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => onUpdateStatus(request.id, "Reviewed")}
            className="flex items-center gap-1.5 rounded-lg bg-[var(--primary)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--primary)]/90"
          >
            <Reply size={12} /> Mark Reviewed
          </button>
          <button
            onClick={() => onUpdateStatus(request.id, "Responded")}
            className="rounded-lg border border-emerald-300 px-4 py-2 text-xs font-medium text-emerald-700 hover:bg-emerald-50"
          >
            Mark Responded
          </button>
          <button
            onClick={() => onUpdateStatus(request.id, "Declined")}
            className="rounded-lg border border-rose-200 px-4 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50"
          >
            Decline
          </button>
        </div>
      </div>
    </Modal>
  );
}
