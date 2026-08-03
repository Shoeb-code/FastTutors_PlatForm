import { motion } from "framer-motion";
import { CalendarDays, Clock3, BookOpenCheck } from "lucide-react";

export default function ScheduleStep({ formData, updateFormData }) {
  const classesPerWeek = [1, 2, 3, 4, 5, 6, 7];

  const timeSlots = [
    "6 AM - 8 AM", "8 AM - 10 AM", "10 AM - 12 PM",
    "12 PM - 2 PM", "2 PM - 4 PM", "4 PM - 6 PM",
    "6 PM - 8 PM", "8 PM - 10 PM", "Flexible",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-4 sm:space-y-6 will-change-transform"
    >
      {/* HEADER BLOCK */}
      <div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/20 bg-violet-50 px-2.5 py-0.5 sm:px-3 sm:py-1">
          <CalendarDays size={12} className="text-violet-600 sm:size-[14px]" />
          <span className="text-[12px] sm:text-[14px] font-bold text-violet-700 uppercase tracking-wide">
            Tuition Schedule
          </span>
        </div>

        <h2 className="mt-2 text-lg font-black text-slate-900 sm:mt-4 sm:text-3xl">
          Set class schedule
        </h2>

        <p className="mt-1 max-w-xl text-[11px] leading-normal text-slate-500 sm:mt-1.5 sm:text-sm sm:leading-relaxed">
          Choose how often classes should happen and your preferred timings.
        </p>
      </div>

      {/* CLASSES/WEEK - COMPRESSED */}
      <div>
        <label className="mb-1 block text-[14px] sm:text-[16px] font-bold text-slate-700 sm:mb-2 sm:text-sm">
          Classes Per Week
        </label>
        <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-7 sm:gap-2">
          {classesPerWeek.map((count) => {
            const isSelected = formData.classesPerWeek === count;

            return (
              <motion.button
                key={count}
                whileTap={{ scale: 0.97 }}
                onClick={() => updateFormData("classesPerWeek", count)}
                className={`rounded-lg sm:rounded-xl p-1.5 sm:p-3 text-center border transition-all ${
                  isSelected
                    ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                <h3 className="text-sm font-black sm:text-xl">{count}</h3>
                <p className="text-[12px] sm:text-[14px] font-medium opacity-80 sm:text-xs">/ wk</p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* TIME SLOT SELECTOR - COMPRESSED BY 30% ON MOBILE */}
      <div>
        <label className="mb-1 block text-[14px] sm:text-[16px] font-bold text-slate-700 sm:mb-2 sm:text-sm">
          Preferred Timing
        </label>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 sm:gap-2">
          {timeSlots.map((time) => {
            const isSelected = formData.preferredTime === time;

            return (
              <motion.button
                key={time}
                whileTap={{ scale: 0.98 }}
                onClick={() => updateFormData("preferredTime", time)}
                className={`rounded-lg sm:rounded-xl p-2 sm:p-3 text-left border transition-all ${
                  isSelected
                    ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className={`flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-md sm:rounded-lg ${
                    isSelected ? "bg-white/10 text-white" : "bg-slate-100 text-slate-500"
                  }`}>
                    <Clock3 size={20} className="sm:size-[16px]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[12px] sm:text-[16px] font-bold tracking-tight sm:text-xs truncate">
                      {time}
                    </h3>
                    <p className={`text-[12px] sm:text-[14px] ${isSelected ? "text-slate-200" : "text-slate-700"}`}>
                      Timing option
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* START DATE - COMPRESSED BY 30% ON MOBILE */}
      <div>
        <label className="mb-1 block text-[14px] sm:text-[18px] font-bold text-slate-700 sm:mb-2 sm:text-sm">
          Preferred Start Date
        </label>
        <div className="group relative">
          <BookOpenCheck
            size={20}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-blue-600 transition-colors  sm:left-4 sm:size-[16px]"
          />
          <input
            type="date"
            value={formData.startDate || ""}
            onChange={(e) => updateFormData("startDate", e.target.value)}
            className="h-9 sm:h-11 w-full rounded-lg sm:rounded-xl border border-slate-200 bg-slate-50 pl-9 sm:pl-11 pr-4 text-[14px] sm:text-[14px] font-bold text-slate-900 outline-none transition-all focus:border-blue-700 focus:bg-white"
          />
        </div>
      </div>

      {/* STRATEGIC TRUST FOOTER CARD */}
      <motion.div
        whileHover={{ y: -1 }}
        className="rounded-xl sm:rounded-2xl border border-sky-100 bg-sky-50/60 p-3 sm:p-4 will-change-transform"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-md sm:rounded-lg bg-white border border-sky-100 text-sky-600">
            <Clock3 size={18} className="sm:size-[18px]" />
          </div>
          <div>
            <h3 className="text-[14px] sm:text-[19px] font-bold text-slate-900 sm:text-xs">
              Flexible scheduling prioritization
            </h3>
            <p className="mt-0.5 text-[14px] sm:text-[16px] leading-relaxed text-slate-600 sm:text-xs">
              Tutors matching your operational calendar slots will automatically lock structural delivery priority.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}