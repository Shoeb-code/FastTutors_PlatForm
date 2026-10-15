import { Briefcase, Plus, Trash2, Calendar, Building, Sparkles } from "lucide-react";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-base font-normal text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 disabled:bg-slate-100/70 disabled:text-slate-400 disabled:cursor-not-allowed";

const labelClass =
  "mb-2 block text-sm font-semibold text-slate-700 tracking-tight";

export default function WorkExperienceForm({ tutor, setTutor }) {
  const handleChange = (index, field, value) => {
    setTutor((prev) => {
      const updated = [...(prev?.workExperience || [])];
      updated[index] = { ...(updated[index] || {}), [field]: value };
      if (field === "currentlyWorking" && value) {
        updated[index].endDate = "";
      }
      return { ...prev, workExperience: updated };
    });
  };

  const addExperience = () => {
    setTutor((prev) => ({
      ...prev,
      workExperience: [
        ...(prev?.workExperience || []),
        {
          organization: "",
          role: "",
          startDate: "",
          endDate: "",
          currentlyWorking: false,
        },
      ],
    }));
  };

  const removeExperience = (index) => {
    setTutor((prev) => ({
      ...prev,
      workExperience: (prev?.workExperience || []).filter((_, i) => i !== index),
    }));
  };

  const experienceList = tutor?.workExperience || [];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* SECTION HEADER */}
      <div className="pb-2 border-b border-slate-100">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Teaching & Work Experience
          </h2>
          <p className="text-sm sm:text-base font-normal text-slate-500 mt-1">
            Highlight schools, academies, institutes, or tutoring companies you have collaborated with
          </p>
        </div>
      </div>

      {/* EXPERIENCE LIST */}
      <div className="space-y-5">
        {experienceList.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white p-10 text-center space-y-4">
            <div className="mx-auto h-16 w-16 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Briefcase size={32} />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">No Work Experience Listed</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto mt-1">
                Whether you worked in a reputed school, coaching institute, or as an independent tutor, listing your experience builds tremendous trust.
              </p>
            </div>
            <button
              type="button"
              onClick={addExperience}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-slate-800 transition-colors"
            >
              <Plus size={18} />
              Add Work Experience
            </button>
          </div>
        ) : (
          experienceList.map((item, index) => {
            const startDateStr = item.startDate 
              ? new Date(item.startDate).toISOString().split("T")[0] 
              : "";
            const endDateStr = item.endDate 
              ? new Date(item.endDate).toISOString().split("T")[0] 
              : "";

            return (
              <div
                key={index}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-xs relative"
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 border border-amber-100">
                      <Briefcase size={22} />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {item.role ? item.role : `Experience #${index + 1}`}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {item.organization ? item.organization : "School / Organization"}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeExperience(index)}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                    title="Remove Experience"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                {/* Form Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Organization / School / Institute</label>
                    <input
                      type="text"
                      placeholder="e.g. Delhi Public School / FIITJEE / Private Practice"
                      value={item.organization || ""}
                      onChange={(e) => handleChange(index, "organization", e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Role / Designation</label>
                    <input
                      type="text"
                      placeholder="e.g. Senior Faculty - Mathematics / Private Home Tutor"
                      value={item.role || ""}
                      onChange={(e) => handleChange(index, "role", e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Start Date</label>
                    <input
                      type="date"
                      value={startDateStr}
                      onChange={(e) => handleChange(index, "startDate", e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className={labelClass}>End Date</label>
                      {item.currentlyWorking && (
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                          Currently Active
                        </span>
                      )}
                    </div>
                    <input
                      type="date"
                      disabled={item.currentlyWorking}
                      value={item.currentlyWorking ? "" : endDateStr}
                      onChange={(e) => handleChange(index, "endDate", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Currently Working Toggle */}
                <label className="mt-5 flex items-center gap-3 p-3.5 bg-slate-50/80 border border-slate-200/80 rounded-xl cursor-pointer hover:bg-slate-100/60 transition-colors">
                  <input
                    type="checkbox"
                    checked={item.currentlyWorking || false}
                    onChange={(e) => handleChange(index, "currentlyWorking", e.target.checked)}
                    className="w-5 h-5 accent-slate-900 rounded border-slate-300 cursor-pointer"
                  />
                  <span className="text-sm font-medium text-slate-700">
                    I currently teach or work in this role
                  </span>
                </label>
              </div>
            );
          })
        )}
      </div>

      {/* ADD BUTTON */}
      {experienceList.length > 0 && (
        <button
          type="button"
          onClick={addExperience}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-xs hover:bg-slate-800 transition-colors"
        >
          <Plus size={18} />
          Add Another Experience
        </button>
      )}
    </div>
  );
}