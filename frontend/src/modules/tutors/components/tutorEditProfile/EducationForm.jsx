import { GraduationCap, School, Trash2, Plus, Calendar, BookOpen, Sparkles } from "lucide-react";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-base font-normal text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

const labelClass =
  "mb-2 block text-sm font-semibold text-slate-700 tracking-tight";

const EDUCATION_LEVELS = [
  { value: "UG", label: "Undergraduate (UG / Bachelor's)" },
  { value: "PG", label: "Postgraduate (PG / Master's)" },
  { value: "PhD", label: "Doctorate (PhD / Research)" },
  { value: "12th", label: "Class 12th / High School" },
  { value: "10th", label: "Class 10th / Secondary School" },
  { value: "Diploma", label: "Diploma / Polytechnic" },
  { value: "Certification", label: "Professional Certification" },
];

export default function EducationForm({ tutor, setTutor }) {
  const handleChange = (index, field, value) => {
    setTutor((prev) => {
      const updated = [...(prev?.education || [])];
      updated[index] = { ...(updated[index] || {}), [field]: value };
      return { ...prev, education: updated };
    });
  };

  const addEducation = () => {
    setTutor((prev) => ({
      ...prev,
      education: [
        ...(prev?.education || []),
        { degree: "", institution: "", specialization: "", type: "UG", startYear: "", endYear: "" },
      ],
    }));
  };

  const removeEducation = (index) => {
    setTutor((prev) => ({
      ...prev,
      education: (prev?.education || []).filter((_, i) => i !== index),
    }));
  };

  const educationList = tutor?.education || [];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* SECTION HEADER */}
      <div className="pb-2 border-b border-slate-100">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Academic Education & Degrees
          </h2>
          <p className="text-sm sm:text-base font-normal text-slate-500 mt-1">
            Display your educational credentials to build academic trust with parents and students
          </p>
        </div>
      </div>

      {/* EDUCATION LIST */}
      <div className="space-y-5">
        {educationList.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white p-10 text-center space-y-4">
            <div className="mx-auto h-16 w-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <GraduationCap size={32} />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">No Education Details Added Yet</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto mt-1">
                Tutors who list their university degrees and high school marks receive up to 3x more parent inquiries.
              </p>
            </div>
            <button
              type="button"
              onClick={addEducation}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-slate-800 transition-colors"
            >
              <Plus size={18} />
              Add First Qualification
            </button>
          </div>
        ) : (
          educationList.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-xs relative transition-all"
            >
              {/* Card Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                    <GraduationCap size={22} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {item.degree ? item.degree : `Qualification #${index + 1}`}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {item.institution ? item.institution : "Academic Institution"}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => removeEducation(index)}
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                  title="Remove Qualification"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              {/* Form Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Degree / Course Title</label>
                  <input
                    type="text"
                    placeholder="e.g. B.Tech in Computer Science / B.Sc Physics"
                    value={item.degree || ""}
                    onChange={(e) => handleChange(index, "degree", e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>College / University / School</label>
                  <input
                    type="text"
                    placeholder="e.g. University of Delhi / IIT Bombay"
                    value={item.institution || ""}
                    onChange={(e) => handleChange(index, "institution", e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Specialization / Stream</label>
                  <input
                    type="text"
                    placeholder="e.g. Mathematics, Theoretical Physics"
                    value={item.specialization || ""}
                    onChange={(e) => handleChange(index, "specialization", e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Education Level</label>
                  <select
                    value={item.type || "UG"}
                    onChange={(e) => handleChange(index, "type", e.target.value)}
                    className={inputClass}
                  >
                    {EDUCATION_LEVELS.map((lvl) => (
                      <option key={lvl.value} value={lvl.value}>
                        {lvl.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Start Year</label>
                  <input
                    type="number"
                    min="1970"
                    max="2030"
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
                    min="1970"
                    max="2035"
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
      {educationList.length > 0 && (
        <button
          type="button"
          onClick={addEducation}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-xs hover:bg-slate-800 transition-colors"
        >
          <Plus size={18} />
          Add Another Qualification
        </button>
      )}
    </div>
  );
}