"use client";
// hooks/useBookmarks.ts
// NEW: Client-side bookmark system using localStorage.
// No backend required — works immediately, persists between visits.

import { useState, useEffect, useCallback } from "react";
import type { BookmarkedStartup, Startup } from "@/types";

const STORAGE_KEY = "cbh_bookmarks";

function load(): BookmarkedStartup[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as BookmarkedStartup[]) : [];
  } catch { return []; }
}

function save(items: BookmarkedStartup[]) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch {}
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<BookmarkedStartup[]>([]);

  useEffect(() => { setBookmarks(load()); }, []);

  const isBookmarked = useCallback(
    (id: string) => bookmarks.some((b) => b.id === id),
    [bookmarks]
  );

  const toggle = useCallback((startup: Startup) => {
    setBookmarks((prev) => {
      const exists = prev.some((b) => b.id === startup.id);
      const updated = exists
        ? prev.filter((b) => b.id !== startup.id)
        : [...prev, {
            id: startup.id, slug: startup.slug, name: startup.name,
            tagline: startup.tagline, industry: startup.industry,
            fundingStage: startup.fundingStage, location: startup.location,
            verified: startup.verified, logo: startup.logo,
            savedAt: new Date().toISOString(),
          }];
      save(updated);
      return updated;
    });
  }, []);

  const remove = useCallback((id: string) => {
    setBookmarks((prev) => { const u = prev.filter((b) => b.id !== id); save(u); return u; });
  }, []);

  const clear = useCallback(() => { setBookmarks([]); save([]); }, []);

  return { bookmarks, isBookmarked, toggle, remove, clear };
}
