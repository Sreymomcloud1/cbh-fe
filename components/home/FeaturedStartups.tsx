"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StartupCard } from "@/components/startup/StartupCard";
import type { Startup } from "@/types";

interface FeaturedStartupsProps {
  startups: Startup[];
}

function SkeletonCard() {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-white p-5 animate-pulse">
      <div className="flex gap-3 mb-3">
        <div className="h-10 w-10 rounded-xl bg-stone-200" />
        <div className="flex-1">
          <div className="h-3 bg-stone-200 rounded w-2/3 mb-2" />
          <div className="h-2.5 bg-stone-100 rounded w-1/2" />
        </div>
      </div>
      <div className="h-2.5 bg-stone-100 rounded mb-2" />
      <div className="h-2.5 bg-stone-100 rounded w-4/5" />
    </div>
  );
}

export function FeaturedStartups({ startups }: FeaturedStartupsProps) {
  return (
    <section className="bg-[var(--muted)] px-4 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="font-heading mb-1 text-2xl font-bold md:text-3xl">Featured Startups</h2>
            <p className="text-sm text-[var(--muted-foreground)]">Verified businesses from Cambodia's ecosystem</p>
          </div>
          <Link href="/businesses"
            className="hidden items-center gap-1.5 text-sm font-medium text-[var(--primary)] hover:underline sm:flex">
            View all <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {startups.length === 0
            ? [1, 2, 3].map((i) => <SkeletonCard key={i} />)
            : startups.map((s) => <StartupCard key={s.id} startup={s} />)
          }
        </div>
      </div>
    </section>
  );
}
