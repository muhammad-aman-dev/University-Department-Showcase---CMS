"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Award,
  Building2,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Search,
  UserRound,
  X,
} from "lucide-react";
import {
  EmptyState,
  ErrorState,
  ProjectSkeleton,
  readResponse,
} from "@/components/research/ResearchUI";

const PAGE_SIZE = 9;

const labelClass =
  "mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500";
const selectClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100";

const INITIAL = {
  achievements: [],
  total: 0,
  page: 1,
  limit: PAGE_SIZE,
  totalPages: 0,
  totalPublished: 0,
  categories: [],
  years: [],
};

function formatDate(value) {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleDateString("en", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function AchievementsDirectory({
  initialResult,
  initialError = false,
}) {
  const hasValidInitial = Array.isArray(initialResult?.achievements);

  const [data, setData] = useState({
    ...INITIAL,
    ...(initialResult || {}),
    achievements: hasValidInitial ? initialResult.achievements : [],
    categories: initialResult?.categories || [],
    years: initialResult?.years || [],
  });

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [year, setYear] = useState("all");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(initialError || !hasValidInitial);
  const [error, setError] = useState(
    initialError ? "Achievements could not be loaded from the server." : ""
  );
  const [refreshCount, setRefreshCount] = useState(0);

  const skipInitialFetch = useRef(true);

  useEffect(() => {
    // The first page is already rendered by the server.
    if (skipInitialFetch.current) {
      skipInitialFetch.current = false;
      if (!initialError && hasValidInitial) return;
    }

    let cancelled = false;

    async function load() {
      setLoading(true);
      setError("");

      const params = new URLSearchParams({
        page: String(page),
        limit: String(PAGE_SIZE),
        search,
        category,
        year,
        sort,
      });

      try {
        const response = await fetch(
          `/api/achievements?${params.toString()}`,
          { cache: "no-store", headers: { Accept: "application/json" } }
        );
        const result = await readResponse(response);

        if (cancelled) return;

        const next = result.data || {};

        setData({
          ...INITIAL,
          ...next,
          achievements: Array.isArray(next.achievements)
            ? next.achievements
            : [],
          categories: next.categories || [],
          years: next.years || [],
        });
      } catch (err) {
        if (cancelled) return;
        setError(err.message || "Unable to load achievements.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [
    page,
    search,
    category,
    year,
    sort,
    refreshCount,
    initialError,
    hasValidInitial,
  ]);

  const { achievements, categories, years, total, totalPages } = data;

  const hasActiveFilters =
    Boolean(search) ||
    category !== "all" ||
    year !== "all" ||
    sort !== "newest";

  const hasAnyPublished = Number(data.totalPublished) > 0;

  function applySearch() {
    const next = searchInput.trim();

    if (next === search && page === 1) {
      setRefreshCount((count) => count + 1);
      return;
    }

    setPage(1);
    setSearch(next);
  }

  function updateFilter(setter, value) {
    setter(value);
    setPage(1);
  }

  function clearFilters() {
    setSearchInput("");
    setSearch("");
    setCategory("all");
    setYear("all");
    setSort("newest");
    setPage(1);
    setRefreshCount((count) => count + 1);
  }

  const firstResult = achievements.length ? (page - 1) * PAGE_SIZE + 1 : 0;
  const lastResult = achievements.length
    ? Math.min((page - 1) * PAGE_SIZE + achievements.length, total)
    : 0;

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      {error ? (
        <ErrorState
          message={error}
          onRetry={() => setRefreshCount((count) => count + 1)}
        />
      ) : (
        <>
          {/* Filters */}
          <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[minmax(220px,1.5fr)_repeat(3,minmax(150px,1fr))]">
              <div>
                <label htmlFor="achievement-search" className={labelClass}>
                  Search achievements
                </label>

                <div className="flex gap-2">
                  <div className="relative min-w-0 flex-1">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                    <input
                      id="achievement-search"
                      type="search"
                      value={searchInput}
                      onChange={(event) => setSearchInput(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          applySearch();
                        }
                      }}
                      placeholder="Title, recipient, organization..."
                      className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={applySearch}
                    disabled={loading}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Search className="h-4 w-4" />
                    Search
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="achievement-category" className={labelClass}>
                  Category
                </label>
                <select
                  id="achievement-category"
                  value={category}
                  onChange={(event) =>
                    updateFilter(setCategory, event.target.value)
                  }
                  className={selectClass}
                >
                  <option value="all">All categories</option>
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="achievement-year" className={labelClass}>
                  Year
                </label>
                <select
                  id="achievement-year"
                  value={year}
                  onChange={(event) =>
                    updateFilter(setYear, event.target.value)
                  }
                  className={selectClass}
                >
                  <option value="all">All years</option>
                  {years.map((item) => (
                    <option key={item} value={String(item)}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="achievement-sort" className={labelClass}>
                  Sort by
                </label>
                <select
                  id="achievement-sort"
                  value={sort}
                  onChange={(event) =>
                    updateFilter(setSort, event.target.value)
                  }
                  className={selectClass}
                >
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                  <option value="title">Title A–Z</option>
                </select>
              </div>
            </div>

            {(hasActiveFilters || searchInput) && (
              <div className="mt-4 flex justify-end border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-800 hover:text-blue-950"
                >
                  <X className="h-4 w-4" />
                  Clear filters
                </button>
              </div>
            )}
          </div>

          {/* Summary */}
          <p className="mb-6 text-sm text-slate-600" aria-live="polite">
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-blue-800 border-t-transparent" />
                Loading achievements...
              </span>
            ) : hasAnyPublished ? (
              <>
                Showing{" "}
                <span className="font-bold text-blue-950">
                  {firstResult}
                  {achievements.length ? `–${lastResult}` : ""}
                </span>{" "}
                of <span className="font-bold text-blue-950">{total}</span>{" "}
                {total === 1 ? "achievement" : "achievements"}
              </>
            ) : null}
          </p>

          {/* Results */}
          {loading ? (
            <div
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              aria-busy="true"
              aria-label="Loading achievements"
            >
              {Array.from({ length: 6 }, (_, index) => (
                <ProjectSkeleton key={index} />
              ))}
            </div>
          ) : achievements.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {achievements.map((item) => {
                const date = formatDate(item.achievementDate);

                return (
                  <article
                    key={item._id || item.slug}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                  >
                    <Link
                      href={`/achievements/${item.slug}`}
                      aria-label={`View achievement: ${item.title}`}
                      className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-amber-400"
                    />

                    <div className="relative aspect-video overflow-hidden bg-linear-to-br from-blue-950 to-blue-800">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Award className="h-12 w-12 text-white/60" />
                        </div>
                      )}

                      {item.isFeatured && (
                        <span className="absolute left-4 top-4 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-blue-950">
                          Featured
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      {item.category && (
                        <p className="mb-2 text-xs font-bold text-blue-700">
                          {item.category}
                        </p>
                      )}

                      <h2 className="text-xl font-bold leading-snug text-blue-950 transition group-hover:text-blue-800">
                        {item.title}
                      </h2>

                      {item.shortDescription && (
                        <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-600">
                          {item.shortDescription}
                        </p>
                      )}

                      <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm text-slate-600">
                        {item.recipient && (
                          <p className="flex items-start gap-2.5">
                            <UserRound className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                            <span>{item.recipient}</span>
                          </p>
                        )}
                        {item.organization && (
                          <p className="flex items-start gap-2.5">
                            <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                            <span>{item.organization}</span>
                          </p>
                        )}
                        {date && (
                          <p className="flex items-start gap-2.5">
                            <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                            <span>{date}</span>
                          </p>
                        )}
                      </div>

                      <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-blue-800">
                        Read more
                        <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <EmptyState
              title={
                !hasAnyPublished
                  ? "No achievements yet"
                  : "No matching achievements"
              }
              description={
                !hasAnyPublished
                  ? "Achievements will appear here once the department publishes them."
                  : "No achievements match your search or filters. Try different terms or clear the filters."
              }
              onClear={
                hasActiveFilters || searchInput ? clearFilters : undefined
              }
            />
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row">
              <p className="text-sm text-slate-500">
                Page{" "}
                <span className="font-semibold text-slate-800">{page}</span> of{" "}
                <span className="font-semibold text-slate-800">
                  {totalPages}
                </span>
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={page <= 1 || loading}
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-900 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>

                <button
                  type="button"
                  disabled={page >= totalPages || loading}
                  onClick={() =>
                    setPage((current) => Math.min(totalPages, current + 1))
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}