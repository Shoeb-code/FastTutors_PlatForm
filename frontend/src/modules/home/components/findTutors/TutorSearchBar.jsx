// src/modules/tutors/components/findTutors/TutorSearchBar.jsx

import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";

export default function TutorSearchBar({
  searchTerm,
  setSearchTerm,
  selectedCity,
  setSelectedCity,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="relative overflow-hidden rounded-3xl lg:rounded-[38px] border border-slate-200 bg-white p-4 sm:p-5 lg:p-6 shadow-[0_10px_35px_rgba(15,23,42,0.06)]"
    >
      {/* Background Glow */}
      <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-slate-100 blur-[80px]" />

      <div className="relative z-10">

        {/* ================= HEADER ================= */}

        <div className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700">

              <Sparkles size={15} />

              Find the Perfect Tutor

            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-900">
              Discover trusted tutors
            </h2>

            <p className="mt-2 max-w-xl text-sm sm:text-base leading-6 text-slate-500">
              Search tutors by subject, city, expertise,
              and preferred learning mode.
            </p>

          </div>

          {/* Desktop Filters */}

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="hidden lg:flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-4 font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <SlidersHorizontal size={18} />

            Filters
          </motion.button>

        </div>

        {/* ================= SEARCH GRID ================= */}

        <div className="grid gap-3 lg:grid-cols-[1fr_240px_auto]">

          {/* Search */}

          <motion.div
            whileFocus={{ scale: 1.01 }}
            className="group relative"
          >

            <Search
              size={20}
              className="absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
              placeholder="Search tutor, subject..."
              className="h-14 sm:h-16 w-full rounded-2xl lg:rounded-[24px] border border-slate-200 bg-slate-50 pl-12 sm:pl-14 pr-4 text-sm sm:text-base text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-black focus:bg-white"
            />

          </motion.div>

          {/* City */}

          <motion.div
            whileFocus={{ scale: 1.01 }}
            className="group relative"
          >

            <MapPin
              size={20}
              className="absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <select
              value={selectedCity}
              onChange={(e) =>
                setSelectedCity(e.target.value)
              }
              className="h-14 sm:h-16 w-full appearance-none rounded-2xl lg:rounded-[24px] border border-slate-200 bg-slate-50 pl-12 sm:pl-14 pr-4 text-sm sm:text-base text-slate-900 outline-none transition-all focus:border-black focus:bg-white"
            >
              <option value="">All Cities</option>
              <option value="Delhi">Delhi</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Noida">Noida</option>
              <option value="Pune">Pune</option>
              <option value="Lucknow">Lucknow</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Hyderabad">Hyderabad</option>
            </select>

          </motion.div>
                    {/* ================= SEARCH BUTTON ================= */}

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="flex h-14 sm:h-16 w-full lg:w-auto items-center justify-center gap-2 rounded-2xl lg:rounded-[24px] bg-gradient-to-r from-slate-900 via-black to-slate-800 px-8 font-semibold text-white shadow-lg transition hover:shadow-xl"
          >
            <Search size={18} />

            Search
          </motion.button>

        </div>

        {/* ================= QUICK FILTERS ================= */}

        <div className="mt-6">

          <p className="mb-3 text-sm font-semibold text-slate-600">
            Popular Searches
          </p>

          <div className="flex flex-wrap gap-2">

            {[
              "Maths",
              "Physics",
              "Chemistry",
              "Biology",
              "English",
              "JEE",
              "NEET",
              "Online",
              "Offline",
            ].map((item) => (
              <motion.button
                key={item}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSearchTerm(item)}
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-100"
              >
                {item}
              </motion.button>
            ))}

          </div>

        </div>

        {/* ================= MOBILE FILTER INFO ================= */}

        <div className="mt-6 rounded-2xl bg-gradient-to-r from-slate-50 to-slate-100 p-4 lg:hidden">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white">

              <Sparkles size={18} />

            </div>

            <div>

              <h3 className="font-semibold text-slate-900">
                Smart Tutor Search
              </h3>

              <p className="text-xs text-slate-500">
                Search tutors by subject, city and teaching mode.
              </p>

            </div>

          </div>

        </div>

      </div>

    </motion.div>
  );
}