import { useState } from "react";
import { 
  Search, MapPin, BookOpen, Layers, 
  ArrowUpDown, IndianRupee, RotateCcw, X, 
  Sparkles, SlidersHorizontal, Check, Globe 
} from "lucide-react";

export const POPULAR_CITIES = [
  { name: "", label: "All Cities", icon: "🌐" },
  { name: "Delhi", label: "Delhi NCR", icon: "🏛️" },
  { name: "Mumbai", label: "Mumbai", icon: "🌊" },
  { name: "Bengaluru", label: "Bengaluru", icon: "💻" },
  { name: "Hyderabad", label: "Hyderabad", icon: "💎" },
  { name: "Pune", label: "Pune", icon: "🎓" },
  { name: "Kolkata", label: "Kolkata", icon: "🚖" },
  { name: "Chennai", label: "Chennai", icon: "🏖️" },
  { name: "Ahmedabad", label: "Ahmedabad", icon: "🪁" },
  { name: "Jaipur", label: "Jaipur", icon: "🏰" },
  { name: "Lucknow", label: "Lucknow", icon: "🕌" },
  { name: "Chandigarh", label: "Chandigarh", icon: "🌳" },
];

export const SUBJECT_OPTIONS = [
  { id: "", label: "All Subjects" },
  { id: "Mathematics", label: "Mathematics" },
  { id: "Physics", label: "Physics" },
  { id: "Chemistry", label: "Chemistry" },
  { id: "Biology", label: "Biology" },
  { id: "English", label: "English" },
  { id: "Computer Science", label: "Computer Science" },
  { id: "Accountancy", label: "Accountancy" },
  { id: "Economics", label: "Economics" },
  { id: "Coding & AI", label: "Coding & AI" },
  { id: "NEET Prep", label: "NEET Prep" },
  { id: "JEE Prep", label: "JEE Prep" },
  { id: "Hindi", label: "Hindi" },
  { id: "French", label: "French" },
];

export const TEACHING_MODES = [
  { id: "", label: "All Modes" },
  { id: "online", label: "Online" },
  { id: "offline", label: "Offline / Home" },
  { id: "hybrid", label: "Hybrid" },
];

export const PRICE_RANGES = [
  { id: "", label: "All Fees", min: null, max: null },
  { id: "under-500", label: "Under ₹500/hr", min: 0, max: 500 },
  { id: "500-1000", label: "₹500 – ₹1,000/hr", min: 500, max: 1000 },
  { id: "1000-2000", label: "₹1,000 – ₹2,000/hr", min: 1000, max: 2000 },
  { id: "above-2000", label: "₹2,000+/hr", min: 2000, max: null },
];

export const SORT_OPTIONS = [
  { id: "newest", label: "Featured & Newest" },
  { id: "rating", label: "Highest Rated ★" },
  { id: "experience", label: "Most Experienced" },
  { id: "price_asc", label: "Fee: Low to High" },
  { id: "price_desc", label: "Fee: High to Low" },
];

export const LIMIT_OPTIONS = [8, 12, 24, 48];

