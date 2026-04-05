"use client";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import type { ConnectionRequest } from "@/types";

const FILTERS = ["all", "new", "reviewed", "responded", "declined"];

interface RequestsPanelProps {
  requests: ConnectionRequest[];
  filter: string;
  loading: boolean;
  onFilterChange: (f: string) => void;
  onSelectRequest: (r: ConnectionRequest) => void;
}

export function RequestsPanel({ requests, filter, loading, onFilterChange, onSelectRequest }: RequestsPanelProps) {
  const filtered = requests.filter(
    (r) => filter === "all" || r.status.toLowerCase() === filter
  );

  return (
    <div className="flex flex-col gap-5 animate-fade-in">
      <h1 className="font-heading text-2xl font-bold">Connection Requests</h1>

      {/* Filter chips */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => onFilterChange(f)}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors",
              filter === f
                ? "bg-[var(--primary)] text-white"
                : "border border-[var(--border)] bg-white hover:bg-[var(--muted)]"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 rounded-xl border border-[var(--border)] bg-white animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-[var(--border)] bg-white py-16 text-center text-sm text-[var(--muted-foreground)]">
          No requests in this category
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((req) => (
            <div
              key={req.id}
              onClick={() => onSelectRequest(req)}
              className="flex cursor-pointer items-center gap-4 rounded-xl border border-[var(--border)] bg-white p-4 hover:border-[var(--primary)]/30 transition-colors"
            >
              <Avatar initials={req.from.avatar} size="lg" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="font-medium text-sm">{req.from.name}</p>
                  <span className="text-xs text-[var(--muted-foreground)]">· {req.from.company}</span>
                </div>
                <p className="truncate text-xs text-[var(--muted-foreground)]">{req.subject}</p>
              </div>
              <div className="flex flex-col items-end gap-1.5 shrink-0">
                <Badge variant="status">{req.status}</Badge>
                <Badge variant="purpose">{req.purpose}</Badge>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
