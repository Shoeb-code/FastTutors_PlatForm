import { motion } from "framer-motion";
import { SearchX, RotateCcw, MapPin, Sparkles, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";

export default function CityEmptyState({
  cityName,
  onResetFilters,
  onSelectAllCities,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="my-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/70 px-6 py-16 text-center backdrop-blur-sm"
    >
      <div className="relative mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-tr from-indigo-50 to-blue-50 border border-indigo-100/80 shadow-inner">
        <SearchX size={36} className="text-indigo-600" />
        <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-rose-500 text-white text-xs ring-4 ring-white">
          !
        </span>
      </div>

      <h3 className="text-xl sm:text-2xl font-black text-slate-900">
        No Tutors Found {cityName ? `in ${cityName}` : ""}
      </h3>

      <p className="mt-2 max-w-md text-sm sm:text-base leading-relaxed text-slate-500">
        We couldn't find any verified tutors matching your exact filter criteria. Try adjusting your subject, mode, or exploring all cities.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm transition-all hover:bg-indigo-700 hover:shadow-md"
          >
            <RotateCcw size={15} />
            <span>Reset All Filters</span>
          </button>
        )}

        {cityName && onSelectAllCities && (
          <button
            type="button"
            onClick={onSelectAllCities}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all"
          >
            <MapPin size={15} className="text-indigo-600" />
            <span>View All Cities</span>
          </button>
        )}

        <Link
          to="/post-tuition"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-900 px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-slate-800 transition-all"
        >
          <UserPlus size={15} />
          <span>Post Tuition Request</span>
        </Link>
      </div>

      <div className="mt-8 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4 text-xs font-medium text-indigo-900 max-w-lg">
        💡 <strong>Tip for Parents:</strong> Can't find a tutor nearby? You can post a free tuition enquiry and verified tutors in your city will apply directly to you!
      </div>
    </motion.div>
  );
}
