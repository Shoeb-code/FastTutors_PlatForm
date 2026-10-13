// src/modules/home/components/findTutors/TutorGrid.jsx

import React from "react";
import { motion } from "framer-motion";
import TutorCard from "./TutorCard";
import { SearchX, RotateCcw } from "lucide-react";

export default function TutorGrid({ tutors = [], onResetFilters }) {
  if (!tutors.length) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex min-h-[340px] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-white p-8 text-center"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
          <SearchX size={26} />
        </div>

        <h3 className="mt-4 text-lg font-bold text-slate-900">
          No matching tutors found
        </h3>

        <p className="mt-1.5 max-w-sm text-xs sm:text-sm text-slate-500 font-normal">
          We couldn't find any educators matching your specific search criteria. Try loosening your filters or searching another subject.
        </p>

        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 transition"
          >
            <RotateCcw size={13} />
            <span>Reset All Filters</span>
          </button>
        )}
      </motion.div>
    );
  }

  return (
    <div
      id="tutors-section"
      className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3"
    >
      {tutors.map((tutor, index) => (
        <TutorCard key={tutor._id || tutor.id || index} tutor={tutor} />
      ))}
    </div>
  );
}