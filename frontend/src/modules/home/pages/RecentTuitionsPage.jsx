// src/modules/home/pages/RecentTuitionsPage.jsx

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {Search,MapPin,Clock3,GraduationCap,Filter,X, SlidersHorizontal,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../../services/api";
import { useAuth } from "../../../context/AuthContext";

export default function RecentTuitionsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();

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
        toast.error("Failed to load tuitions");
      } finally {
        setLoading(false);
      }
    };
    fetchTuitions();
  }, []);

  const classes = useMemo(() => [...new Set(tuitions.map((item) => item.studentClass).filter(Boolean))], [tuitions]);
  const cities = useMemo(() => [...new Set(tuitions.map((item) => item?.address?.city).filter(Boolean))], [tuitions]);
  const areas = useMemo(() => [...new Set(tuitions.map((item) => item?.address?.area).filter(Boolean))], [tuitions]);

  const filteredTuitions = useMemo(() => {
    return tuitions.filter((tuition) => {
      const searchMatch = tuition.subject?.toLowerCase().includes(search.toLowerCase());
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
        key = "Today's Tuitions";
      } else if (date.toDateString() === yesterday.toDateString()) {
        key = "Yesterday";
      } else {
        key = date.toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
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
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="space-y-3 text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
          <p className="text-sm font-medium text-slate-500">Loading tuition opportunities...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Sticky Header Stage Wrapper */}
      <section className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:py-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-black text-slate-900 sm:text-2xl md:text-4xl">
                Recent Tuitions
              </h1>
              <p className="mt-0.5  text-slate-600 sm:text-xl">
                Find tuition opportunities near you
              </p>
            </div>

            <button
              onClick={() => setShowFilters(true)}
              className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-bold text-slate-700 shadow-sm transition active:scale-95 md:hidden"
            >
              <Filter size={20} className="text-blue-700" />
              Filters
              {activeFiltersCount > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                  {activeFiltersCount}
                </span>
              )}
            </button>
          </div>

          {/* Desktop Search and Filter Array Control Panel */}
          <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search subject (e.g., Mathematics)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white"
              />
            </div>

            {/* Desktop-Only Filters Row */}
            <div className="hidden items-center gap-2 md:flex">
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 outline-none focus:border-blue-600"
              >
                <option value="">All Classes</option>
                {classes.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>

              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 outline-none focus:border-blue-600"
              >
                <option value="">City</option>
                {cities.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>

              <select
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 outline-none focus:border-blue-600"
              >
                <option value="">Area</option>
                {areas.map((area) => (
                  <option key={area} value={area}>{area}</option>
                ))}
              </select>

              {(activeFiltersCount > 0 || search) && (
                <button
                  onClick={clearFilters}
                  className="flex h-11 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-600 transition hover:bg-slate-100"
                >
                  <X size={14} />
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid Content Block */}
      <div className="mx-auto max-w-7xl px-4 py-6">
        {!filteredTuitions.length ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
            <h3 className="text-lg font-bold text-slate-900 sm:text-xl">No tuitions found</h3>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">Try changing filters or your search query</p>
          </div>
        ) : (
          Object.entries(groupedTuitions).map(([section, items]) => (
            <div key={section} className="mb-8 sm:mb-10">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-black text-slate-900 sm:text-xl">{section}</h2>
                <span className="rounded-full bg-slate-200/60 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
                  {items.length} {items.length === 1 ? "post" : "posts"}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {items.map((tuition, index) => (
                  <motion.div
                    key={tuition._id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(index * 0.02, 0.2) }}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 md:hover:border-slate-300 md:hover:shadow-md"
                  >
                    <div>
                      {/* Top Header Card Info Section */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-[15px] font-bold text-blue-700">
                            {tuition.subject}
                          </span>
                          <span className="rounded-lg bg-emerald-50 px-2 py-0.5 text-[12px] font-bold text-emerald-700">
                            New
                          </span>
                        </div>

                        {/* Price Tag Element */}
                        <div className="rounded-lg bg-gray-900 border border-slate-100 px-2.5 py-1 text-right">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">Monthly Budget</p>
                          <h4 className="text-[20px] font-black text-slate-100">₹{tuition.fee}</h4>
                        </div>
                      </div>

                      <h3 className="mt-3 text-base font-bold text-slate-900 sm:text-lg">
                        {tuition.studentClass} class <span className="text-slate-300 font-normal">•</span> {tuition.board}
                      </h3>

                      <p className="mt-0.5 text-xs text-slate-500 flex items-center gap-1">
                        <MapPin size={18} className="text-blue-600" />
                        {tuition?.address?.state}, {tuition?.address?.city}
                      </p>
                    
                      {/* Description Context Block */}
                      {tuition.description && (
                         
                        <p className="mt-3 border border-gray-200 rounded-2xl p-2 line-clamp-2 text-[16px] leading-relaxed text-slate-600">
                          {tuition.description}
                        </p>
                      )}

                      {/* Dynamic Info Pill Badges Matrix Layout */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        <Pill icon={GraduationCap} text={tuition.teachingMode} />
                        <Pill icon={Clock3} text={`${tuition.classesPerWeek || "N/A"}/wk`} />
                      </div>
                    </div>

                    {/* Footer Container Segment */}
                    <div className="mt-5 border-t border-slate-100 pt-3">
                      <div className="mb-3.5 flex items-center justify-between text-xs">
                        <div>
                          <p className="text-[13px] uppercase tracking-wide text-slate-600 font-medium">Preferred Tutor</p>
                          <h4 className="font-semibold text-[14px] capitalize text-slate-700">{tuition.preferredTutorGender}</h4>
                        </div>
                        <div className="text-right">
                          <p className="text-[13px] uppercase tracking-wide text-slate-600 font-medium">Posted</p>
                          <h4 className="font-semibold text-slate-700">
                            {new Date(tuition.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long",year:"numeric" })}
                          </h4>
                        </div>
                      </div>

                      <button
                        onClick={() => navigate(`/tuition/${tuition._id}`)}
                        className="w-full rounded-xl bg-blue-600 py-2.5 text-center text-xs font-bold text-white shadow-sm transition hover:bg-blue-700 active:scale-[0.98]"
                      >
                        View Details
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modern Bottom Sheet Mobile Drawer System for Responsive Filters Control */}
      <AnimatePresence>
        {showFilters && (
          <>
            {/* Backdrop Dark Mask Screen Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFilters(false)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm md:hidden"
            />

            {/* Floating Layout Sheet Card Panel */}
            <motion.div
              initial={{ opacity: 0, y: "100%" }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed bottom-0 left-0 right-0 z-50 max-h-[85vh] overflow-y-auto rounded-t-[2rem] bg-white p-6 shadow-2xl md:hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal size={16} className="text-slate-900" />
                  <h3 className="text-base font-black text-slate-900">Filter Opportunities</h3>
                </div>
                <button
                  onClick={() => setShowFilters(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition active:scale-90"
                >
                  <X size={20} className="text-red-600 " />
                </button>
              </div>

              {/* Form Input Stack Arrays */}
              <div className="mt-5 space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Target Class</label>
                  <select
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 outline-none"
                  >
                    <option value="">All Classes</option>
                    {classes.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">City Location</label>
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 outline-none"
                  >
                    <option value="">Select City</option>
                    {cities.map((city) => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Sub-Area Neighborhood</label>
                  <select
                    value={selectedArea}
                    onChange={(e) => setSelectedArea(e.target.value)}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 outline-none"
                  >
                    <option value="">Select Area</option>
                    {areas.map((area) => (
                      <option key={area} value={area}>{area}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Action Operations Control Buttons Deck footer panel */}
              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                <button
                  onClick={() => {
                    clearFilters();
                    setShowFilters(false);
                  }}
                  className="flex-1 rounded-xl border border-slate-200 py-3 text-center text-sm font-bold text-slate-600 transition active:bg-slate-50"
                >
                  Reset All
                </button>
                <button
                  onClick={() => setShowFilters(false)}
                  className="flex-1 rounded-xl bg-blue-600 py-3 text-center text-sm font-bold text-white shadow-md transition active:bg-blue-700"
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

function Pill({ icon: Icon, text }) {
  if (!text) return null;
  return (
    <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-600">
      <Icon size={15} className="text-slate-500 flex-shrink-0" />
      <span className="truncate max-w-[120px]">{text}</span>
    </div>
  );
}