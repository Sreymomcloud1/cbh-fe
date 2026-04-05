import { FileText, Clock, CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AdminStats } from "@/types";

interface AdminStatsBarProps {
  stats: AdminStats | null;
  loading: boolean;
}

export function AdminStatsBar({ stats, loading }: AdminStatsBarProps) {
  const cards = [
    { label: "Total",    value: stats?.totalSubmissions ?? "—", icon: FileText,     color: "text-stone-400 bg-stone-800 border-stone-700" },
    { label: "Pending",  value: stats?.pending          ?? "—", icon: Clock,        color: "text-amber-400 bg-amber-950 border-amber-900" },
    { label: "Approved", value: stats?.approved         ?? "—", icon: CheckCircle2, color: "text-emerald-400 bg-emerald-950 border-emerald-900" },
    { label: "Rejected", value: stats?.rejected         ?? "—", icon: XCircle,      color: "text-rose-400 bg-rose-950 border-rose-900" },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-4">
      {cards.map((stat) => (
        <div key={stat.label} className={cn("rounded-xl border p-4", stat.color)}>
          <stat.icon size={16} className="mb-2" />
          <p className="font-heading text-2xl font-bold text-white">
            {loading ? (
              <span className="inline-block h-7 w-12 rounded bg-stone-700 animate-pulse" />
            ) : stat.value}
          </p>
          <p className="text-xs mt-0.5">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
