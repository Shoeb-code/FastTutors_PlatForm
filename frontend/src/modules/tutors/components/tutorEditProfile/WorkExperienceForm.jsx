import { Briefcase, Plus, Trash2 } from "lucide-react";

// Standard input & label classes (16px text size, balanced borders)
const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-base font-normal text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-slate-400 focus:ring-4 focus:ring-slate-900/5 disabled:bg-slate-100/70 disabled:text-slate-400 disabled:cursor-not-allowed";

const labelClass =
  "mb-2 block text-base font-medium text-slate-700 tracking-tight";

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
      workExperience: (prev.workExperience || []).filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* SECTION HEADER */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
          Work Experience
        </h2>
        <p className="text-base font-normal text-slate-500 mt-0.5">
          Build trust with students by showcasing your professional history
        </p>
      </div>

      {/* EXPERIENCE LIST */}
      <div className="space-y-6">
        {(!tutor?.workExperience || tutor.workExperience.length === 0) && (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 p-10 text-center text-slate-400 text-base font-normal">
            No work experience added yet.
          </div>
        )}

        {tutor?.workExperience?.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs relative"
          >
            {/* ITEM HEADER */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 border border-amber-100">
                  <Briefcase size={20} />
                </div>
                <h3 className="text-base font-semibold text-slate-900">
                  Experience {index + 1}
                </h3>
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

            {/* FORM GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>Organization / Institution</label>
                <input
                  type="text"
                  placeholder="e.g. Oxford Learning Academy"
                  value={item.organization || ""}
                  onChange={(e) =>
                    handleChange(index, "organization", e.target.value)
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Role / Title</label>
                <input
                  type="text"
                  placeholder="e.g. Senior Mathematics Tutor"
                  value={item.role || ""}
                  onChange={(e) => handleChange(index, "role", e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Start Date</label>
                <input
                  type="date"
                  value={
                    item.startDate
                      ? new Date(item.startDate).toISOString().split("T")[0]
                      : ""
                  }
                  onChange={(e) =>
                    handleChange(index, "startDate", e.target.value)
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>End Date</label>
                <input
                  type="date"
                  disabled={item.currentlyWorking}
                  value={
                    item.endDate
                      ? new Date(item.endDate).toISOString().split("T")[0]
                      : ""
                  }
                  onChange={(e) =>
                    handleChange(index, "endDate", e.target.value)
                  }
                  className={inputClass}
                />
              </div>
            </div>

            {/* CURRENTLY WORKING TOGGLE */}
            <label className="mt-5 flex items-center gap-3 p-3.5 bg-slate-50/80 border border-slate-100 rounded-xl cursor-pointer hover:bg-slate-100/60 transition-colors">
              <input
                type="checkbox"
                checked={item.currentlyWorking || false}
                onChange={(e) =>
                  handleChange(index, "currentlyWorking", e.target.checked)
                }
                className="w-5 h-5 accent-slate-900 rounded border-slate-300 cursor-pointer"
              />
              <span className="text-base font-normal text-slate-700">
                I am currently working in this role
              </span>
            </label>
          </div>
        ))}
      </div>

      {/* ADD BUTTON */}
      <button
        type="button"
        onClick={addExperience}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-base font-medium text-white shadow-xs hover:bg-slate-800 transition-colors"
      >
        <Plus size={20} />
        Add Experience
      </button>
    </div>
  );
}