"use client";
import type { Analytics } from "@/types";

interface AnalyticsPanelProps {
  analytics: Analytics | null;
  loading: boolean;
}

export function AnalyticsPanel({ analytics, loading }: AnalyticsPanelProps) {
  return (
    <div className="flex flex-col gap-5 animate-fade-in">
      <h1 className="font-heading text-2xl font-bold">Analytics</h1>

      {loading || !analytics ? (
        <div className="h-48 rounded-xl border border-[var(--border)] bg-white animate-pulse" />
      ) : (
        <>
          <div className="rounded-xl border border-[var(--border)] bg-white p-6">
            <h2 className="font-heading mb-5 font-semibold text-sm">Requests by Purpose</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {Object.entries(analytics.requestsByPurpose).map(([key, value]) => (
                <div key={key} className="rounded-xl border border-[var(--border)] p-4 text-center">
                  <p className="font-heading text-3xl font-bold mb-1">{value}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">{key}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "This Month",    value: analytics.thisMonth },
              { label: "Response Rate", value: `${analytics.responseRate}%` },
              { label: "Total Requests", value: analytics.totalRequests },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-[var(--border)] bg-white p-5 text-center">
                <p className="font-heading text-3xl font-bold">{stat.value}</p>
                <p className="text-xs text-[var(--muted-foreground)]">{stat.label}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
