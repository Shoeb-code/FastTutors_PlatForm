// src/modules/tutors/components/findTutors/TutorFiltersSidebar.jsx

import { motion } from "framer-motion";
import {
  Sparkles,
  RotateCcw,
  Star,
  GraduationCap,
  BookOpen,
} from "lucide-react";

export default function TutorFiltersSidebar({
  filters,
  setFilters,
}) {
  const subjects = [
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "English",
    "Computer Science",
    "Accounts",
    "Economics",
  ];

  const teachingModes = [
    "Online",
    "Offline",
    "Online & Offline",
  ];

  const handleChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const clearFilters = () => {
    setFilters({
      subject: "",
      teachingMode: "",
      rating: "",
      premium: false,
      maxPrice: 2000,
    });
  };

  return (
    <motion.aside
      initial={{ opacity: 0, x: -25 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45 }}
      className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 lg:p-6 shadow-[0_15px_50px_rgba(15,23,42,0.08)]"
    >
      {/* Background Glow */}

      <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-slate-100 blur-[70px]" />

      <div className="relative">

        {/* ================= HEADER ================= */}

        <div className="mb-6 flex items-center justify-between">

          <div>

            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700">

              <Sparkles size={14} />

              Smart Filters

            </div>

            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              Filter Tutors
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Find the perfect tutor faster.
            </p>

          </div>

          <motion.button
            whileHover={{
              rotate: 180,
            }}
            whileTap={{
              scale: 0.9,
            }}
            onClick={clearFilters}
            className="rounded-2xl bg-slate-100 p-3 text-slate-600 transition hover:bg-slate-200"
          >
            <RotateCcw size={18} />
          </motion.button>

        </div>

        <div className="space-y-7">

          {/* ================= SUBJECT ================= */}

          <div>

            <label className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800">

              <BookOpen size={17} />

              Subject

            </label>

            <select
              value={filters.subject}
              onChange={(e) =>
                handleChange(
                  "subject",
                  e.target.value
                )
              }
              className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm sm:text-base text-slate-900 outline-none transition-all focus:border-black focus:bg-white"
            >
              <option value="">
                All Subjects
              </option>

              {subjects.map((subject) => (
                <option
                  key={subject}
                  value={subject}
                >
                  {subject}
                </option>
              ))}

            </select>

          </div>

                    {/* ================= TEACHING MODE ================= */}

          <div>

            <label className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800">

              <GraduationCap size={17} />

              Teaching Mode

            </label>

            <div className="space-y-3">

              {teachingModes.map((mode) => (

                <motion.label
                  key={mode}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition-all duration-300  ${
                    filters.teachingMode === mode
                      ? "border-black bg-slate-900 text-white shadow-lg"
                      : "border-slate-200 bg-white text-black hover:bg-slate-50"
                  }`}
                >

                  <input
                    type="radio"
                    checked={filters.teachingMode === mode}
                    onChange={() =>
                      handleChange("teachingMode", mode)
                    }
                    className="h-4 w-4 accent-black"
                  />

                  <GraduationCap
                    size={18}
                    className={
                      filters.teachingMode === mode
                        ? "text-white"
                        : "text-slate-500"
                    }
                  />

                  <span className="font-semibold">
                    {mode}
                  </span>

                </motion.label>

              ))}

            </div>

          </div>

          {/* ================= PRICE ================= */}

          <div>

            <div className="mb-4 flex items-center justify-between">

              <label className="text-sm font-bold text-slate-800">
                Maximum Hourly Fee
              </label>

              <span className="rounded-full bg-black px-3 py-1 text-sm font-bold text-white">
                ₹ {filters.maxPrice}
              </span>

            </div>

            <input
              type="range"
              min="300"
              max="2000"
              step="100"
              value={filters.maxPrice}
              onChange={(e) =>
                handleChange(
                  "maxPrice",
                  Number(e.target.value)
                )
              }
              className="h-2 w-full cursor-pointer accent-black"
            />

            <div className="mt-2 flex justify-between text-xs text-slate-400">

              <span>₹300</span>

              <span>₹2000</span>

            </div>

          </div>

          {/* ================= RATING ================= */}

          <div>

            <label className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800">

              <Star
                size={17}
                className="fill-yellow-400 text-yellow-400"
              />

              Minimum Rating

            </label>

            <select
              value={filters.rating}
              onChange={(e) =>
                handleChange("rating", e.target.value)
              }
              className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm sm:text-base text-slate-900 outline-none transition-all focus:border-black focus:bg-white"
            >

              <option value="">
                Any Rating
              </option>

              <option value="4">
                ⭐ 4.0 & Above
              </option>

              <option value="4.5">
                ⭐ 4.5 & Above
              </option>

              <option value="4.8">
                ⭐ 4.8 & Above
              </option>

              <option value="5">
                ⭐ 5.0 Only
              </option>

            </select>

          </div> 

                    {/* ================= PREMIUM ================= */}

          <motion.div
            whileHover={{ y: -2 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50"
          >

            <div className="flex items-center justify-between p-5">

              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg">

                  <Star
                    size={20}
                    className="fill-white"
                  />

                </div>

                <div>

                  <h4 className="font-bold text-slate-900">
                    Premium Tutors
                  </h4>

                  <p className="mt-1 text-sm text-slate-500">
                    Verified • Top Rated • Experienced
                  </p>

                </div>

              </div>

              {/* Toggle */}

              <button
                onClick={() =>
                  handleChange(
                    "premium",
                    !filters.premium
                  )
                }
                className={`relative h-7 w-14 rounded-full transition-all duration-300 ${
                  filters.premium
                    ? "bg-black"
                    : "bg-slate-300"
                }`}
              >

                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-md transition-all duration-300 ${
                    filters.premium
                      ? "left-8"
                      : "left-1"
                  }`}
                />

              </button>

            </div>

          </motion.div>

          {/* ================= ACTIVE FILTERS ================= */}

          <div className="rounded-2xl bg-slate-50 p-4">

            <h4 className="mb-3 text-sm font-bold text-slate-900">
              Active Filters
            </h4>

            <div className="flex flex-wrap gap-2">

              {filters.subject && (
                <span className="rounded-full bg-black px-3 py-1 text-xs font-medium text-white">
                  {filters.subject}
                </span>
              )}

              {filters.teachingMode && (
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                  {filters.teachingMode}
                </span>
              )}

              {filters.rating && (
                <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">
                  ⭐ {filters.rating}+
                </span>
              )}

              {filters.premium && (
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
                  Premium
                </span>
              )}

              {!filters.subject &&
                !filters.teachingMode &&
                !filters.rating &&
                !filters.premium && (
                  <p className="text-sm text-slate-400">
                    No filters selected
                  </p>
                )}

            </div>

          </div>

          {/* ================= CLEAR BUTTON ================= */}

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={clearFilters}
            className="mt-2 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-black font-semibold text-white transition hover:bg-slate-900"
          >

            <RotateCcw size={18} />

            Clear All Filters

          </motion.button>

        </div>

      </div>

    </motion.aside>
  );
}