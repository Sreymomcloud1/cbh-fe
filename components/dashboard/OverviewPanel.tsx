"use client";
import { Eye, MessageSquare, TrendingUp, Star } from "lucide-react";
import { cn, avatarColor, statusStyles, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import type { StartupStats, ConnectionRequest } from "@/types";

interface OverviewPanelProps {
  userName: string;
  stats: StartupStats | null;
  requests: ConnectionRequest[];
  loading: boolean;
  onViewAll: () => void;
  onSelectRequest: (r: ConnectionRequest) => void;
}

const STAT_CARDS = (stats: StartupStats | null) => [
  { label: "Profile Views",  value: stats?.profileViews ?? "—",               icon: Eye,          color: "text-sky-600 bg-sky-50"       },
  { label: "New Requests",   value: stats?.newRequests  ?? "—",               icon: MessageSquare, color: "text-amber-600 bg-amber-50"   },
  { label: "This Month",     value: stats?.thisMonth    ?? "—",               icon: TrendingUp,   color: "text-emerald-600 bg-emerald-50" },
  { label: "Response Rate",  value: stats ? `${stats.responseRate}%` : "—",  icon: Star,         color: "text-violet-600 bg-violet-50"  },
];

export function OverviewPanel({ userName, stats, requests, loading, onViewAll, onSelectRequest }: OverviewPanelProps) {
  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div>
        <h1 className="font-heading text-2xl font-bold">Welcome back, {userName} 👋</h1>
        <p className="text-sm text-[var(--muted-foreground)]">Here's what's happening with your startup</p>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STAT_CARDS(stats).map((s) => (
          <div key={s.label} className="rounded-xl border border-[var(--border)] bg-white p-5">
            <div className={cn("mb-3 flex h-9 w-9 items-center justify-center rounded-lg", s.color)}>
              <s.icon size={16} />
            </div>
            <p className="font-heading text-2xl font-bold">
              {loading ? <span className="inline-block h-6 w-12 rounded bg-stone-200 animate-pulse" /> : s.value}
            </p>
            <p className="text-xs font-medium mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Recent requests */}
      <div className="rounded-xl border border-[var(--border)] bg-white p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading font-semibold">Recent Requests</h2>
          <button onClick={onViewAll} className="text-xs text-[var(--primary)] hover:underline">View all</button>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => <div key={i} className="h-12 bg-stone-100 rounded-lg animate-pulse" />)}
          </div>
        ) : requests.length === 0 ? (
          <p className="py-6 text-center text-sm text-[var(--muted-foreground)]">
            No requests yet — share your profile to get started
          </p>
        ) : (
          <div className="flex flex-col divide-y divide-[var(--border)]">
            {requests.slice(0, 4).map((req) => (
              <button
                key={req.id}
                onClick={() => onSelectRequest(req)}
                className="flex items-center justify-between py-3 text-left first:pt-0 last:pb-0 hover:opacity-80 transition-opacity"
              >
                <div className="flex items-center gap-3">
                  <Avatar initials={req.from.avatar} size="sm" />
                  <div>
                    <p className="text-sm font-medium">{req.from.name}</p>
                    <p className="max-w-[200px] truncate text-xs text-[var(--muted-foreground)]">{req.subject}</p>
                  </div>
                </div>
                <Badge variant="status">{req.status}</Badge>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
