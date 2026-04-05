"use client";
// app/bookmarks/page.tsx
// NEW: Saved/bookmarked startups — stored in localStorage, no login required

import Link from "next/link";
import { Bookmark, Trash2, ArrowLeft, BadgeCheck, MapPin, Clock } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/layout";
import { useBookmarks } from "@/hooks/useBookmarks";
import { avatarColor, cn } from "@/lib/utils";

export default function BookmarksPage() {
  const { bookmarks, remove, clear } = useBookmarks();

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4 py-8 lg:px-8">

        {/* Header */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/businesses"
              className="flex items-center gap-1.5 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
              <ArrowLeft size={15} /> Back
            </Link>
            <div>
              <h1 className="font-heading text-2xl font-bold flex items-center gap-2">
                <Bookmark size={20} className="text-[var(--primary)]" />
                Saved Businesses
              </h1>
              <p className="text-sm text-[var(--muted-foreground)]">
                {bookmarks.length} business{bookmarks.length !== 1 ? "es" : ""} saved
              </p>
            </div>
          </div>
          {bookmarks.length > 0 && (
            <button
              onClick={() => { if (confirm("Clear all saved businesses?")) clear(); }}
              className="flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--muted-foreground)] hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 transition-colors">
              <Trash2 size={13} /> Clear all
            </button>
          )}
        </div>

        {bookmarks.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center gap-5 rounded-xl border border-[var(--border)] bg-white py-20 text-center px-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--muted)]">
              <Bookmark size={28} className="text-[var(--muted-foreground)]" />
            </div>
            <div>
              <h2 className="font-heading font-semibold mb-1">No saved businesses yet</h2>
              <p className="text-sm text-[var(--muted-foreground)] max-w-xs">
                Tap the bookmark icon on any business card to save it for later.
              </p>
            </div>
            <Link href="/businesses"
              className="rounded-lg bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors">
              Explore Businesses
            </Link>
          </div>
        ) : (
          /* Bookmarks grid */
          <div className="grid gap-4 sm:grid-cols-2">
            {bookmarks.map((b) => (
              <div key={b.id}
                className="group relative rounded-xl border border-[var(--border)] bg-white p-5 hover:border-orange-200 hover:shadow-sm transition-all">

                {/* Remove button */}
                <button onClick={() => remove(b.id)}
                  aria-label="Remove bookmark"
                  className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-lg text-[var(--muted-foreground)] hover:bg-rose-50 hover:text-rose-500 transition-colors">
                  <Trash2 size={13} />
                </button>

                <Link href={`/startups/${b.slug ?? b.id}`} className="flex items-start gap-3 pr-8">
                  <div className={cn(
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold",
                    avatarColor(b.logo)
                  )}>
                    {b.logo}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <h3 className="font-heading font-semibold text-sm truncate group-hover:text-[var(--primary)] transition-colors">
                        {b.name}
                      </h3>
                      {b.verified && <BadgeCheck size={13} className="shrink-0 text-emerald-500" />}
                    </div>
                    <p className="text-xs text-[var(--muted-foreground)] flex items-center gap-1 mb-2">
                      <MapPin size={9} /> {b.location}
                    </p>
                    <p className="text-xs text-[var(--muted-foreground)] leading-relaxed line-clamp-2">
                      {b.tagline}
                    </p>
                  </div>
                </Link>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="rounded-md border border-[var(--border)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted-foreground)]">
                    {b.industry}
                  </span>
                  <span className="rounded-md bg-[var(--muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted-foreground)]">
                    {b.fundingStage}
                  </span>
                  {b.verified ? (
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">✓ Verified</span>
                  ) : (
                    <span className="flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">
                      <Clock size={9} /> Pending
                    </span>
                  )}
                  <span className="ml-auto text-[10px] text-[var(--muted-foreground)]">
                    Saved {new Date(b.savedAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
