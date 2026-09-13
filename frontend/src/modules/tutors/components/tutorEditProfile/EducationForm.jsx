import { GraduationCap, School, Trash2, Plus } from "lucide-react";

// Standard input & label styling (16px text size, balanced borders)
const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-base font-normal text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-slate-400 focus:ring-4 focus:ring-slate-900/5";

const labelClass =
  "mb-2 block text-base font-medium text-slate-700 tracking-tight";

export default function EducationForm({ tutor, setTutor }) {
  const handleChange = (index, field, value) => {
    setTutor((prev) => {
      const updated = [...(prev.education || [])];
      updated[index] = { ...(updated[index] || {}), [field]: value };
      return { ...prev, education: updated };
    });
  };

  const addEducation = () => {
    setTutor((prev) => ({
      ...prev,
      education: [
        ...(prev.education || []),
        { degree: "", institution: "", specialization: "", type: "", startYear: "", endYear: "" },
      ],
    }));
  };

  const removeEducation = (index) => {
    setTutor((prev) => ({
      ...prev,
      education: (prev.education || []).filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* SECTION HEADER */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
          Education
        </h2>
        <p className="text-base font-normal text-slate-500 mt-0.5">
          Add your academic qualifications and certifications to build credibility
        </p>
      </div>

      {/* EDUCATION LIST */}
      <div className="space-y-6">
        {tutor?.education?.length === 0 ? (
          <div className="text-center py-10 border-2 border-dashed border-slate-100 rounded-2xl text-slate-400 text-base font-normal">
            No education entries added yet. Click below to add one.
          </div>
        ) : (
          tutor?.education?.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs relative transition-all"
            >
              {/* Card Header & Delete Button */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                    <GraduationCap size={20} />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">
                    Qualification {index + 1}
                  </h3>
                </div>

                {tutor?.education?.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeEducation(index)}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>

              {/* Form Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Degree / Qualification</label>
                  <input
                    type="text"
                    placeholder="e.g. B.Tech / M.Sc / Bachelor of Arts"
                    value={item.degree || ""}
                    onChange={(e) => handleChange(index, "degree", e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Institution / University</label>
                  <input
                    type="text"
                    placeholder="e.g. Stanford University"
                    value={item.institution || ""}
                    onChange={(e) => handleChange(index, "institution", e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Field of Study / Specialization</label>
                  <input
                    type="text"
                    placeholder="e.g. Computer Science & Engineering"
                    value={item.specialization || ""}
                    onChange={(e) => handleChange(index, "specialization", e.target.value)}
                    className={inputClass}
                  />
                </div>

                {/* Education Type Select */}
                <div>
                  <label className={labelClass}>Education Level</label>
                  <div className="relative">
                    <School size={18} className="absolute left-3.5 top-3.5 text-slate-400" />
                    <select
                      value={item.type || ""}
                      onChange={(e) => handleChange(index, "type", e.target.value)}
                      className={`${inputClass} pl-10`}
                    >
                      <option value="">Select Level</option>
                      <option value="10th">10th Standard</option>
                      <option value="12th">12th Standard</option>
                      <option value="Diploma">Diploma</option>
                      <option value="UG">Undergraduate (UG)</option>
                      <option value="PG">Postgraduate (PG)</option>
                      <option value="PhD">Doctorate (PhD)</option>
                      <option value="Certification">Certification</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Start Year</label>
                  <input
                    type="number"
                    placeholder="e.g. 2018"
                    value={item.startYear || ""}
                    onChange={(e) => handleChange(index, "startYear", e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>End Year (or Expected)</label>
                  <input
                    type="number"
                    placeholder="e.g. 2022"
                    value={item.endYear || ""}
                    onChange={(e) => handleChange(index, "endYear", e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ADD BUTTON */}
      <button
        type="button"
        onClick={addEducation}
        className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-base font-medium text-white transition-all hover:bg-slate-800 shadow-xs"
      >
        <Plus size={20} />
        Add Education Entry
      </button>
    </div>
  );
}