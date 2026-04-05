"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X, Bookmark } from "lucide-react";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/layout";
import { StartupCard, StartupFilters } from "@/components/startup";
import { PageSpinner } from "@/components/ui/Spinner";
import { startupService } from "@/services/startupService";
import { useDebounce } from "@/hooks/useDebounce";
import { useBookmarks } from "@/hooks/useBookmarks";
import { INDUSTRIES, FUNDING_STAGES, CAMBODIA_CITIES } from "@/data";
import type { Startup, BusinessEntityType, EcoLevel } from "@/types";

export type DirectoryPreset = "all" | BusinessEntityType;

interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface BusinessDirectoryViewProps {
  title: string;
  subtitle?: string;
  preset: DirectoryPreset;
}

function matchesPreset(item: Startup, preset: DirectoryPreset): boolean {
  if (preset === "all") return true;
  const t = item.businessType ?? inferBusinessType(item);
  return t === preset;
}

function inferBusinessType(s: Startup): BusinessEntityType {
  const stage = (s.fundingStage ?? "").toLowerCase();
  if (stage.includes("series") || stage.includes("seed") || stage.includes("pre-seed")) return "startup";
  if (s.employees && parseInt(s.employees, 10) > 50) return "company";
  return "sme";
}

export function BusinessDirectoryView({ title, subtitle, preset }: BusinessDirectoryViewProps) {
  return (
    <Suspense fallback={<PageSpinner />}>
      <BusinessDirectoryInner title={title} subtitle={subtitle} preset={preset} />
    </Suspense>
  );
}

