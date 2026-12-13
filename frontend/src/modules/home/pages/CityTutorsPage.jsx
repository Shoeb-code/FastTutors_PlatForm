import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { AlertCircle, MapPin, RotateCcw } from "lucide-react";
import { getAllTutorsApi } from "../service/tuitionApi";
import { usePageContent } from "../../../hooks/usePageContent";
import CityDiscoveryHero from "../components/cityTutors/CityDiscoveryHero";
import CityFilterBar from "../components/cityTutors/CityFilterBar";
import { PRICE_RANGES } from "../components/cityTutors/cityFilterConstants";
import SmallTutorCard from "../components/cityTutors/SmallTutorCard";
import SmallTutorCardSkeleton from "../components/cityTutors/SmallTutorCardSkeleton";
import CityPagination from "../components/cityTutors/CityPagination";
import CityEmptyState from "../components/cityTutors/CityEmptyState";
import CityProcessTimeline from "../components/cityTutors/CityProcessTimeline";

const SITE_URL = "https://fasttutors.in";

function upsertMetaTag(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function buildCityStats(allTutors = [], distinctCities = []) {
  const map = new Map();

  distinctCities.forEach((cityName) => {
    const clean = String(cityName || "").trim();
    if (!clean) return;
    map.set(clean.toLowerCase(), {
      city: clean,
      state: "",
      count: 0,
      subjects: [],
      modes: [],
      areas: [],
    });
  });

  allTutors.forEach((tutor) => {
    const rawCity = String(tutor?.location?.city || "").trim();
    if (!rawCity) return;
    const key = rawCity.toLowerCase();

    if (!map.has(key)) {
      map.set(key, {
        city: rawCity,
        state: "",
        count: 0,
        subjects: [],
        modes: [],
        areas: [],
      });
    }

    const entry = map.get(key);
    entry.count += 1;
    if (!entry.state && tutor?.location?.state) {
      entry.state = String(tutor.location.state).trim();
    }

    (Array.isArray(tutor?.subjects) ? tutor.subjects : []).forEach((s) => {
      const cleanSubj = String(s || "").trim();
      if (cleanSubj && !entry.subjects.includes(cleanSubj)) {
        entry.subjects.push(cleanSubj);
      }
    });

    (Array.isArray(tutor?.teachingModes) ? tutor.teachingModes : []).forEach(
      (m) => {
        const cleanMode = String(m || "").trim().toLowerCase();
        if (cleanMode && !entry.modes.includes(cleanMode)) {
          entry.modes.push(cleanMode);
        }
      }
    );

    (Array.isArray(tutor?.location?.areas) ? tutor.location.areas : []).forEach(
      (a) => {
        const cleanArea = String(a || "").trim();
        if (cleanArea && !entry.areas.includes(cleanArea)) {
          entry.areas.push(cleanArea);
        }
      }
    );
  });

  return Array.from(map.values()).sort(
    (a, b) => b.count - a.count || a.city.localeCompare(b.city)
  );
}

function CityTutorsContent({ initialCity }) {
  const { cityParam } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const gridSectionRef = useRef(null);
  const { content: cms } = usePageContent("tutors-by-city");

  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [searchTerm, setSearchTerm] = useState(
    searchParams.get("search") || ""
  );
  const [debouncedSearch, setDebouncedSearch] = useState(
    searchParams.get("search") || ""
  );
  const [selectedSubject, setSelectedSubject] = useState(
    searchParams.get("subject") || ""
  );
  const [selectedMode, setSelectedMode] = useState(
    searchParams.get("mode") || ""
  );
  const [selectedPriceRange, setSelectedPriceRange] = useState(
    searchParams.get("priceRange") || ""
  );
  const [sortBy, setSortBy] = useState(searchParams.get("sortBy") || "newest");
  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);
  const [limit, setLimit] = useState(Number(searchParams.get("limit")) || 12);
  const [reloadTick, setReloadTick] = useState(0);

  const [allCatalogTutors, setAllCatalogTutors] = useState([]);
  const [distinctCities, setDistinctCities] = useState([]);

  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    totalTutors: 0,
    totalPages: 1,
  });

  // Debounce keyword search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Fetch full city directory dataset once
  useEffect(() => {
    let active = true;
    getAllTutorsApi({ page: 1, limit: 100 })
      .then((res) => {
        if (!active) return;
        const list = res?.tutors || res?.data?.tutors || [];
        const cities = res?.distinctCities || [];
        setAllCatalogTutors(Array.isArray(list) ? list : []);
        setDistinctCities(Array.isArray(cities) ? cities : []);
      })
      .catch(() => {
        if (!active) return;
        setAllCatalogTutors([]);
        setDistinctCities([]);
      });
    return () => {
      active = false;
    };
  }, [reloadTick]);

  // Fetch filtered tutors for active filters / city
  useEffect(() => {
    let active = true;
    const priceConfig = PRICE_RANGES.find((p) => p.id === selectedPriceRange);

    const params = {
      page,
      limit,
      city: selectedCity,
      subject: selectedSubject,
      teachingMode: selectedMode,
      search: debouncedSearch,
      sortBy,
      minPrice: priceConfig?.min ?? undefined,
      maxPrice: priceConfig?.max ?? undefined,
    };

    getAllTutorsApi(params)
      .then((response) => {
        if (!active) return;
        const tutorList =
          response?.tutors ||
          response?.data?.tutors ||
          (Array.isArray(response?.data) ? response.data : []);
        const cleanList = Array.isArray(tutorList) ? tutorList : [];

        setTutors(cleanList);
        setApiError(null);

        if (response?.pagination) {
          setPagination({
            page: response.pagination.page || page,
            limit: response.pagination.limit || limit,
            totalTutors: response.pagination.totalTutors ?? cleanList.length,
            totalPages:
              response.pagination.totalPages ||
              Math.ceil(
                (response.pagination.totalTutors || cleanList.length) / limit
              ) ||
              1,
          });
        } else {
          setPagination({
            page,
            limit,
            totalTutors: cleanList.length,
            totalPages: 1,
          });
        }
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setTutors([]);
        setApiError(
          err?.response?.data?.message ||
            err?.message ||
            "Unable to load tutors for this location."
        );
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [
    page,
    limit,
    selectedCity,
    selectedSubject,
    selectedMode,
    selectedPriceRange,
    debouncedSearch,
    sortBy,
    reloadTick,
  ]);

  const cityStats = useMemo(
    () => buildCityStats(allCatalogTutors, distinctCities),
    [allCatalogTutors, distinctCities]
  );

  const previewTutors = useMemo(
    () =>
      allCatalogTutors
        .filter((t) => t?.location?.city && Array.isArray(t?.subjects) && t.subjects.length > 0)
        .slice(0, 2),
    [allCatalogTutors]
  );

  const displayCityName = selectedCity
    ? selectedCity.replace(/\b\w/g, (c) => c.toUpperCase())
    : "";

  // Prevent indexing thin/empty city pages
  useEffect(() => {
    if (!cityParam || loading) return;
    const robotsDirective = tutors.length > 0 ? "index, follow" : "noindex, follow";
    upsertMetaTag("name", "robots", robotsDirective);

    const canonicalUrl = `${SITE_URL}/tutors/city/${encodeURIComponent(
      cityParam
    )}`;
    if (displayCityName) {
      const title = `Find Tutors in ${displayCityName} | FastTutors`;
      const desc = `Explore ${pagination.totalTutors} tutor${
        pagination.totalTutors === 1 ? "" : "s"
      } in ${displayCityName} on FastTutors. Compare subjects, qualifications, and teaching modes.`;
      document.title = title;
      upsertMetaTag("name", "description", desc);
      upsertMetaTag("property", "og:title", title);
      upsertMetaTag("property", "og:description", desc);
      upsertMetaTag("property", "og:url", canonicalUrl);
      upsertMetaTag("name", "twitter:title", title);
      upsertMetaTag("name", "twitter:description", desc);
    }
  }, [cityParam, loading, tutors.length, displayCityName, pagination.totalTutors]);

  const handleCitySelect = (newCity) => {
    setLoading(true);
    setApiError(null);
    setSelectedCity(newCity);
    setPage(1);

    if (newCity) {
      navigate(`/tutors/city/${encodeURIComponent(newCity.toLowerCase())}`);
    } else {
      navigate("/tutors/city");
    }

    setTimeout(() => {
      if (gridSectionRef.current) {
        gridSectionRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 60);
  };

  const handleResetFilters = () => {
    setLoading(true);
    setApiError(null);
    setSelectedSubject("");
    setSelectedMode("");
    setSelectedPriceRange("");
    setSearchTerm("");
    setDebouncedSearch("");
    setSortBy("newest");
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    if (newPage === page) return;
    setLoading(true);
    setPage(newPage);
    if (gridSectionRef.current) {
      gridSectionRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleRetry = () => {
    setLoading(true);
    setApiError(null);
    setReloadTick((prev) => prev + 1);
  };

  const hasActiveFilters = Boolean(
    selectedCity ||
      selectedSubject ||
      selectedMode ||
      selectedPriceRange ||
      debouncedSearch ||
      (sortBy && sortBy !== "newest")
  );

  const sectionsOrder = cms?.sectionsOrder || [
    "hero",
    "tutorListings",
    "processTimeline",
  ];

  const renderSection = (key) => {
    switch (key) {
      case "hero":
        return (
          <CityDiscoveryHero
            key="hero"
            heroCopy={cms?.hero}
            cityStats={cityStats}
            previewTutors={previewTutors}
            selectedCity={selectedCity}
            onSelectCity={handleCitySelect}
          />
        );

      case "tutorListings":
        return (
          <section
            key="tutorListings"
            ref={gridSectionRef}
            aria-labelledby="city-results-heading"
            className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8"
          >
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="city-results-heading"
                  className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
                >
                  {displayCityName
                    ? `Tutors in ${displayCityName}`
                    : "Browse Tutors by Location"}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Filter educators by city, subject, teaching mode, or fee range.
                </p>
              </div>

              <span className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs">
                <MapPin className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                <span>
                  {loading
                    ? "Loading tutors..."
                    : `${pagination.totalTutors} ${
                        pagination.totalTutors === 1 ? "Tutor" : "Tutors"
                      }`}
                </span>
              </span>
            </div>

            <div className="space-y-6">
              <CityFilterBar
                availableCities={cityStats}
                selectedCity={selectedCity}
                onSelectCity={handleCitySelect}
                searchTerm={searchTerm}
                setSearchTerm={(val) => {
                  setSearchTerm(val);
                  setPage(1);
                }}
                selectedSubject={selectedSubject}
                setSelectedSubject={(val) => {
                  setLoading(true);
                  setSelectedSubject(val);
                  setPage(1);
                }}
                selectedMode={selectedMode}
                setSelectedMode={(val) => {
                  setLoading(true);
                  setSelectedMode(val);
                  setPage(1);
                }}
                selectedPriceRange={selectedPriceRange}
                setSelectedPriceRange={(val) => {
                  setLoading(true);
                  setSelectedPriceRange(val);
                  setPage(1);
                }}
                sortBy={sortBy}
                setSortBy={(val) => {
                  setLoading(true);
                  setSortBy(val);
                  setPage(1);
                }}
                limit={limit}
                setLimit={(val) => {
                  setLoading(true);
                  setLimit(val);
                  setPage(1);
                }}
                onResetFilters={handleResetFilters}
                hasActiveFilters={hasActiveFilters}
              />

              {loading ? (
                <SmallTutorCardSkeleton count={Math.min(limit, 8)} />
              ) : apiError ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
                  <AlertCircle
                    className="mx-auto h-10 w-10 text-rose-500"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 text-lg font-bold text-slate-900">
                    Unable to load tutors
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{apiError}</p>
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#1E1B4B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-900"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Retry</span>
                  </button>
                </div>
              ) : tutors.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {tutors.map((tutor) => (
                    <SmallTutorCard key={tutor._id || tutor.id} tutor={tutor} />
                  ))}
                </div>
              ) : (
                <CityEmptyState
                  cityName={displayCityName}
                  onResetFilters={hasActiveFilters ? handleResetFilters : null}
                  onSelectAllCities={() => handleCitySelect("")}
                />
              )}

              {!loading && !apiError && tutors.length > 0 && (
                <CityPagination
                  currentPage={page}
                  totalPages={pagination.totalPages}
                  totalItems={pagination.totalTutors}
                  limit={limit}
                  onPageChange={handlePageChange}
                  cityName={displayCityName}
                />
              )}
            </div>
          </section>
        );

      case "processTimeline":
        return (
          <CityProcessTimeline
            key="processTimeline"
            processCopy={cms?.process}
          />
        );

      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      {sectionsOrder.map(renderSection)}
    </main>
  );
}

export default function CityTutorsPage() {
  const { cityParam } = useParams();
  const [searchParams] = useSearchParams();
  const initialCity = cityParam
    ? decodeURIComponent(cityParam).replace(/-/g, " ")
    : searchParams.get("city") || "";

  return <CityTutorsContent key={initialCity || "all"} initialCity={initialCity} />;
}