export default function CityFilterBar({
  selectedCity,
  onSelectCity,
  searchTerm,
  setSearchTerm,
  selectedSubject,
  setSelectedSubject,
  selectedMode,
  setSelectedMode,
  selectedPriceRange,
  setSelectedPriceRange,
  sortBy,
  setSortBy,
  limit,
  setLimit,
  totalResults = 0,
  loading = false,
  onResetFilters,
  hasActiveFilters,
}) {
  return (
    <div className="space-y-4">
      
      {/* 1. Quick City Pills Carousel Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {POPULAR_CITIES.map((city) => {
          const isSelected =
            (!selectedCity && city.name === "") ||
            selectedCity?.toLowerCase() === city.name.toLowerCase();

          return (
            <button
              key={city.label}
              type="button"
              onClick={() => onSelectCity(city.name)}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold transition-all duration-200 ${
                isSelected
                  ? "bg-indigo-600 text-white shadow-sm shadow-indigo-600/30 ring-2 ring-indigo-600/30"
                  : "bg-white text-slate-700 border border-slate-200/80 hover:bg-slate-50 hover:border-slate-300"
              }`}
            >
              <span>{city.icon}</span>
              <span>{city.label}</span>
            </button>
          );
        })}
      </div>

      {/* 2. Main SaaS Control Hub / Filter Card */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs transition-all">
        
        {/* Top Control Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          
          {/* Unified Search Input (Span 4 cols) */}
          <div className="lg:col-span-4">
            <div className="relative flex items-center">
              <Search size={16} className="pointer-events-none absolute left-3.5 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search tutor name, subject, or keywords..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/60 pl-10 pr-9 text-xs sm:text-sm font-medium text-slate-900 placeholder-slate-400 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/10"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="absolute right-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-slate-200 text-slate-600 hover:bg-slate-300"
                >
                  <X size={11} />
                </button>
              )}
            </div>
          </div>

          {/* City Selector (Span 2 cols) */}
          <div className="lg:col-span-2">
            <div className="relative">
              <MapPin size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-rose-500" />
              <select
                value={selectedCity || ""}
                onChange={(e) => onSelectCity(e.target.value)}
                className="h-10 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/60 pl-9 pr-8 text-xs sm:text-sm font-semibold text-slate-800 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/10"
              >
                {POPULAR_CITIES.map((c) => (
                  <option key={c.label} value={c.name}>
                    {c.label}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-400">
                ▼
              </div>
            </div>
          </div>

          {/* Subject Selector (Span 2 cols) */}
          <div className="lg:col-span-2">
            <div className="relative">
              <BookOpen size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-indigo-500" />
              <select
                value={selectedSubject || ""}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="h-10 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/60 pl-9 pr-8 text-xs sm:text-sm font-semibold text-slate-800 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/10"
              >
                {SUBJECT_OPTIONS.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.label}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-400">
                ▼
              </div>
            </div>
          </div>

          {/* Pricing Selector (Span 2 cols) */}
          <div className="lg:col-span-2">
            <div className="relative">
              <IndianRupee size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-emerald-600" />
              <select
                value={selectedPriceRange || ""}
                onChange={(e) => setSelectedPriceRange(e.target.value)}
                className="h-10 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/60 pl-9 pr-8 text-xs sm:text-sm font-semibold text-slate-800 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/10"
              >
                {PRICE_RANGES.map((pr) => (
                  <option key={pr.id} value={pr.id}>
                    {pr.label}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-400">
                ▼
              </div>
            </div>
          </div>

          {/* Sort Selector (Span 2 cols) */}
          <div className="lg:col-span-2">
            <div className="relative">
              <ArrowUpDown size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-10 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/60 pl-9 pr-8 text-xs sm:text-sm font-semibold text-slate-800 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/10"
              >
                {SORT_OPTIONS.map((sort) => (
                  <option key={sort.id} value={sort.id}>
                    {sort.label}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-400">
                ▼
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Filter & Limit Bar */}
        <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
          
          {/* Mode Pill Group */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Mode:
            </span>
            <div className="flex rounded-xl border border-slate-200 bg-slate-50/80 p-0.5">
              {TEACHING_MODES.map((mode) => {
                const isSelected = (!selectedMode && mode.id === "") || selectedMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setSelectedMode(mode.id)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                      isSelected
                        ? "bg-white text-indigo-700 shadow-xs ring-1 ring-slate-200/60"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Side: Limit / Cards per page & Reset */}
          <div className="flex items-center gap-3">
            
            {/* Cards Per Page */}
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Show:
              </span>
              <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-0.5">
                {LIMIT_OPTIONS.map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setLimit(num)}
                    className={`min-w-[28px] rounded-lg py-1 px-1.5 text-xs font-bold transition-all ${
                      limit === num
                        ? "bg-slate-900 text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            {/* Reset CTA */}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50/80 px-2.5 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 transition-colors"
              >
                <RotateCcw size={12} />
                <span>Reset</span>
              </button>
            )}

          </div>

        </div>

        {/* Active Filter Chips / Badges Row (if any) */}
        {hasActiveFilters && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3">
            <span className="text-[11px] font-bold text-slate-400">Active filters:</span>

            {selectedCity && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700 border border-indigo-100">
                City: {selectedCity}
                <button type="button" onClick={() => onSelectCity("")} className="hover:text-indigo-900">
                  <X size={12} />
                </button>
              </span>
            )}

            {selectedSubject && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700 border border-indigo-100">
                Subject: {selectedSubject}
                <button type="button" onClick={() => setSelectedSubject("")} className="hover:text-indigo-900">
                  <X size={12} />
                </button>
              </span>
            )}

            {selectedMode && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700 border border-indigo-100">
                Mode: {selectedMode}
                <button type="button" onClick={() => setSelectedMode("")} className="hover:text-indigo-900">
                  <X size={12} />
                </button>
              </span>
            )}

            {selectedPriceRange && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 border border-emerald-100">
                Price: {PRICE_RANGES.find((p) => p.id === selectedPriceRange)?.label || selectedPriceRange}
                <button type="button" onClick={() => setSelectedPriceRange("")} className="hover:text-emerald-900">
                  <X size={12} />
                </button>
              </span>
            )}

            {searchTerm && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                Search: "{searchTerm}"
                <button type="button" onClick={() => setSearchTerm("")} className="hover:text-slate-900">
                  <X size={12} />
                </button>
              </span>
            )}

            <button
              type="button"
              onClick={onResetFilters}
              className="text-xs font-bold text-rose-600 hover:underline pl-1"
            >
              Clear all
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
