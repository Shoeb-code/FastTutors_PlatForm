import { Clock3, Plus, Trash2, CalendarDays } from "lucide-react";

// Standard input & label classes (16px text size, balanced borders)
const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-base font-normal text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-slate-400 focus:ring-4 focus:ring-slate-900/5";

const labelClass =
  "mb-2 block text-base font-medium text-slate-700 tracking-tight";

export default function AvailabilityForm({ tutor, setTutor }) {
  const days = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ];

  const handleChange = (index, field, value) => {
    setTutor((prev) => {
      const updated = [...(prev.availability || [])];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, availability: updated };
    });
  };

  const addSlot = () => {
    setTutor((prev) => ({
      ...prev,
      availability: [
        ...(prev.availability || []),
        { day: "monday", startTime: "", endTime: "" },
      ],
    }));
  };

  const removeSlot = (index) => {
    setTutor((prev) => ({
      ...prev,
      availability: (prev.availability || []).filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* SECTION HEADER */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
          Teaching Schedule
        </h2>
        <p className="text-base font-normal text-slate-500 mt-0.5">
          Set your available weekly hours so students can book lessons
        </p>
      </div>

      {/* SLOTS LIST */}
      <div className="space-y-6">
        {(!tutor?.availability || tutor.availability.length === 0) && (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 p-10 text-center text-slate-400 text-base font-normal">
            No availability slots added yet.
          </div>
        )}

        {tutor?.availability?.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs relative"
          >
            {/* ITEM HEADER */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-teal-50 text-teal-600 border border-teal-100">
                  <CalendarDays size={20} />
                </div>
                <h3 className="text-base font-semibold text-slate-900">
                  Slot {index + 1}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => removeSlot(index)}
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                title="Remove Slot"
              >
                <Trash2 size={18} />
              </button>
            </div>

            {/* FORM GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label className={labelClass}>Day of the Week</label>
                <select
                  value={item.day || "monday"}
                  onChange={(e) => handleChange(index, "day", e.target.value)}
                  className={inputClass}
                >
                  {days.map((day) => (
                    <option key={day} value={day}>
                      {day.charAt(0).toUpperCase() + day.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Start Time</label>
                <div className="relative">
                  <Clock3
                    size={18}
                    className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"
                  />
                  <input
                    type="time"
                    value={item.startTime || ""}
                    onChange={(e) =>
                      handleChange(index, "startTime", e.target.value)
                    }
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>End Time</label>
                <div className="relative">
                  <Clock3
                    size={18}
                    className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"
                  />
                  <input
                    type="time"
                    value={item.endTime || ""}
                    onChange={(e) =>
                      handleChange(index, "endTime", e.target.value)
                    }
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ADD BUTTON */}
      <button
        type="button"
        onClick={addSlot}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-base font-medium text-white shadow-xs hover:bg-slate-800 transition-colors"
      >
        <Plus size={20} />
        Add Availability Slot
      </button>

      {/* WEEKLY PREVIEW CARD */}
      <div className="rounded-2xl border border-slate-100 bg-slate-900 p-6 text-white shadow-xs">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2.5 rounded-xl bg-white/10 text-teal-300 border border-white/10">
            <Clock3 size={20} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">
              Weekly Schedule Overview
            </h3>
            <p className="text-sm font-normal text-slate-400">
              Live summary of your configured working hours
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          {tutor?.availability?.length > 0 ? (
            tutor.availability.map((slot, index) => (
              <div
                key={index}
                className="flex justify-between items-center bg-white/5 px-4 py-3 rounded-xl border border-white/5"
              >
                <span className="text-base font-medium capitalize text-slate-200">
                  {slot.day}
                </span>
                <span className="text-base font-normal text-teal-300 font-mono">
                  {slot.startTime || "--:--"} — {slot.endTime || "--:--"}
                </span>
              </div>
            ))
          ) : (
            <p className="text-base font-normal text-slate-400 italic py-2">
              No availability slots configured yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}