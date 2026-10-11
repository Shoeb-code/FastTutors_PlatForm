import { useEffect, useState, useMemo, useRef, useCallback } from "react";
import { useParams, useNavigate, useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MapPin, ChevronRight, Sparkles, SlidersHorizontal, 
  Grid3X3, Layers, CheckCircle2, Search, ArrowRight 
} from "lucide-react";

import { getAllTutorsApi } from "../service/tuitionApi";
import SmallTutorCard from "../components/cityTutors/SmallTutorCard";
import CityFilterBar, { PRICE_RANGES } from "../components/cityTutors/CityFilterBar";
import CityPagination from "../components/cityTutors/CityPagination";
import CityEmptyState from "../components/cityTutors/CityEmptyState";
import SmallTutorCardSkeleton from "../components/cityTutors/SmallTutorCardSkeleton";

export default function CityTutorsPage() {
  const { cityParam } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const gridSectionRef = useRef(null);

  // Initialize City from Param or Search Query
  const initialCity = useMemo(() => {
    if (cityParam) {
      return decodeURIComponent(cityParam).replace(/-/g, " ");
    }
    return searchParams.get("city") || "";
  }, [cityParam, searchParams]);

  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");
  const [debouncedSearch, setDebouncedSearch] = useState(searchTerm);
  const [selectedSubject, setSelectedSubject] = useState(searchParams.get("subject") || "");
  const [selectedMode, setSelectedMode] = useState(searchParams.get("mode") || "");
  const [selectedPriceRange, setSelectedPriceRange] = useState(searchParams.get("priceRange") || "");
  const [sortBy, setSortBy] = useState(searchParams.get("sortBy") || "newest");
  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);
  const [limit, setLimit] = useState(Number(searchParams.get("limit")) || 12);

  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    totalTutors: 0,
    totalPages: 1,
  });

  // Debounce search term to avoid hitting backend on every keystroke
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPage(1);
    }, 350);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  // Keep state in sync if URL param changes
  useEffect(() => {
    if (cityParam) {
      const formatted = decodeURIComponent(cityParam).replace(/-/g, " ");
      setSelectedCity(formatted);
    }
  }, [cityParam]);

  // Fetch Tutors from API with active filters
  const fetchTutors = useCallback(async () => {
    try {
      setLoading(true);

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

      const response = await getAllTutorsApi(params);

      const tutorList =
        response?.tutors ||
        response?.data?.tutors ||
        (Array.isArray(response?.data) ? response.data : Array.isArray(response) ? response : []);

      setTutors(Array.isArray(tutorList) ? tutorList : []);

      if (response?.pagination) {
        setPagination({
          page: response.pagination.page || page,
          limit: response.pagination.limit || limit,
          totalTutors: response.pagination.totalTutors ?? (Array.isArray(tutorList) ? tutorList.length : 0),
          totalPages: response.pagination.totalPages || Math.ceil((response?.pagination?.totalTutors || tutorList.length) / limit) || 1,
        });
      } else {
        setPagination({
          page,
          limit,
          totalTutors: Array.isArray(tutorList) ? tutorList.length : 0,
          totalPages: 1,
        });
      }
    } catch (error) {
      console.error("Error fetching tutors by city:", error);
      setTutors([]);
    } finally {
      setLoading(false);
    }
  }, [page, limit, selectedCity, selectedSubject, selectedMode, selectedPriceRange, debouncedSearch, sortBy]);

  useEffect(() => {
    fetchTutors();
  }, [fetchTutors]);

  // Handle City Change
  const handleCitySelect = (newCity) => {
    setSelectedCity(newCity);
    setPage(1);
    if (newCity) {
      navigate(`/tutors/city/${encodeURIComponent(newCity.toLowerCase())}`, { replace: true });
    } else {
      navigate(`/tutors/city`, { replace: true });
    }
  };

  // Handle Page Change with smooth scroll
  const handlePageChange = (newPage) => {
    setPage(newPage);
    if (gridSectionRef.current) {
      gridSectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Handle Reset Filters
  const handleResetFilters = () => {
    setSelectedSubject("");
    setSelectedMode("");
    setSelectedPriceRange("");
    setSearchTerm("");
    setDebouncedSearch("");
    setSortBy("newest");
    setPage(1);
  };

  const hasActiveFilters = Boolean(
    selectedCity || selectedSubject || selectedMode || selectedPriceRange || debouncedSearch || (sortBy && sortBy !== "newest")
  );

  const displayCityName = selectedCity
    ? selectedCity.charAt(0).toUpperCase() + selectedCity.slice(1)
    : "";

  return (
    <div className="min-h-screen bg-slate-50/60 pb-24 text-slate-800">
      
      {/* Background Subtle Mesh Texture */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-50" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Clean Header Bar */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200/80 pb-6">
          <div>
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-2">
              <Link to="/" className="hover:text-indigo-600 transition-colors">
                Home
              </Link>
              <ChevronRight size={13} className="text-slate-400" />
              <Link to="/find-tutors" className="hover:text-indigo-600 transition-colors">
                Tutors
              </Link>
              <ChevronRight size={13} className="text-slate-400" />
              <span className="text-slate-900 font-semibold">
                {displayCityName ? displayCityName : "By City"}
              </span>
            </nav>

            {/* Main Title */}
            <h1 className="text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-[-0.025em] leading-[1.2] text-slate-900">
              {displayCityName ? `Verified Tutors in ${displayCityName}` : "Explore Tutors by City"}
            </h1>
            <p className="mt-1.5 text-sm font-normal text-slate-500">
              Browse verified educators with flexible home & online learning options.
            </p>
          </div>

          {/* Quick Stats Pill */}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-medium text-emerald-800 shadow-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{loading ? "Updating..." : `${pagination.totalTutors} Available Tutors`}</span>
            </span>
          </div>
        </div>

        {/* Premium SaaS Filter Control Center */}
        <div ref={gridSectionRef} className="scroll-mt-20 space-y-6">
          
          <CityFilterBar
            selectedCity={selectedCity}
            onSelectCity={handleCitySelect}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedSubject={selectedSubject}
            setSelectedSubject={(val) => {
              setSelectedSubject(val);
              setPage(1);
            }}
            selectedMode={selectedMode}
            setSelectedMode={(val) => {
              setSelectedMode(val);
              setPage(1);
            }}
            selectedPriceRange={selectedPriceRange}
            setSelectedPriceRange={(val) => {
              setSelectedPriceRange(val);
              setPage(1);
            }}
            sortBy={sortBy}
            setSortBy={(val) => {
              setSortBy(val);
              setPage(1);
            }}
            limit={limit}
            setLimit={(val) => {
              setLimit(val);
              setPage(1);
            }}
            totalResults={pagination.totalTutors}
            loading={loading}
            onResetFilters={handleResetFilters}
            hasActiveFilters={hasActiveFilters}
          />

          {/* Grid of Small Tutor Cards */}
          {loading ? (
            <SmallTutorCardSkeleton count={limit} />
          ) : tutors.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              <AnimatePresence mode="popLayout">
                {tutors.map((tutor) => (
                  <SmallTutorCard key={tutor._id || tutor.id} tutor={tutor} />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <CityEmptyState
              cityName={displayCityName}
              onResetFilters={hasActiveFilters ? handleResetFilters : null}
              onSelectAllCities={() => handleCitySelect("")}
            />
          )}

          {/* SaaS Pagination Bar */}
          {!loading && tutors.length > 0 && (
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

      </div>
    </div>
  );
}
