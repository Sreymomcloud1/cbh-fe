"use client";
// components/startup/StartupCard.tsx
// UPDATED: Added bookmark button, eco badge, bulk badge, investment badge
// Verification badge still comes entirely from backend — no hardcoded logic

import { useCallback } from "react";
import Link from "next/link";
import { BadgeCheck, MapPin, Clock, Bookmark, BookmarkCheck } from "lucide-react";
import { avatarColor, cn, truncate } from "@/lib/utils";
import { Avatar } from "@/components/ui/Avatar";
import { useBookmarks } from "@/hooks/useBookmarks";
import { ECO_LEVEL_LABELS, ECO_LEVEL_COLORS } from "@/data";
import type { Startup } from "@/types";

interface StartupCardProps {
  startup: Startup;
  showBookmark?: boolean;
}

export function StartupCard({ startup, showBookmark = true }: StartupCardProps) {
  const href = `/startups/${startup.slug ?? startup.id}`;
  const { isBookmarked, toggle } = useBookmarks();
  const bookmarked = isBookmarked(startup.id);

  const ecoLevel: string = startup.ecoLevel ?? "none";

  const handleBookmark = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(startup);
  }, [startup, toggle]);

  return (
    <Link
      href={href}
      className="group relative flex flex-col rounded-xl border border-[var(--border)] bg-white p-4 sm:p-5 transition-all hover:border-orange-200 hover:shadow-md active:scale-[0.99]"
    >
      {/* NEW: Bookmark button (top-right corner) */}
      {showBookmark && (
        <button
          onClick={handleBookmark}
          aria-label={bookmarked ? "Remove bookmark" : "Save startup"}
          className={cn(
            "absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg transition-all z-10",
            bookmarked
              ? "text-[var(--primary)] bg-[var(--primary)]/10"
              : "text-[var(--muted-foreground)] hover:text-[var(--primary)] hover:bg-[var(--muted)]"
          )}
        >
          {bookmarked ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
        </button>
      )}

      <div className="flex items-start gap-3 mb-3 pr-8">
        <Avatar initials={startup.logo} size="lg" shape="rounded" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <h3 className="font-heading font-semibold text-sm group-hover:text-[var(--primary)] transition-colors truncate">
              {startup.name}
            </h3>
            {startup.verified && <BadgeCheck size={13} className="shrink-0 text-emerald-500" />}
          </div>
          <div className="flex items-center gap-1 text-[11px] text-[var(--muted-foreground)]">
            <MapPin size={9} />
            <span className="truncate">{startup.location}</span>
          </div>
        </div>
      </div>

      <p className="flex-1 text-xs text-[var(--muted-foreground)] leading-relaxed mb-4">
        {truncate(startup.tagline, 80)}
      </p>

      <div className="flex flex-wrap gap-1.5">
        <span className="rounded-md border border-[var(--border)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted-foreground)]">
          {startup.industry}
        </span>
        <span className="rounded-md bg-[var(--muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted-foreground)]">
          {startup.fundingStage}
        </span>

        {/* Verified / Pending badge — from backend only */}
        {startup.verified ? (
          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">✓ Verified</span>
        ) : (
          <span className="flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">
            <Clock size={9} /> Pending
          </span>
        )}

        {/* NEW: Eco badge — shown when startup has eco practices */}
        {ecoLevel !== "none" && ECO_LEVEL_LABELS[ecoLevel] && (
          <span className={cn("rounded-md px-2 py-0.5 text-[11px] font-medium", ECO_LEVEL_COLORS[ecoLevel])}>
            {ECO_LEVEL_LABELS[ecoLevel]}
          </span>
        )}

        {/* NEW: Bulk capable indicator */}
        {startup.bulkCapable && (
          <span className="rounded-md bg-orange-50 px-2 py-0.5 text-[11px] font-medium text-orange-700">
            📦 Bulk Orders
          </span>
        )}

        {/* NEW: Investment Ready indicator */}
        {startup.investmentEnabled && (
          <span className="rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">
            💰 Seeking Investment
          </span>
        )}
      </div>
    </Link>
  );
}
