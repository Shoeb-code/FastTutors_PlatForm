// src/modules/home/pages/RecentTuitionsPage.jsx

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  MapPin,
  Clock3,
  GraduationCap,
  Filter,
  X,
  SlidersHorizontal,
  BookOpen,
  CalendarDays,
  Building2
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../../services/api";
import { Skeleton, TuitionGridSkeleton } from "../../../shared/ui/Skeleton";

export default function RecentTuitionsPage() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedArea, setSelectedArea] = useState("");
  const [tuitions, setTuitions] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const fetchTuitions = async () => {
      try {
        const response = await api.get("/tuition/recent");
        setTuitions(response.data.data || []);
      } catch (error) {
        console.log(error)
        toast.error("Failed to load tuition opportunities");
      } finally {
        setLoading(false);
      }
    };
    fetchTuitions();
  }, []);

  const classes = useMemo(
    () => [...new Set(tuitions.map((item) => item.studentClass).filter(Boolean))],
    [tuitions]
  );
  const cities = useMemo(
    () => [...new Set(tuitions.map((item) => item?.address?.city).filter(Boolean))],
    [tuitions]
  );
  const areas = useMemo(
    () => [...new Set(tuitions.map((item) => item?.address?.area).filter(Boolean))],
    [tuitions]
  );

  const filteredTuitions = useMemo(() => {
    return tuitions.filter((tuition) => {
      const searchMatch = !search || (Array.isArray(tuition.subject) ? tuition.subject.some((subject) =>
        String(subject).toLowerCase().includes(search.toLowerCase())): String(tuition.subject || "")
        .toLowerCase().includes(search.toLowerCase()));
      const classMatch = !selectedClass || tuition.studentClass === selectedClass;
      const cityMatch = !selectedCity || tuition?.address?.city === selectedCity;
      const areaMatch = !selectedArea || tuition?.address?.area === selectedArea;
      return searchMatch && classMatch && cityMatch && areaMatch;
    });
  }, [tuitions, search, selectedClass, selectedCity, selectedArea]);

  const groupedTuitions = useMemo(() => {
    return filteredTuitions.reduce((groups, tuition) => {
      const date = new Date(tuition.createdAt);
      const today = new Date();
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      let key = "";

      if (date.toDateString() === today.toDateString()) {
        key = "Today's Opportunities";
      } else if (date.toDateString() === yesterday.toDateString()) {
        key = "Yesterday";
      } else {
        key = date.toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        });
      }

      if (!groups[key]) groups[key] = [];
      groups[key].push(tuition);
      return groups;
    }, {});
  }, [filteredTuitions]);

  const activeFiltersCount = [selectedClass, selectedCity, selectedArea].filter(Boolean).length;

  const clearFilters = () => {
    setSearch("");
    setSelectedClass("");
    setSelectedCity("");
    setSelectedArea("");
  };

  if (loading) {
    return <LoadingState />;
  }

  return (
    <div className="min-h-screen bg-slate-50/60 pb-16">
      {/* STICKY CONTROL & SEARCH HEADER */}
      <section className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900 tracking-tight sm:text-3xl">
                Recent Tuitions
              </h1>
              <p className="mt-1 text-base font-normal text-slate-500">
                Explore home and online tutoring opportunities posted near you
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowFilters(true)}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-2xs transition hover:bg-slate-50 active:scale-98 md:hidden"
            >
              <Filter size={18} className="text-indigo-600" />
              <span>Filters</span>
              {activeFiltersCount > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white">
                  {activeFiltersCount}
                </span>
              )}
            </button>
          </div>

          {/* DESKTOP SEARCH AND FILTER BAR */}
          <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search by subject (e.g., Mathematics, Physics)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-11 pr-4 text-base font-normal text-slate-900 outline-none transition focus:border-indigo-600 focus:bg-white"
              />
            </div>

            {/* DESKTOP FILTERS */}
            <div className="hidden items-center gap-2.5 md:flex">
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 outline-none transition focus:border-indigo-600"
              >
                <option value="">All Classes</option>
                {classes.map((item) => (
                  <option key={item} value={item}>
                    Class {item}
                  </option>
                ))}
              </select>

              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 outline-none transition focus:border-indigo-600"
              >
                <option value="">All Cities</option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>

              <select
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 outline-none transition focus:border-indigo-600"
              >
                <option value="">All Areas</option>
                {areas.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>

              {(activeFiltersCount > 0 || search) && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100 px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-200"
                >
                  <X size={16} />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* MAIN TUITION GRID CONTENT */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {filteredTuitions.length === 0 ? (
          <div className="flex min-h-[40vh] flex-col items-center justify-center rounded-2xl border border-slate-100 bg-white p-8 text-center shadow-xs sm:p-12">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <BookOpen size={24} />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900">No Tuitions Match Your Criteria</h3>
            <p className="mt-1 text-base font-normal text-slate-500 max-w-md">
              We couldn't find any tuition postings matching your current search filters. Try adjusting your filters or search terms.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              <X size={16} />
              <span>Clear All Filters</span>
            </button>
          </div>
        ) : (
          Object.entries(groupedTuitions).map(([section, items]) => (
            <section key={section} className="mb-10 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200/60 pb-3">
                <h2 className="text-lg font-semibold text-slate-900 tracking-tight sm:text-xl">
                  {section}
                </h2>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  {items.length} {items.length === 1 ? "posting" : "postings"}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {items.map((tuition, index) => (
                  <TuitionCard
                    key={tuition._id}
                    tuition={tuition}
                    index={index}
                    onViewDetails={() => navigate(`/tuition/${tuition._id}`)}
                  />
                ))}
              </div>
            </section>
          ))
        )}
      </main>

      {/* MOBILE FILTERS BOTTOM SHEET */}
      <AnimatePresence>
        {showFilters && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFilters(false)}
              className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs md:hidden"
            />

            <motion.div
              initial={{ opacity: 0, y: "100%" }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 240 }}
              className="fixed bottom-0 left-0 right-0 z-50 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl md:hidden space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal size={18} className="text-indigo-600" />
                  <h3 className="text-base font-semibold text-slate-900">Filter Tuitions</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowFilters(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Target Class</label>
                  <select
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-base font-normal text-slate-900 outline-none focus:border-indigo-600"
                  >
                    <option value="">All Classes</option>
                    {classes.map((item) => (
                      <option key={item} value={item}>
                        Class {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">City</label>
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-base font-normal text-slate-900 outline-none focus:border-indigo-600"
                  >
                    <option value="">All Cities</option>
                    {cities.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Sub-Area</label>
                  <select
                    value={selectedArea}
                    onChange={(e) => setSelectedArea(e.target.value)}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-base font-normal text-slate-900 outline-none focus:border-indigo-600"
                  >
                    <option value="">All Areas</option>
                    {areas.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    clearFilters();
                    setShowFilters(false);
                  }}
                  className="flex-1 rounded-xl border border-slate-200 py-3 text-center text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setShowFilters(false)}
                  className="flex-1 rounded-xl bg-slate-900 py-3 text-center text-sm font-medium text-white shadow-xs transition hover:bg-slate-800"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------- TUITION CARD COMPONENT ---------------- */

function TuitionCard({ tuition, index, onViewDetails }) {
  const isNew = useMemo(() => {
    if (!tuition.createdAt) return false;
    const diffHours = (new Date() - new Date(tuition.createdAt)) / (1000 * 60 * 60);
    return diffHours <= 48;
  }, [tuition.createdAt]);

  const locationText = useMemo(() => {
    const parts = [tuition?.address?.area, tuition?.address?.city].filter(Boolean);
    return parts.length > 0 ? parts.join(", ") : "Location Not Specified";
  }, [tuition.address]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.03, 0.2) }}
      className="group relative flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-xs transition-all duration-200 hover:border-slate-200 hover:shadow-md"
    >
      <div className="space-y-4">
        {/* CARD TOP HEADER: BADGES & BUDGET */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-lg bg-indigo-50 border border-indigo-100/60 px-3 py-1 text-xs font-semibold text-indigo-700">
              {tuition.subject}
            </span>
            {isNew && (
              <span className="rounded-lg bg-emerald-50 border border-emerald-100/60 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                New
              </span>
            )}
          </div>

          <div className="rounded-xl bg-slate-900 px-3.5 py-1.5 text-right shrink-0">
            <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">Monthly Budget</p>
            <p className="text-lg font-bold text-white">₹{tuition.fee?.toLocaleString() || 0}</p>
          </div>
        </div>

        {/* CLASS & LOCATION */}
        <div>
          <h3 className="text-lg font-semibold text-slate-900 tracking-tight">
            Class {tuition.studentClass} <span className="text-slate-300 font-normal">•</span> {tuition.board} Board
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm font-normal text-slate-500">
            <MapPin size={15} className="text-indigo-600 shrink-0" />
            <span className="truncate">{locationText}</span>
          </p>
        </div>

        {/* DESCRIPTION BRIEF */}
        {tuition.description && (
          <p className="text-base font-normal text-slate-500 line-clamp-2 leading-relaxed bg-slate-50/60 p-3 rounded-xl border border-slate-100">
            {tuition.description}
          </p>
        )}

        {/* METRIC BADGES */}
        <div className="flex flex-wrap gap-2 pt-1">
          <Pill icon={Building2} text={tuition.teachingMode} />
          <Pill icon={Clock3} text={`${tuition.classesPerWeek || "N/A"} classes/wk`} />
          <Pill icon={GraduationCap} text={tuition.preferredTutorGender ? `${tuition.preferredTutorGender} Tutor` : "Any Tutor"} capitalize />
        </div>
      </div>

      {/* CARD FOOTER ACTIONS */}
      <div className="mt-6 border-t border-slate-100 pt-4 space-y-4">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <CalendarDays size={14} className="text-slate-400" />
            <span>Posted {new Date(tuition.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onViewDetails}
          className="w-full rounded-xl bg-slate-900 py-2.5 text-sm font-medium text-white shadow-xs transition hover:bg-slate-800 active:scale-98"
        >
          View Details
        </button>
      </div>
    </motion.div>
  );
}

function Pill({ icon: Icon, text, capitalize = false }) {
  if (!text) return null;
  return (
    <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-100 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
      <Icon size={14} className="text-indigo-600 shrink-0" />
      <span className={`truncate ${capitalize ? "capitalize" : ""}`}>{text}</span>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="min-h-screen bg-slate-50/60 pb-16">
      <section className="border-b border-slate-200/80 bg-white/95">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <Skeleton className="h-8 w-56 rounded-xl" />
              <Skeleton className="h-4 w-96 max-w-full rounded-md" />
            </div>
          </div>
          <div className="pt-2">
            <Skeleton className="h-12 w-full rounded-2xl" />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <TuitionGridSkeleton count={6} />
      </div>
    </div>
  );
}