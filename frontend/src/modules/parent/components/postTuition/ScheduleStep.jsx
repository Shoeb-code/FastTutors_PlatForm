import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock3,
  BookOpenCheck,
  Check,
  Sparkles,
} from "lucide-react";

export default function ScheduleStep({
  formData,
  updateFormData,
  errors = {},
}) {
  const classesPerWeek = [1, 2, 3, 4, 5, 6, 7];

  const timeSlots = [
    "6 AM - 8 AM",
    "8 AM - 10 AM",
    "10 AM - 12 PM",
    "12 PM - 2 PM",
    "2 PM - 4 PM",
    "4 PM - 6 PM",
    "6 PM - 8 PM",
    "8 PM - 10 PM",
    "Flexible",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="space-y-7"
    >
      {/* =========================================================
          HEADER
      ========================================================= */}
      <div>
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1">
          <CalendarDays size={13} className="text-violet-600" />

          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-violet-700">
            Schedule preferences
          </span>
        </div>

        <h2 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
          When should the classes happen?
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          Set your preferred weekly frequency, timing, and starting date.
          We'll use these preferences to match suitable tutors.
        </p>
      </div>

      {/* =========================================================
          FREQUENCY SECTION
      ========================================================= */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Classes per week
            </h3>

            <p className="mt-0.5 text-xs text-slate-500">
              How often should the student attend?
            </p>
          </div>

          <span className="hidden text-xs font-semibold text-slate-400 sm:block">
            Required
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {classesPerWeek.map((count) => {
            const isSelected = formData.classesPerWeek === count;

            return (
              <motion.button
                key={count}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() =>
                  updateFormData("classesPerWeek", count)
                }
                className={`relative flex h-[52px] min-w-[58px] flex-1 items-center justify-center rounded-xl border px-3 transition-all duration-200 sm:max-w-[82px] ${
                  isSelected
                    ? "border-slate-950 bg-slate-950 text-white shadow-md shadow-slate-950/10"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <div className="text-center">
                  <div className="text-base font-black leading-none">
                    {count}
                  </div>

                  <div
                    className={`mt-1 text-[9px] font-bold uppercase tracking-wider ${
                      isSelected
                        ? "text-slate-300"
                        : "text-slate-400"
                    }`}
                  >
                    {count === 1 ? "class" : "classes"}
                  </div>
                </div>

                {isSelected && (
                  <div className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-white text-slate-950">
                    <Check size={10} strokeWidth={3} />
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>

        {errors.classesPerWeek && (
          <p className="mt-2 text-xs font-medium text-red-600">
            {errors.classesPerWeek}
          </p>
        )}
      </section>

      {/* =========================================================
          TIMING SECTION
      ========================================================= */}
      <section>
        <div className="mb-3 flex items-end justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Preferred class timing
            </h3>

            <p className="mt-0.5 text-xs text-slate-500">
              Choose the time window that works best.
            </p>
          </div>

          <Clock3
            size={17}
            className="mb-1 text-slate-400"
          />
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {timeSlots.map((time) => {
            const isSelected = formData.preferredTime === time;
            const isFlexible = time === "Flexible";

            return (
              <motion.button
                key={time}
                type="button"
                whileTap={{ scale: 0.985 }}
                onClick={() =>
                  updateFormData("preferredTime", time)
                }
                className={`group relative flex min-h-[54px] items-center rounded-xl border px-3.5 text-left transition-all duration-200 ${
                  isSelected
                    ? "border-slate-950 bg-slate-950 text-white shadow-md shadow-slate-950/10"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                {/* Icon */}
                <div
                  className={`mr-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                    isSelected
                      ? "bg-white/10 text-white"
                      : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                  }`}
                >
                  {isFlexible ? (
                    <Sparkles size={14} />
                  ) : (
                    <Clock3 size={14} />
                  )}
                </div>

                {/* Time */}
                <div className="min-w-0">
                  <p
                    className={`text-sm font-bold ${
                      isSelected
                        ? "text-white"
                        : "text-slate-800"
                    }`}
                  >
                    {time}
                  </p>

                  <p
                    className={`mt-0.5 text-[10px] font-medium ${
                      isSelected
                        ? "text-slate-400"
                        : "text-slate-400"
                    }`}
                  >
                    {isFlexible
                      ? "Any suitable time"
                      : "2 hour window"}
                  </p>
                </div>

                {/* Selected indicator */}
                <div
                  className={`ml-auto flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all ${
                    isSelected
                      ? "border-white bg-white text-slate-950"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  {isSelected && (
                    <Check size={11} strokeWidth={3} />
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>

        {errors.preferredTime && (
          <p className="mt-2 text-xs font-medium text-red-600">
            {errors.preferredTime}
          </p>
        )}
      </section>

      {/* =========================================================
          START DATE
      ========================================================= */}
      <section>
        <div className="mb-3">
          <h3 className="text-sm font-bold text-slate-900">
            Preferred start date
          </h3>

          <p className="mt-0.5 text-xs text-slate-500">
            When would you like the tuition to begin?
          </p>
        </div>

        <div className="relative max-w-md">
          <div className="pointer-events-none absolute left-3.5 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-slate-400">
            <BookOpenCheck size={17} />
          </div>

          <input
            type="date"
            value={formData.startDate || ""}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) =>
              updateFormData("startDate", e.target.value)
            }
            className={`h-12 w-full rounded-xl border bg-white pl-11 pr-4 text-sm font-semibold text-slate-900 outline-none transition-all [color-scheme:light] ${
              errors.startDate
                ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
                : "border-slate-200 focus:border-slate-950 focus:ring-4 focus:ring-slate-950/5"
            }`}
          />
        </div>

        {errors.startDate && (
          <p className="mt-2 text-xs font-medium text-red-600">
            {errors.startDate}
          </p>
        )}
      </section>

      {/* =========================================================
          BOTTOM INFORMATION STRIP
      ========================================================= */}
      <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-violet-600">
          <CalendarDays size={15} />
        </div>

        <div>
          <p className="text-xs font-bold text-slate-800">
            Flexible scheduling
          </p>

          <p className="mt-0.5 text-[11px] leading-5 text-slate-500">
            Your preferences help us identify tutors whose
            availability aligns with your requested schedule.
          </p>
        </div>
      </div>
    </motion.div>
  );
}