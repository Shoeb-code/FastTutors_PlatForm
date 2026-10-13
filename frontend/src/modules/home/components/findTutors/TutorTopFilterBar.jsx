// src/modules/home/components/findTutors/TutorTopFilterBar.jsx

import React from "react";
import { Search, MapPin, BookOpen, Video, Star, RotateCcw, ShieldCheck, X } from "lucide-react";

export default function TutorTopFilterBar({
  searchTerm,
  setSearchTerm,
  selectedCity,
  setSelectedCity,
  filters,
  setFilters,
  onResetFilters,
  totalResults,
}) {
  const cities = [
    "Delhi",
    "Mumbai",
    "Noida",
    "Gurgaon",
    "Bangalore",
    "Pune",
    "Hyderabad",
    "Lucknow",
    "Kolkata",
    "Chennai",
    "Jaipur",
    "Ahmedabad",
  ];

  const subjects = [
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "English",
    "Computer Science",
    "Accounts",
    "Economics",
    "Hindi",
    "Social Studies",
  ];

  const hasActiveFilters = Boolean(
    searchTerm ||
    selectedCity ||
    filters.subject ||
    filters.teachingMode ||
    filters.rating ||
    filters.premium ||
    filters.sortBy
  );

  return (
    <div className="w-full rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs">
      
      {/* MAIN FILTER ROW */}
      <div className="grid gap-3 sm:gap-3.5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 items-center">
        
        {/* 1. SEARCH INPUT (Spans 4 cols on lg) */}
        <div className="relative sm:col-span-2 lg:col-span-4">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search tutor, subject, or skill..."
            className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-9 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#0606cc] focus:bg-white focus:ring-2 focus:ring-blue-100"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* 2. SUBJECT DROPDOWN (Spans 2 cols on lg) */}
        <div className="relative lg:col-span-2">
          <select
            value={filters.subject || ""}
            onChange={(e) => setFilters((prev) => ({ ...prev, subject: e.target.value }))}
            className="h-11 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 pr-8 text-xs sm:text-sm font-medium text-slate-700 outline-none transition focus:border-[#0606cc] focus:bg-white"
          >
            <option value="">All Subjects</option>
            {subjects.map((sub) => (
              <option key={sub} value={sub}>{sub}</option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">▼</div>
        </div>

        {/* 3. CITY DROPDOWN (Spans 2 cols on lg) */}
        <div className="relative lg:col-span-2">
          <select
            value={selectedCity || ""}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="h-11 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 pr-8 text-xs sm:text-sm font-medium text-slate-700 outline-none transition focus:border-[#0606cc] focus:bg-white"
          >
            <option value="">All Locations</option>
            {cities.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">▼</div>
        </div>

        {/* 4. MODE DROPDOWN (Spans 2 cols on lg) */}
        <div className="relative lg:col-span-2">
          <select
            value={filters.teachingMode || ""}
            onChange={(e) => setFilters((prev) => ({ ...prev, teachingMode: e.target.value }))}
            className="h-11 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 pr-8 text-xs sm:text-sm font-medium text-slate-700 outline-none transition focus:border-[#0606cc] focus:bg-white"
          >
            <option value="">All Modes</option>
            <option value="online">Online Classes</option>
            <option value="offline">Home Tuition</option>
          </select>
          <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">▼</div>
        </div>

        {/* 5. SORT BY DROPDOWN (Spans 2 cols on lg) */}
        <div className="relative lg:col-span-2">
          <select
            value={filters.sortBy || ""}
            onChange={(e) => setFilters((prev) => ({ ...prev, sortBy: e.target.value }))}
            className="h-11 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 pr-8 text-xs sm:text-sm font-medium text-slate-700 outline-none transition focus:border-[#0606cc] focus:bg-white"
          >
            <option value="">Featured</option>
            <option value="rating_high">Top Rated (4.5+ ★)</option>
            <option value="price_low">Fee: Low to High</option>
            <option value="price_high">Fee: High to Low</option>
            <option value="exp_high">Most Experienced</option>
          </select>
          <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">▼</div>
        </div>

      </div>

      {/* QUICK CHIP TOGGLES & ACTIVE FILTERS STRIP */}
      <div className="mt-3.5 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
        
        {/* Left: Quick Filter Toggles */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Verified Only Toggle */}
          <button
            type="button"
            onClick={() => setFilters((prev) => ({ ...prev, premium: !prev.premium }))}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              filters.premium
                ? "bg-[#0606cc] text-white shadow-2xs"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            <ShieldCheck size={13} className={filters.premium ? "text-white" : "text-emerald-600"} />
            <span>Verified Tutors</span>
          </button>

          {/* Online Toggle */}
          <button
            type="button"
            onClick={() =>
              setFilters((prev) => ({
                ...prev,
                teachingMode: prev.teachingMode === "online" ? "" : "online",
              }))
            }
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              filters.teachingMode === "online"
                ? "bg-slate-900 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            <Video size={13} />
            <span>Online</span>
          </button>

          {/* Home Tuition Toggle */}
          <button
            type="button"
            onClick={() =>
              setFilters((prev) => ({
                ...prev,
                teachingMode: prev.teachingMode === "offline" ? "" : "offline",
              }))
            }
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              filters.teachingMode === "offline"
                ? "bg-slate-900 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            <span>Home Tuition</span>
          </button>

          {/* 4.5+ Rating Toggle */}
          <button
            type="button"
            onClick={() =>
              setFilters((prev) => ({
                ...prev,
                rating: prev.rating === "4.5" ? "" : "4.5",
              }))
            }
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              filters.rating === "4.5"
                ? "bg-amber-500 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            <Star size={12} className={filters.rating === "4.5" ? "fill-white" : "fill-amber-400 text-amber-400"} />
            <span>4.5+ Rating</span>
          </button>
        </div>

        {/* Right: Results Count & Reset Button */}
        <div className="flex items-center gap-3 ml-auto">
          <span className="text-xs text-slate-500 font-medium">
            <strong className="text-slate-900 font-bold">{totalResults}</strong> tutors found
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0606cc] hover:text-[#0505a8] hover:underline"
            >
              <RotateCcw size={12} />
              <span>Reset</span>
            </button>
          )}
        </div>

      </div>

    </div>
  );
}