function BusinessDirectoryInner({ title, subtitle, preset }: BusinessDirectoryViewProps) {
  const searchParams = useSearchParams();
  const initialIndustry = searchParams.get("industry") ?? "";
  const { bookmarks } = useBookmarks();

  const [startups, setStartups] = useState<Startup[]>([]);
  const [allFetched, setAllFetched] = useState<Startup[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [industries, setIndustries] = useState<string[]>(initialIndustry ? [initialIndustry] : []);
  const [stages, setStages] = useState<string[]>([]);
  const [locations, setLocations] = useState<string[]>([]);
  const [ecoLevels, setEcoLevels] = useState<EcoLevel[]>([]);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [bulkOnly, setBulkOnly] = useState(false);
  const [investmentOnly, setInvestmentOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");

  const debouncedSearch = useDebounce(search, 300);

  const applyClientFilters = useCallback(
    (items: Startup[]) =>
      items.filter((s) => {
        if (!matchesPreset(s, preset)) return false;
        const iMatch = industries.length === 0 || industries.includes(s.industry);
        const sMatch = stages.length === 0 || stages.includes(s.fundingStage);
        const vMatch = !verifiedOnly || s.verified === true;
        const lMatch = locations.length === 0 || locations.some((city) => s.location.includes(city));
        const eco = (s.ecoLevel ?? "none") as EcoLevel;
        const eMatch = ecoLevels.length === 0 || ecoLevels.includes(eco);
        const bMatch = !bulkOnly || s.bulkCapable === true;
        const invMatch = !investmentOnly || s.investmentEnabled === true;
        return iMatch && sMatch && vMatch && lMatch && eMatch && bMatch && invMatch;
      }),
    [industries, stages, verifiedOnly, locations, ecoLevels, bulkOnly, investmentOnly, preset]
  );

  const fetchStartups = useCallback(async () => {
    setLoading(true);
    setError("");
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("limit", "20");
    if (debouncedSearch) params.set("search", debouncedSearch);
    if (industries.length === 1) params.set("industry", industries[0]!);
    if (stages.length === 1) params.set("fundingStage", stages[0]!);
    if (preset !== "all") params.set("businessType", preset);
    if (verifiedOnly) params.set("verified", "true");
    if (bulkOnly) params.set("bulkCapable", "true");
    if (investmentOnly) params.set("investmentEnabled", "true");
    if (ecoLevels.length === 1) params.set("ecoLevel", ecoLevels[0]!);

    try {
      const res = await startupService.list(params);
      const items: Startup[] = Array.isArray(res.data) ? res.data : [];
      setAllFetched(items);
      setStartups(applyClientFilters(items));
      setPagination((res as { pagination?: PaginationMeta }).pagination ?? null);
    } catch {
      setError("Could not load businesses. Make sure the backend is running.");
      setStartups([]);
    } finally {
      setLoading(false);
    }
  }, [
    debouncedSearch,
    industries,
    stages,
    page,
    applyClientFilters,
    preset,
    verifiedOnly,
    bulkOnly,
    investmentOnly,
    ecoLevels,
  ]);

  useEffect(() => {
    fetchStartups();
  }, [fetchStartups]);

  useEffect(() => {
    setStartups(applyClientFilters(allFetched));
  }, [verifiedOnly, locations, ecoLevels, bulkOnly, investmentOnly, applyClientFilters, allFetched]);

  function toggle<T>(arr: T[], item: T, set: (v: T[]) => void) {
    setPage(1);
    set(arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item]);
  }

  function clearAll() {
    setIndustries([]);
    setStages([]);
    setLocations([]);
    setEcoLevels([]);
    setVerifiedOnly(false);
    setBulkOnly(false);
    setInvestmentOnly(false);
    setSearch("");
    setPage(1);
  }

  const activeFilters = [
    ...industries,
    ...stages,
    ...locations,
    ...ecoLevels.map((e) => `Eco: ${e}`),
    ...(verifiedOnly ? ["Verified Only"] : []),
    ...(bulkOnly ? ["Bulk orders"] : []),
    ...(investmentOnly ? ["Investment ready"] : []),
  ];

  const FilterPanel = () => (
    <StartupFilters
      industries={industries}
      stages={stages}
      locations={locations}
      ecoLevels={ecoLevels}
      verifiedOnly={verifiedOnly}
      bulkOnly={bulkOnly}
      investmentOnly={investmentOnly}
      onToggleIndustry={(v) => toggle(industries, v, setIndustries)}
      onToggleStage={(v) => toggle(stages, v, setStages)}
      onToggleLocation={(v) => toggle(locations, v, setLocations)}
      onToggleEcoLevel={(v) => toggle(ecoLevels, v, setEcoLevels)}
      onToggleVerified={() => setVerifiedOnly((x) => !x)}
      onToggleBulk={() => {
        setBulkOnly((x) => !x);
        setPage(1);
      }}
      onToggleInvestment={() => {
        setInvestmentOnly((x) => !x);
        setPage(1);
      }}
    />
  );

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 py-6 lg:px-8 lg:py-8">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h1 className="font-heading mb-1 text-2xl font-bold sm:text-3xl">{title}</h1>
            <p className="text-sm text-[var(--muted-foreground)]">
              {subtitle ??
                (pagination
                  ? `${pagination.total} listing${pagination.total !== 1 ? "s" : ""} in the directory`
                  : `${startups.length} result${startups.length !== 1 ? "s" : ""}`)}
            </p>
          </div>
          <Link
            href="/bookmarks"
            className="flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs font-medium transition-colors hover:bg-[var(--muted)]"
          >
            <Bookmark size={13} />
            <span className="hidden sm:inline">Saved</span>
            {bookmarks.length > 0 && (
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[var(--primary)] text-[10px] font-bold text-white">
                {bookmarks.length}
              </span>
            )}
          </Link>
        </div>

        <div className="mb-4 flex gap-2 sm:gap-3">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]"
            />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-xl border border-[var(--border)] bg-white py-2.5 pl-9 pr-9 text-sm outline-none transition-colors focus:border-[var(--primary)]"
              placeholder="Search by name, industry, products…"
            />
            {search && (
              <button
                onClick={() => {
                  setSearch("");
                  setPage(1);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]"
              >
                <X size={14} />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters((s) => !s)}
            className="flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-white px-3 py-2.5 text-sm font-medium transition-colors hover:bg-[var(--muted)] lg:hidden"
          >
            <SlidersHorizontal size={15} />
            <span className="hidden sm:inline">Filters</span>
            {activeFilters.length > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--primary)] text-[10px] font-bold text-white">
                {activeFilters.length}
              </span>
            )}
          </button>
        </div>

        {activeFilters.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {activeFilters.map((f) => (
              <button
                key={f}
                onClick={() => {
                  if (INDUSTRIES.includes(f)) toggle(industries, f, setIndustries);
                  else if (FUNDING_STAGES.includes(f)) toggle(stages, f, setStages);
                  else if (CAMBODIA_CITIES.includes(f)) toggle(locations, f, setLocations);
                  else if (f.startsWith("Eco: ")) {
                    const id = f.replace("Eco: ", "") as EcoLevel;
                    toggle(ecoLevels, id, setEcoLevels);
                  } else if (f === "Verified Only") setVerifiedOnly(false);
                  else if (f === "Bulk orders") setBulkOnly(false);
                  else if (f === "Investment ready") setInvestmentOnly(false);
                }}
                className="flex items-center gap-1.5 rounded-full bg-[var(--primary)]/10 px-3 py-1 text-xs font-medium text-[var(--primary)] transition-colors hover:bg-[var(--primary)]/20"
              >
                {f} <X size={10} />
              </button>
            ))}
            <button
              onClick={clearAll}
              className="text-xs text-[var(--muted-foreground)] underline hover:text-[var(--foreground)]"
            >
              Clear all
            </button>
          </div>
        )}

        <div className="flex gap-6 lg:gap-7">
          <aside className="hidden w-56 shrink-0 lg:block">
            <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-xl border border-[var(--border)] bg-white p-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-heading text-sm font-semibold">Filters</h3>
                {activeFilters.length > 0 && (
                  <button onClick={clearAll} className="text-xs text-[var(--primary)] hover:underline">
                    Clear
                  </button>
                )}
              </div>
              <FilterPanel />
            </div>
          </aside>

          {showFilters && (
            <div className="fixed inset-0 z-50 flex lg:hidden" onClick={() => setShowFilters(false)}>
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
              <div
                className="animate-slide-in relative ml-auto h-full w-72 overflow-y-auto bg-white p-5 shadow-xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="font-heading font-semibold">Filters</h3>
                  <button onClick={() => setShowFilters(false)} className="rounded-lg p-1.5 hover:bg-[var(--muted)]">
                    <X size={18} />
                  </button>
                </div>
                <FilterPanel />
                <button
                  onClick={() => setShowFilters(false)}
                  className="mt-6 w-full rounded-lg bg-[var(--primary)] py-2.5 text-sm font-semibold text-white"
                >
                  Show {startups.length} result{startups.length !== 1 ? "s" : ""}
                </button>
              </div>
            </div>
          )}

          <div className="min-w-0 flex-1">
            {error && (
              <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </div>
            )}

            {loading ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-44 animate-pulse rounded-xl border border-[var(--border)] bg-white" />
                ))}
              </div>
            ) : startups.length === 0 ? (
              <div className="flex flex-col items-center gap-4 rounded-xl border border-[var(--border)] bg-white px-4 py-16 text-center">
                <Search size={36} className="text-[var(--muted-foreground)]" />
                <div>
                  <h3 className="font-heading mb-1 font-semibold">No businesses found</h3>
                  <p className="text-sm text-[var(--muted-foreground)]">Try adjusting search or filters</p>
                </div>
                <button
                  onClick={clearAll}
                  className="rounded-lg bg-[var(--primary)] px-5 py-2 text-sm font-medium text-white"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <>
                <p className="mb-3 text-sm text-[var(--muted-foreground)]">
                  Showing <strong className="text-[var(--foreground)]">{startups.length}</strong>
                  {pagination && pagination.total > allFetched.length ? ` of ${pagination.total}` : ""} results
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
                  {startups.map((s) => (
                    <StartupCard key={s.id} startup={s} />
                  ))}
                </div>
                {pagination && pagination.totalPages > 1 && (
                  <div className="mt-8 flex items-center justify-center gap-2">
                    <button
                      disabled={page === 1}
                      onClick={() => setPage((p) => p - 1)}
                      className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium transition-colors hover:bg-[var(--muted)] disabled:opacity-40"
                    >
                      Previous
                    </button>
                    <span className="text-sm text-[var(--muted-foreground)]">
                      Page {page} of {pagination.totalPages}
                    </span>
                    <button
                      disabled={page === pagination.totalPages}
                      onClick={() => setPage((p) => p + 1)}
                      className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium transition-colors hover:bg-[var(--muted)] disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
