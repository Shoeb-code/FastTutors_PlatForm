import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import api from "../../../services/api";
import { usePageContent } from "../../../hooks/usePageContent";
import RecentTuitionsHero from "../components/recentTuitions/RecentTuitionsHero";
import TuitionFilterBar from "../components/recentTuitions/TuitionFilterBar";
import TuitionGrid from "../components/recentTuitions/TuitionGrid";
import TuitionPagination from "../components/recentTuitions/TuitionPagination";

const PAGE_SIZE = 9;

export default function RecentTuitionsPage() {
  const { content: cms } = usePageContent("recent-tuitions");

  const [tuitions, setTuitions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryTick, setRetryTick] = useState(0);

  const [searchInput, setSearchInput] = useState("");
  const [filters, setFilters] = useState({
    search: "",
    subject: "",
    studentClass: "",
    city: "",
    teachingMode: "",
    budgetRange: "",
    sortBy: "newest",
  });
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    let active = true;

    api
      .get("/tuition/recent")
      .then((res) => {
        if (!active) return;
        const list = Array.isArray(res?.data?.data) ? res.data.data : [];
        setTuitions(list);
        setError(null);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err?.message || "Failed to load tuition opportunities");
        setTuitions([]);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [retryTick]);

  // Dynamic dropdown options derived from live backend records
  const subjectOptions = useMemo(() => {
    const all = new Set();
    tuitions.forEach((t) => {
      if (Array.isArray(t.subject)) {
        t.subject.forEach((s) => s && all.add(String(s).trim()));
      } else if (t.subject) {
        all.add(String(t.subject).trim());
      }
    });
    return [...all].sort();
  }, [tuitions]);

  const classOptions = useMemo(
    () => [...new Set(tuitions.map((t) => t.studentClass).filter(Boolean))],
    [tuitions]
  );

  const cityOptions = useMemo(
    () => [...new Set(tuitions.map((t) => t.address?.city).filter(Boolean))].sort(),
    [tuitions]
  );

  // Client-side filter + sort over fetched active tuitions
  const filteredTuitions = useMemo(() => {
    const q = filters.search.trim().toLowerCase();

    const filtered = tuitions.filter((t) => {
      const subjectsArr = Array.isArray(t.subject)
        ? t.subject.map((s) => String(s))
        : t.subject
        ? [String(t.subject)]
        : [];

      if (q) {
        const matchesQuery =
          subjectsArr.some((s) => s.toLowerCase().includes(q)) ||
          String(t.studentClass || "").toLowerCase().includes(q) ||
          String(t.board || "").toLowerCase().includes(q) ||
          String(t.address?.city || "").toLowerCase().includes(q) ||
          String(t.address?.area || "").toLowerCase().includes(q) ||
          String(t.description || "").toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }

      if (
        filters.subject &&
        !subjectsArr.some(
          (s) => s.toLowerCase() === filters.subject.toLowerCase()
        )
      ) {
        return false;
      }

      if (filters.studentClass && t.studentClass !== filters.studentClass) {
        return false;
      }

      if (
        filters.city &&
        String(t.address?.city || "").toLowerCase() !== filters.city.toLowerCase()
      ) {
        return false;
      }

      if (filters.teachingMode && t.teachingMode !== filters.teachingMode) {
        return false;
      }

      if (filters.budgetRange) {
        const fee = Number(t.fee || 0);
        if (filters.budgetRange === "0-3000" && !(fee > 0 && fee <= 3000)) {
          return false;
        }
        if (filters.budgetRange === "3000-6000" && !(fee >= 3000 && fee <= 6000)) {
          return false;
        }
        if (filters.budgetRange === "6000+" && !(fee > 6000)) {
          return false;
        }
      }

      return true;
    });

    if (filters.sortBy === "budget_high") {
      return [...filtered].sort((a, b) => Number(b.fee || 0) - Number(a.fee || 0));
    }
    if (filters.sortBy === "budget_low") {
      return [...filtered].sort((a, b) => Number(a.fee || 0) - Number(b.fee || 0));
    }

    return filtered;
  }, [tuitions, filters]);

  const totalItems = filteredTuitions.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const paginatedTuitions = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredTuitions.slice(start, start + PAGE_SIZE);
  }, [filteredTuitions, safePage]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const handleSubmitSearch = (e) => {
    e.preventDefault();
    setFilters((prev) => ({ ...prev, search: searchInput.trim() }));
    setPage(1);
  };

  const handleClearAll = () => {
    setSearchInput("");
    setFilters({
      search: "",
      subject: "",
      studentClass: "",
      city: "",
      teachingMode: "",
      budgetRange: "",
      sortBy: "newest",
    });
    setPage(1);
  };

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setRetryTick((prev) => prev + 1);
  };

  const activeChips = [
    filters.search && { key: "search", label: `Search: "${filters.search}"` },
    filters.subject && { key: "subject", label: `Subject: ${filters.subject}` },
    filters.studentClass && {
      key: "studentClass",
      label: `Class: ${filters.studentClass}`,
    },
    filters.city && { key: "city", label: `City: ${filters.city}` },
    filters.teachingMode && {
      key: "teachingMode",
      label: `Mode: ${filters.teachingMode}`,
    },
    filters.budgetRange && {
      key: "budgetRange",
      label: `Budget: ₹${filters.budgetRange}`,
    },
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-20">
      <RecentTuitionsHero
        content={cms?.hero}
        searchValue={searchInput}
        onSearchChange={(val) => {
          setSearchInput(val);
          setFilters((prev) => ({ ...prev, search: val }));
          setPage(1);
        }}
        onSubmitSearch={handleSubmitSearch}
      />

      <TuitionFilterBar
        config={cms?.filters || {}}
        subjects={subjectOptions}
        classes={classOptions}
        cities={cityOptions}
        filters={filters}
        onChangeFilter={handleFilterChange}
        onClearAll={handleClearAll}
        activeChips={activeChips}
        mobileOpen={mobileFiltersOpen}
        onOpenMobile={() => setMobileFiltersOpen(true)}
        onCloseMobile={() => setMobileFiltersOpen(false)}
      />

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 pt-8">
        {/* Active Filter Chips */}
        {activeChips.length > 0 && (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {activeChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={() => {
                  if (chip.key === "search") setSearchInput("");
                  handleFilterChange(chip.key, "");
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-slate-300 cursor-pointer"
              >
                <span>{chip.label}</span>
                <X size={12} className="text-slate-400" aria-hidden="true" />
              </button>
            ))}
          </div>
        )}

        {/* TUITION GRID */}
        <TuitionGrid
          tuitions={paginatedTuitions}
          loading={loading}
          error={error}
          statesConfig={cms?.states || {}}
          onResetFilters={handleClearAll}
          onRetry={handleRetry}
        />

        {/* PAGINATION & SUMMARY BAR */}
        {!loading && !error && (
          <TuitionPagination
            page={safePage}
            totalPages={totalPages}
            totalItems={totalItems}
            onPageChange={setPage}
          />
        )}
      </div>
    </div>
  );
}
