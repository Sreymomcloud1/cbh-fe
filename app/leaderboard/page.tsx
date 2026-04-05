"use client";

import { useEffect, useState } from "react";
import { Trophy } from "lucide-react";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/layout";
import { buyerService, type LeaderboardEntry } from "@/services/buyerService";

const DEMO: LeaderboardEntry[] = [
  { rank: 1, name: "Buyer community", points: 0, badge: "—" },
];

export default function LeaderboardPage() {
  const [rows, setRows] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    buyerService
      .leaderboard(20)
      .then((r) => {
        if (r.success && Array.isArray(r.data) && r.data.length) setRows(r.data);
        else setRows(DEMO);
      })
      .catch(() => setRows(DEMO))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-2xl px-4 py-10 lg:px-8">
        <div className="mb-6 flex items-center gap-2">
          <Trophy className="text-amber-500" size={28} />
          <h1 className="font-heading text-2xl font-bold">Buyer leaderboard</h1>
        </div>
        <p className="mb-6 text-sm text-[var(--muted-foreground)]">
          Optional visibility for top engaged buyers (points from requests, verified purchases, and feedback). Rankings
          fill in automatically once your backend enables the endpoint.
        </p>
        {loading ? (
          <div className="h-40 animate-pulse rounded-xl bg-[var(--muted)]" />
        ) : (
          <ol className="overflow-hidden rounded-xl border border-[var(--border)] bg-white">
            {rows.map((row) => (
              <li
                key={`${row.rank}-${row.name}`}
                className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3 last:border-0"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--muted)] text-sm font-bold">
                    {row.rank}
                  </span>
                  <span className="font-medium">{row.name}</span>
                </span>
                <span className="text-sm text-[var(--muted-foreground)]">
                  {row.points} pts {row.badge ? `· ${row.badge}` : ""}
                </span>
              </li>
            ))}
          </ol>
        )}
        <p className="mt-6 text-center text-sm">
          <Link href="/customer/dashboard" className="font-medium text-[var(--primary)] hover:underline">
            Go to your rewards →
          </Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
