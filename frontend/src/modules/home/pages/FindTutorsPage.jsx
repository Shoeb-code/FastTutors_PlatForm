import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { X } from "lucide-react";
import { getAllTutorsApi } from "../service/tuitionApi";
import { usePageContent } from "../../../hooks/usePageContent";
import FindTutorsHeader from "../components/findTutors/FindTutorsHeader";
import HorizontalFilterBar from "../components/findTutors/HorizontalFilterBar";
import TutorGrid from "../components/findTutors/TutorGrid";
import Pagination from "../components/findTutors/Pagination";

const PAGE_LIMIT = 12;

export default function FindTutorsPage() {
  const { content: cms } = usePageContent("find-tutors");
  const [searchParams, setSearchParams] = useSearchParams();

  const activeQuery = useMemo(
    () => ({
      search: searchParams.get("search") || "",
      city: searchParams.get("city") || "",
      subject: searchParams.get("subject") || "",
      teachingMode: searchParams.get("teachingMode") || "",
      minPrice: searchParams.get("minPrice") || "",
      maxPrice: searchParams.get("maxPrice") || "",
      sortBy: searchParams.get("sortBy") || "newest",
      page: Math.max(1, Number(searchParams.get("page")) || 1),
    }),
    [searchParams]
  );

  const [searchInput, setSearchInput] = useState(activeQuery.search);
  const [cityInput, setCityInput] = useState(activeQuery.city);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [draftFilters, setDraftFilters] = useState({
    subject: activeQuery.subject,
    city: activeQuery.city,
    teachingMode: activeQuery.teachingMode,
    minPrice: activeQuery.minPrice,
    maxPrice: activeQuery.maxPrice,
    sortBy: activeQuery.sortBy,
  });

  const [tutors, setTutors] = useState([]);
  const [distinctCities, setDistinctCities] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: PAGE_LIMIT,
    totalTutors: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryTick, setRetryTick] = useState(0);

  useEffect(() => {
    document.body.style.overflow = mobileFiltersOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileFiltersOpen]);

  useEffect(() => {
    let active = true;

    getAllTutorsApi({
      page: activeQuery.page,
      limit: PAGE_LIMIT,
      search: activeQuery.search,
      city: activeQuery.city,
      subject: activeQuery.subject,
      teachingMode: activeQuery.teachingMode,
      minPrice: activeQuery.minPrice,
      maxPrice: activeQuery.maxPrice,
      sortBy: activeQuery.sortBy === "newest" ? "" : activeQuery.sortBy,
    })
      .then((res) => {
        if (!active) return;
        const list = Array.isArray(res?.tutors) ? res.tutors : [];
        setTutors(list);
        setError(null);
        if (Array.isArray(res?.distinctCities)) {
          setDistinctCities(res.distinctCities);
        }
        if (res?.pagination) {
          setPagination(res.pagination);
        } else {
          setPagination({
            page: activeQuery.page,
            limit: PAGE_LIMIT,
            totalTutors: list.length,
            totalPages: 1,
          });
        }
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err?.message || "Failed to load tutors");
        setTutors([]);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [activeQuery, retryTick]);

  // Public ItemList / Person JSON-LD (non-PII fields only)
  useEffect(() => {
    const existing = document.getElementById("find-tutors-itemlist-ld");
    if (existing) existing.remove();
    if (!tutors.length) return;

    const script = document.createElement("script");
    script.id = "find-tutors-itemlist-ld";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "FastTutors Educator Directory",
      numberOfItems: pagination.totalTutors || tutors.length,
      itemListElement: tutors.map((t, index) => {
        const name = t.userId?.name || t.name || "Educator";
        return {
          "@type": "ListItem",
          position: (activeQuery.page - 1) * PAGE_LIMIT + index + 1,
          item: {
            "@type": "Person",
            name,
            url: `https://fasttutors.in/tutors/${t._id || t.id}`,
            knowsAbout: Array.isArray(t.subjects) ? t.subjects : undefined,
          },
        };
      }),
    });
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById("find-tutors-itemlist-ld");
      if (el) el.remove();
    };
  }, [tutors, pagination.totalTutors, activeQuery.page]);

  const updateUrlParams = useCallback(
    (updates) => {
      setLoading(true);
      setError(null);
      const next = new URLSearchParams(searchParams);
      Object.entries(updates).forEach(([key, val]) => {
        if (
          val === undefined ||
          val === null ||
          val === "" ||
          (key === "page" && Number(val) <= 1) ||
          (key === "sortBy" && val === "newest")
        ) {
          next.delete(key);
        } else {
          next.set(key, String(val));
        }
      });
      setSearchParams(next);
    },
    [searchParams, setSearchParams]
  );

  const handleSubmitSearch = (e) => {
    e.preventDefault();
    updateUrlParams({
      search: searchInput.trim(),
      city: cityInput,
      page: 1,
    });
  };

  const handleClearAll = () => {
    setLoading(true);
    setError(null);
    setSearchInput("");
    setCityInput("");
    setDraftFilters({
      subject: "",
      city: "",
      teachingMode: "",
      minPrice: "",
      maxPrice: "",
      sortBy: "newest",
    });
    setSearchParams(new URLSearchParams());
  };

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setRetryTick((prev) => prev + 1);
  };

  const handleOpenMobileFilters = () => {
    setDraftFilters({
      subject: activeQuery.subject,
      city: activeQuery.city,
      teachingMode: activeQuery.teachingMode,
      minPrice: activeQuery.minPrice,
      maxPrice: activeQuery.maxPrice,
      sortBy: activeQuery.sortBy,
    });
    setMobileFiltersOpen(true);
  };

  const activeFilterChips = [
    activeQuery.search && { key: "search", label: `Search: "${activeQuery.search}"` },
    activeQuery.subject && { key: "subject", label: `Subject: ${activeQuery.subject}` },
    activeQuery.city && { key: "city", label: `Location: ${activeQuery.city}` },
    activeQuery.teachingMode && {
      key: "teachingMode",
      label: `Mode: ${activeQuery.teachingMode}`,
    },
    (activeQuery.minPrice || activeQuery.maxPrice) && {
      key: "price",
      label: `Rate: ${activeQuery.minPrice ? `₹${activeQuery.minPrice}` : "₹0"}–${
        activeQuery.maxPrice ? `₹${activeQuery.maxPrice}` : "Any"
      }`,
    },
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-20">
      <FindTutorsHeader
        content={cms?.header || {}}
        searchInput={searchInput}
        onSearchInputChange={setSearchInput}
        cityInput={cityInput}
        onCityInputChange={(val) => {
          setCityInput(val);
          updateUrlParams({ city: val, page: 1 });
        }}
        cities={distinctCities}
        onSubmitSearch={handleSubmitSearch}
      />

      <HorizontalFilterBar
        config={cms?.filters || {}}
        activeQuery={activeQuery}
        cities={distinctCities}
        activeChips={activeFilterChips}
        onUpdateParams={updateUrlParams}
        onClearAll={handleClearAll}
        mobileOpen={mobileFiltersOpen}
        onOpenMobile={handleOpenMobileFilters}
        onCloseMobile={() => setMobileFiltersOpen(false)}
        draftFilters={draftFilters}
        onDraftChange={setDraftFilters}
      />

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 pt-7 sm:pt-9">
        {/* MINIMAL RESULTS BAR */}
        <div className="flex items-baseline justify-between gap-4 pb-4">
          <h2 className="text-sm font-semibold text-slate-950">
            {cms?.results?.heading || "Available educators"}
          </h2>
          <p className="text-xs font-medium text-slate-500 tabular-nums">
            {loading
              ? "Loading..."
              : `${pagination.totalTutors ?? tutors.length} result${
                  (pagination.totalTutors ?? tutors.length) === 1 ? "" : "s"
                }`}
          </p>
        </div>

        {/* ACTIVE FILTER CHIPS */}
        {activeFilterChips.length > 0 && (
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {activeFilterChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={() => {
                  if (chip.key === "price") {
                    setDraftFilters((d) => ({ ...d, minPrice: "", maxPrice: "" }));
                    updateUrlParams({ minPrice: "", maxPrice: "", page: 1 });
                  } else if (chip.key === "search") {
                    setSearchInput("");
                    updateUrlParams({ search: "", page: 1 });
                  } else if (chip.key === "city") {
                    setCityInput("");
                    updateUrlParams({ city: "", page: 1 });
                  } else {
                    updateUrlParams({ [chip.key]: "", page: 1 });
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-slate-300 cursor-pointer"
              >
                <span>{chip.label}</span>
                <X size={12} className="text-slate-400" aria-hidden="true" />
              </button>
            ))}
          </div>
        )}

        {/* COMPACT TUTOR LISTING ROWS */}
        <TutorGrid
          tutors={tutors}
          loading={loading}
          error={error}
          statesConfig={cms?.states || {}}
          returnSearch={searchParams.toString()}
          onResetFilters={handleClearAll}
          onRetry={handleRetry}
        />

        {/* PAGINATION & LISTING SUMMARY BAR */}
        {!loading && !error && (
          <Pagination
            pagination={pagination}
            visibleCount={tutors.length}
            onPageChange={(newPage) => updateUrlParams({ page: newPage })}
          />
        )}
      </div>
    </div>
  );
}
