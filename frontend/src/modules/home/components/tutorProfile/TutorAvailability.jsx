import { motion } from "framer-motion";
import {
  Clock,
  CalendarCheck,
  CheckCircle2,
  CalendarDays,
  Sparkles,
  Phone,
  Sun,
  Sunset,
  Moon,
} from "lucide-react";

const DAYS_OF_WEEK = [
  { key: "monday", label: "Mon", full: "Monday" },
  { key: "tuesday", label: "Tue", full: "Tuesday" },
  { key: "wednesday", label: "Wed", full: "Wednesday" },
  { key: "thursday", label: "Thu", full: "Thursday" },
  { key: "friday", label: "Fri", full: "Friday" },
  { key: "saturday", label: "Sat", full: "Saturday" },
  { key: "sunday", label: "Sun", full: "Sunday" },
];

export default function TutorAvailability({ tutor = {} }) {
  const isAvailable = Boolean(tutor?.isAvailable);
  const availabilityList = Array.isArray(tutor?.availability) ? tutor.availability : [];

  // Group existing slots by day
  const slotsByDay = {};
  availabilityList.forEach((slot) => {
    if (slot?.day) {
      const dayKey = slot.day.toLowerCase();
      if (!slotsByDay[dayKey]) slotsByDay[dayKey] = [];
      slotsByDay[dayKey].push(slot);
    }
  });

  const hasSpecificSlots = Object.keys(slotsByDay).length > 0;

  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm"
    >
      {/* Header */}
      <div className="border-b border-slate-100 bg-gradient-to-r from-slate-50/80 to-white px-6 py-6 sm:px-8">
        <div className="flex items-center gap-4">
          <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-md shadow-indigo-600/20">
            <Clock size={24} />
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
              Availability & Timings
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm font-medium text-slate-500">
              Weekly schedule, lesson timings & session coordination
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6 p-6 sm:p-8">
        {/* Status Callout (NO GREEN) */}
        <div className="rounded-2xl border border-indigo-150 bg-indigo-50/50 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <CalendarCheck size={20} />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  {isAvailable ? "Accepting New Students" : "Currently Booked"}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  {isAvailable
                    ? "Open for tuition batches, 1-on-1 mentoring & trial sessions."
                    : "Tutor is currently occupied with full student capacity."}
                </p>
              </div>
            </div>

            {isAvailable && (
              <span className="rounded-full bg-slate-900 px-3.5 py-1 text-xs font-bold text-white shadow-xs">
                Active & Booking
              </span>
            )}
          </div>
        </div>

        {/* Weekly Day Matrix */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">
            Weekly Schedule Overview
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
            {DAYS_OF_WEEK.map((day) => {
              const daySlots = slotsByDay[day.key];
              const isDayOpen = hasSpecificSlots
                ? Boolean(daySlots && daySlots.length > 0)
                : isAvailable;

              return (
                <div
                  key={day.key}
                  className={`rounded-2xl border p-3.5 text-center transition-all ${
                    isDayOpen
                      ? "border-indigo-200 bg-white shadow-2xs hover:border-indigo-300"
                      : "border-slate-200/60 bg-slate-50/60 opacity-60"
                  }`}
                >
                  <p className="text-xs font-bold uppercase text-slate-400">
                    {day.label}
                  </p>
                  <h4 className="mt-1 text-sm font-black text-slate-900">
                    {day.full.slice(0, 3)}
                  </h4>

                  <div className="mt-2.5">
                    {isDayOpen ? (
                      <span className="inline-block rounded-lg bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-700">
                        {daySlots && daySlots[0]?.startTime
                          ? `${daySlots[0].startTime}`
                          : "Flexible"}
                      </span>
                    ) : (
                      <span className="inline-block rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-400">
                        Off
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Preferred Time Slots */}
        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">
            Daily Session Slots
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Sun size={20} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Morning</h4>
                <p className="text-xs text-slate-500">08:00 AM – 12:00 PM</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Sunset size={20} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Afternoon</h4>
                <p className="text-xs text-slate-500">01:00 PM – 05:00 PM</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <Moon size={20} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Evening</h4>
                <p className="text-xs text-slate-500">05:00 PM – 09:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Lesson Policies */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
          <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4">
            <CheckCircle2 size={18} className="text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-slate-900">1-on-1 Class Duration</h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Standard 60-minute interactive sessions with personalized pace.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4">
            <CheckCircle2 size={18} className="text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-slate-900">Schedule Coordination</h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Exact day and time slots finalized directly upon enrollment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
