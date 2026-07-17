import { Briefcase, Plus, Trash2 } from "lucide-react";

// Standardized UI Classes
const inputClass = "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm lg:text-base text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

const labelClass = "mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-500";

export default function WorkExperienceForm({ tutor, setTutor }) {
  const handleChange = (index, field, value) => {
    setTutor((prev) => {
      const updated = [...(prev.workExperience || [])];
      updated[index] = { ...(updated[index] || {}), [field]: value };
      if (field === "currentlyWorking" && value) updated[index].endDate = "";
      return { ...prev, workExperience: updated };
    });
  };

  const addExperience = () => {
    setTutor((prev) => ({
      ...prev,
      workExperience: [
        ...(prev.workExperience || []),
        { organization: "", role: "", startDate: "", endDate: "", currentlyWorking: false },
      ],
    }));
  };

  const removeExperience = (index) => {
    setTutor((prev) => ({
      ...prev,
      workExperience: (prev.workExperience || []).filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-slate-900">Work Experience</h2>
        <p className="text-sm text-slate-500 mt-1">Build trust by showcasing your professional background.</p>
      </div>

      {/* Experience List */}
      <div className="space-y-4">
        {tutor?.workExperience?.length === 0 && (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 p-8 text-center text-slate-400">
            No work experience added yet.
          </div>
        )}

        {tutor?.workExperience?.map((item, index) => (
          <div key={index} className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-100 shadow-sm relative transition-all hover:shadow-md">
            
            {/* Header / Remove */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-xl"><Briefcase size={20} /></div>
                <h3 className="font-bold text-slate-900 text-sm">Experience {index + 1}</h3>
              </div>
              {tutor.workExperience.length > 0 && (
                <button type="button" onClick={() => removeExperience(index)} className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors">
                  <Trash2 size={18} />
                </button>
              )}
            </div>

            {/* Form Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Organization</label>
                <input type="text" placeholder="e.g. FastTutors" value={item.organization || ""} onChange={(e) => handleChange(index, "organization", e.target.value)} className={inputClass} />
              </div>

              <div>
                <label className={labelClass}>Role</label>
                <input type="text" placeholder="e.g. Mathematics Tutor" value={item.role || ""} onChange={(e) => handleChange(index, "role", e.target.value)} className={inputClass} />
              </div>

              <div>
                <label className={labelClass}>Start Date</label>
                <input type="date" value={item.startDate ? new Date(item.startDate).toISOString().split("T")[0] : ""} onChange={(e) => handleChange(index, "startDate", e.target.value)} className={inputClass} />
              </div>

              <div>
                <label className={labelClass}>End Date</label>
                <input type="date" disabled={item.currentlyWorking} value={item.endDate ? new Date(item.endDate).toISOString().split("T")[0] : ""} onChange={(e) => handleChange(index, "endDate", e.target.value)} className={inputClass} />
              </div>
            </div>

            {/* Currently Working Toggle */}
            <label className="mt-4 flex items-center gap-3 p-3 bg-slate-50 rounded-xl cursor-pointer">
              <input
                type="checkbox"
                checked={item.currentlyWorking || false}
                onChange={(e) => handleChange(index, "currentlyWorking", e.target.checked)}
                className="w-5 h-5 accent-blue-600 rounded border-slate-300"
              />
              <span className="text-sm font-medium text-slate-700">Currently working here</span>
            </label>
          </div>
        ))}
      </div>

      {/* Add Button */}
      <button
        type="button"
        onClick={addExperience}
        className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-sm"
      >
        <Plus size={20} />
        Add Experience
      </button>
    </div>
  );
}