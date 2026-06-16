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
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.45,
      }}
      className="relative overflow-hidden rounded-[38px] border border-slate-200 bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,0.06)]"
    >

      {/* Glow */}
      <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-slate-100 blur-[80px]" />

      <div className="relative z-10">

        {/* TOP */}
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">

              <Sparkles
                size={16}
              />

              Find the Perfect Tutor
            </div>

            <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Discover trusted tutors
            </h2>

            <p className="mt-2 text-slate-500">
              Search tutors by subject,
              city, expertise, and
              learning mode.
            </p>
          </div>

          {/* Filter Button */}
          <motion.button
            whileHover={{
              y: -2,
            }}
            whileTap={{
              scale: 0.97,
            }}
            className="hidden items-center gap-2 rounded-[22px] border border-slate-200 bg-white px-5 py-4 font-semibold text-slate-700 transition hover:bg-slate-50 md:flex"
          >

            <SlidersHorizontal
              size={18}
            />

            Filters
          </motion.button>
        </div>

        {/* SEARCH AREA */}
        <div className="grid gap-4 lg:grid-cols-[1fr_250px_auto]">

          {/* SEARCH INPUT */}
          <motion.div
            whileFocus={{
              scale: 1.01,
            }}
            className="group relative"
          >

            <Search
              size={20}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-black"
            />

            <input
              type="text"
              value={
                searchTerm
              }
              onChange={(
                e
              ) =>
                setSearchTerm(
                  e.target
                    .value
                )
              }
              placeholder="Search by subject, tutor name..."
              className="h-16 w-full rounded-[24px] border border-slate-200 bg-slate-50 pl-14 pr-5 text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-black focus:bg-white"
            />
          </motion.div>

          {/* CITY */}
          <motion.div
            whileFocus={{
              scale: 1.01,
            }}
            className="group relative"
          >

            <MapPin
              size={20}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-black"
            />

            <select
              value={
                selectedCity
              }
              onChange={(
                e
              ) =>
                setSelectedCity(
                  e.target
                    .value
                )
              }
              className="h-16 w-full appearance-none rounded-[24px] border border-slate-200 bg-slate-50 pl-14 pr-5 text-slate-900 outline-none transition-all focus:border-black focus:bg-white"
            >
              <option value="">
                All Cities
              </option>

              <option value="Delhi">
                Delhi
              </option>

              <option value="Mumbai">
                Mumbai
              </option>

              <option value="Noida">
                Noida
              </option>

              <option value="Pune">
                Pune
              </option>

              <option value="Lucknow">
                Lucknow
              </option>

              <option value="Bangalore">
                Bangalore
              </option>

              <option value="Hyderabad">
                Hyderabad
              </option>
            </select>
          </motion.div>

          {/* SEARCH BUTTON */}
          <motion.button
            whileHover={{
              y: -2,
            }}
            whileTap={{
              scale: 0.97,
            }}
            className="flex h-16 items-center justify-center gap-2 rounded-[24px] bg-black px-8 font-semibold text-white transition hover:bg-slate-900"
          >

            <Search
              size={18}
            />

            Search
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}