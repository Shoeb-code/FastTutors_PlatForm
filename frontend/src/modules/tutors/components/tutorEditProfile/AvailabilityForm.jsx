import { Clock3, Plus, Trash2, CalendarDays } from "lucide-react";

// Standardized UI Classes
const inputClass = "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm lg:text-base text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";
const labelClass = "mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-500";

export default function AvailabilityForm({ tutor, setTutor }) {
  const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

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
      availability: [...(prev.availability || []), { day: "monday", startTime: "", endTime: "" }],
    }));
  };

  const removeSlot = (index) => {
    setTutor((prev) => ({
      ...prev,
      availability: (prev.availability || []).filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-slate-900">Teaching Schedule</h2>
        <p className="text-sm text-slate-500 mt-1">Set your available hours to manage student bookings.</p>
      </div>

      {/* Slots List */}
      <div className="space-y-4">
        {tutor?.availability?.map((item, index) => (
          <div key={index} className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-100 shadow-sm relative transition-all hover:shadow-md">
            
            {/* Header / Remove */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-xl"><CalendarDays size={20} /></div>
                <h3 className="font-bold text-slate-900 text-sm">Slot {index + 1}</h3>
              </div>
              <button type="button" onClick={() => removeSlot(index)} className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors">
                <Trash2 size={18} />
              </button>
            </div>

            {/* Form Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>Day</label>
                <select value={item.day || "monday"} onChange={(e) => handleChange(index, "day", e.target.value)} className={inputClass}>
                  {days.map((day) => <option key={day} value={day}>{day.charAt(0).toUpperCase() + day.slice(1)}</option>)}
                </select>
              </div>

              <div>
                <label className={labelClass}>Start Time</label>
                <div className="relative">
                  <Clock3 size={16} className="absolute left-3 top-3 text-slate-400" />
                  <input type="time" value={item.startTime || ""} onChange={(e) => handleChange(index, "startTime", e.target.value)} className={`${inputClass} pl-9`} />
                </div>
              </div>

              <div>
                <label className={labelClass}>End Time</label>
                <div className="relative">
                  <Clock3 size={16} className="absolute left-3 top-3 text-slate-400" />
                  <input type="time" value={item.endTime || ""} onChange={(e) => handleChange(index, "endTime", e.target.value)} className={`${inputClass} pl-9`} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Button */}
      <button
        type="button"
        onClick={addSlot}
        className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-sm"
      >
        <Plus size={20} />
        Add Availability
      </button>

      {/* Weekly Preview (Dark Mode Card) */}
      <div className="bg-slate-900 rounded-2xl p-6 text-white">
        <h3 className="font-bold text-lg mb-4">Weekly Schedule</h3>
        <div className="space-y-2">
          {tutor?.availability?.length > 0 ? (
            tutor.availability.map((slot, index) => (
              <div key={index} className="flex justify-between items-center bg-white/5 px-4 py-3 rounded-xl border border-white/5">
                <span className="font-medium capitalize text-sm">{slot.day}</span>
                <span className="text-sm text-slate-400 font-mono">
                  {slot.startTime || "--:--"} — {slot.endTime || "--:--"}
                </span>
              </div>
            ))
          ) : (
            <p className="text-slate-500 text-sm italic">No slots added yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}