import { Clock3, Plus, Trash2, CalendarDays, Sparkles, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-base font-normal text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

const labelClass =
  "mb-2 block text-sm font-semibold text-slate-700 tracking-tight";

const DAYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

export default function AvailabilityForm({ tutor, setTutor }) {
  const handleChange = (index, field, value) => {
    setTutor((prev) => {
      const updated = [...(prev?.availability || [])];
      updated[index] = { ...(updated[index] || {}), [field]: value };
      return { ...prev, availability: updated };
    });
  };

  const addSlot = (day = "monday", startTime = "16:00", endTime = "18:00") => {
    setTutor((prev) => ({
      ...prev,
      availability: [
        ...(prev?.availability || []),
        { day, startTime, endTime },
      ],
    }));
  };

  const addWeekdayPreset = () => {
    const weekdays = ["monday", "tuesday", "wednesday", "thursday", "friday"];
    const current = tutor?.availability || [];
    const newSlots = weekdays.map((d) => ({
      day: d,
      startTime: "16:00",
      endTime: "19:00",
    }));

    setTutor((prev) => ({
      ...prev,
      availability: [...current, ...newSlots],
    }));
    toast.success("Added Mon-Fri 4:00 PM - 7:00 PM slots!");
  };

  const addWeekendPreset = () => {
    const weekends = ["saturday", "sunday"];
    const current = tutor?.availability || [];
    const newSlots = weekends.map((d) => ({
      day: d,
      startTime: "10:00",
      endTime: "13:00",
    }));

    setTutor((prev) => ({
      ...prev,
      availability: [...current, ...newSlots],
    }));
    toast.success("Added Sat-Sun 10:00 AM - 1:00 PM slots!");
  };

  const removeSlot = (index) => {
    setTutor((prev) => ({
      ...prev,
      availability: (prev?.availability || []).filter((_, i) => i !== index),
    }));
  };

  const clearAll = () => {
    if (window.confirm("Are you sure you want to remove all availability slots?")) {
      setTutor((prev) => ({ ...prev, availability: [] }));
      toast("All slots cleared");
    }
  };

  const slots = tutor?.availability || [];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* SECTION HEADER */}
      <div className="pb-2 border-b border-slate-100">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Teaching Hours & Availability
          </h2>
          <p className="text-sm sm:text-base font-normal text-slate-500 mt-1">
            Specify the days and time slots during which you can accept student lessons
          </p>
        </div>
      </div>

      {/* QUICK PRESETS BAR */}
      <div className="rounded-2xl border border-slate-200/80 bg-gradient-to-r from-teal-50/50 via-white to-teal-50/30 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-sm font-bold text-slate-900">Schedule Quick Presets:</h4>
          <p className="text-xs text-slate-500">Quickly apply standard tutoring hour bundles</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={addWeekdayPreset}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:border-teal-300 shadow-2xs transition-all"
          >
            + Mon-Fri (4 PM - 7 PM)
          </button>
          <button
            type="button"
            onClick={addWeekendPreset}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:border-teal-300 shadow-2xs transition-all"
          >
            + Sat-Sun (10 AM - 1 PM)
          </button>
          {slots.length > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* SLOTS LIST */}
      <div className="space-y-4">
        {slots.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white p-10 text-center space-y-4">
            <div className="mx-auto h-16 w-16 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <CalendarDays size={32} />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">No Availability Slots Configured</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto mt-1">
                Adding available hours helps parents know immediately if your schedule fits their child's routine.
              </p>
            </div>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => addSlot("monday", "16:00", "18:00")}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-slate-800 transition-colors"
              >
                <Plus size={18} />
                Add Custom Slot
              </button>
              <button
                type="button"
                onClick={addWeekdayPreset}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Use Weekday Preset
              </button>
            </div>
          </div>
        ) : (
          slots.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs relative transition-all"
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-teal-50 text-teal-600 border border-teal-100">
                    <CalendarDays size={18} />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 capitalize">
                    {item.day || "Day Slot"} &bull; Slot #{index + 1}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => removeSlot(index)}
                  className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Remove Slot"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>Day of the Week</label>
                  <select
                    value={item.day || "monday"}
                    onChange={(e) => handleChange(index, "day", e.target.value)}
                    className={inputClass}
                  >
                    {DAYS.map((d) => (
                      <option key={d} value={d}>
                        {d.charAt(0).toUpperCase() + d.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Start Time (24h format)</label>
                  <div className="relative">
                    <Clock3
                      size={18}
                      className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"
                    />
                    <input
                      type="time"
                      value={item.startTime || "16:00"}
                      onChange={(e) => handleChange(index, "startTime", e.target.value)}
                      className={`${inputClass} pl-10`}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>End Time (24h format)</label>
                  <div className="relative">
                    <Clock3
                      size={18}
                      className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"
                    />
                    <input
                      type="time"
                      value={item.endTime || "18:00"}
                      onChange={(e) => handleChange(index, "endTime", e.target.value)}
                      className={`${inputClass} pl-10`}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ADD BUTTON */}
      {slots.length > 0 && (
        <button
          type="button"
          onClick={() => addSlot("monday", "16:00", "18:00")}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-xs hover:bg-slate-800 transition-colors"
        >
          <Plus size={18} />
          Add Another Slot
        </button>
      )}

      {/* WEEKLY PREVIEW CARD */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-7 text-white shadow-xs">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2.5 rounded-xl bg-white/10 text-teal-300 border border-white/10">
            <Clock3 size={20} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">
              Weekly Schedule Summary
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Live glance of your weekly teaching schedule
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          {slots.length > 0 ? (
            slots.map((slot, index) => (
              <div
                key={index}
                className="flex justify-between items-center bg-white/5 px-4 py-3 rounded-xl border border-white/5 hover:bg-white/10 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-teal-400" />
                  <span className="text-sm font-semibold capitalize text-slate-200">
                    {slot.day}
                  </span>
                </div>
                <span className="text-sm font-mono text-teal-300 font-medium">
                  {slot.startTime || "--:--"} — {slot.endTime || "--:--"}
                </span>
              </div>
            ))
          ) : (
            <p className="text-sm text-slate-400 italic py-2">
              No availability slots configured yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}