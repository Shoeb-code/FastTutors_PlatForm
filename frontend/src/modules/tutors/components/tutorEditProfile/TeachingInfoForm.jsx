import { useState } from "react";
import { BookOpen, Briefcase, GraduationCap, Plus, X, Laptop } from "lucide-react";

// Standard input & label classes (16px text size, balanced borders)
const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-base font-normal text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-slate-400 focus:ring-4 focus:ring-slate-900/5";

const labelClass =
  "mb-2 block text-base font-medium text-slate-700 tracking-tight";

export default function TeachingInfoForm({ tutor, setTutor }) {
  const [subjectInput, setSubjectInput] = useState("");
  const [classInput, setClassInput] = useState("");
  const [expertiseInput, setExpertiseInput] = useState("");

  const teachingModeOptions = ["online", "offline", "hybrid"];

  const handleChange = (field, value) => {
    setTutor((prev) => ({ ...prev, [field]: value }));
  };

  const addItem = (field, value, setter) => {
    const trimmed = value.trim();
    if (!trimmed || tutor?.[field]?.includes(trimmed)) return;
    setTutor((prev) => ({
      ...prev,
      [field]: [...(prev[field] || []), trimmed],
    }));
    setter("");
  };

  const removeItem = (field, value) => {
    setTutor((prev) => ({
      ...prev,
      [field]: (prev[field] || []).filter((item) => item !== value),
    }));
  };

  const toggleMode = (mode) => {
    const exists = tutor?.teachingModes?.includes(mode);
    setTutor((prev) => ({
      ...prev,
      teachingModes: exists
        ? (prev.teachingModes || []).filter((item) => item !== mode)
        : [...(prev.teachingModes || []), mode],
    }));
  };

  const sections = [
    {
      title: "Subjects Offered",
      field: "subjects",
      input: subjectInput,
      setter: setSubjectInput,
      placeholder: "e.g. Mathematics, Physics, Chemistry",
      icon: BookOpen,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
      borderColor: "border-blue-100",
    },
    {
      title: "Target Classes / Grades",
      field: "classes",
      input: classInput,
      setter: setClassInput,
      placeholder: "e.g. Class 10, Grade 12, University Level",
      icon: GraduationCap,
      bgColor: "bg-emerald-50",
      iconColor: "text-emerald-600",
      borderColor: "border-emerald-100",
    },
    {
      title: "Areas of Expertise",
      field: "expertise",
      input: expertiseInput,
      setter: setExpertiseInput,
      placeholder: "e.g. JEE Prep, AP Physics, Exam Coaching",
      icon: Briefcase,
      bgColor: "bg-amber-50",
      iconColor: "text-amber-600",
      borderColor: "border-amber-100",
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* SECTION HEADER */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
          Teaching Information
        </h2>
        <p className="text-base font-normal text-slate-500 mt-0.5">
          Define your subject expertise, modes of teaching, and targeted grades
        </p>
      </div>

      {/* EXPERIENCE & MODES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Experience */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-cyan-50 text-cyan-600 border border-cyan-100">
              <Briefcase size={20} />
            </div>
            <h3 className="text-base font-semibold text-slate-900">
              Years of Experience
            </h3>
          </div>
          <div>
            <label className={labelClass}>Teaching Experience (Years)</label>
            <input
              type="number"
              min="0"
              value={tutor?.experience || ""}
              onChange={(e) =>
                handleChange("experience", Number(e.target.value))
              }
              className={inputClass}
              placeholder="e.g. 5"
            />
          </div>
        </div>

        {/* Teaching Modes */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600 border border-purple-100">
              <Laptop size={20} />
            </div>
            <h3 className="text-base font-semibold text-slate-900">
              Teaching Modes
            </h3>
          </div>
          <div>
            <label className={labelClass}>Select Available Modes</label>
            <div className="flex gap-2">
              {teachingModeOptions.map((mode) => {
                const active = tutor?.teachingModes?.includes(mode);
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => toggleMode(mode)}
                    className={`flex-1 rounded-xl py-3 text-base font-medium capitalize transition-all border ${
                      active
                        ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* DYNAMIC SECTIONS (Subjects, Classes, Expertise) */}
      {sections.map((section) => {
        const Icon = section.icon;
        return (
          <div
            key={section.field}
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs"
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className={`p-2.5 rounded-xl border ${section.bgColor} ${section.iconColor} ${section.borderColor}`}
              >
                <Icon size={20} />
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                {section.title}
              </h3>
            </div>

            <div className="flex gap-3">
              <input
                type="text"
                placeholder={section.placeholder}
                value={section.input}
                onChange={(e) => section.setter(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" &&
                  (e.preventDefault(),
                  addItem(section.field, section.input, section.setter))
                }
                className={inputClass}
              />
              <button
                type="button"
                onClick={() =>
                  addItem(section.field, section.input, section.setter)
                }
                className="flex items-center justify-center px-5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors shrink-0 shadow-xs"
              >
                <Plus size={20} />
              </button>
            </div>

            {/* BADGES LIST */}
            <div className="mt-4 flex flex-wrap gap-2">
              {(tutor?.[section.field] || []).length > 0 ? (
                (tutor?.[section.field] || []).map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/60 px-4 py-2 text-base font-normal text-indigo-900"
                  >
                    {item}
                    <button
                      type="button"
                      onClick={() => removeItem(section.field, item)}
                      className="text-slate-400 hover:text-red-600 transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </span>
                ))
              ) : (
                <p className="text-base font-normal text-slate-400">
                  No {section.field} added yet.
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}