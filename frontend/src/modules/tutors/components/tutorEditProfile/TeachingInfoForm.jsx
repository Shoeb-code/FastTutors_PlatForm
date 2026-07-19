import { useState } from "react";
import { BookOpen, Briefcase, GraduationCap, Plus, X } from "lucide-react";

// Standardized UI Classes
const inputClass = "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm lg:text-base text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";
const labelClass = "mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-500";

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
    setTutor((prev) => ({ ...prev, [field]: [...(prev[field] || []), trimmed] }));
    setter("");
  };

  const removeItem = (field, value) => {
    setTutor((prev) => ({ ...prev, [field]: (prev[field] || []).filter((item) => item !== value) }));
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
    { title: "Subjects", field: "subjects", input: subjectInput, setter: setSubjectInput, placeholder: "e.g. Mathematics", icon: BookOpen },
    { title: "Classes", field: "classes", input: classInput, setter: setClassInput, placeholder: "e.g. Class 10", icon: GraduationCap },
    { title: "Expertise", field: "expertise", input: expertiseInput, setter: setExpertiseInput, placeholder: "e.g. JEE Prep", icon: Briefcase },
  ];

  return (
    <div className="space-y-4 lg:space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="mb-2">
        <h2 className="text-[23px] sm:text-[30px] font-black text-pink-800">Teaching Information</h2>
        <p className="text-sm text-slate-500">Define your expertise and teaching style.</p>
      </div>

      {/* Experience & Modes Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Experience */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-cyan-50 text-cyan-600 rounded-xl"><Briefcase size={20} /></div>
            <h3 className="font-bold text-slate-900 text-sm">Experience (Years)</h3>
          </div>
          <input type="number" min="0" value={tutor?.experience || ""} onChange={(e) => handleChange("experience", Number(e.target.value))} className={inputClass} placeholder="e.g. 3" />
        </div>

        {/* Teaching Modes */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-violet-50 text-violet-600 rounded-xl"><GraduationCap size={20} /></div>
            <h3 className="font-bold text-slate-900 text-sm">Teaching Modes</h3>
          </div>
          <div className="flex gap-2">
            {teachingModeOptions.map((mode) => {
              const active = tutor?.teachingModes?.includes(mode);
              return (
                <button key={mode} type="button" onClick={() => toggleMode(mode)} className={`flex-1 rounded-xl py-2.5 text-xs font-bold capitalize transition-all ${active ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
                  {mode}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dynamic Sections (Subjects, Classes, Expertise) */}
      {sections.map((section) => {
        const Icon = section.icon;
        return (
          <div key={section.field} className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-100 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-xl"><Icon size={20} /></div>
              <div>
                <h3 className="font-bold text-slate-900">{section.title}</h3>
              </div>
            </div>

            <div className="flex gap-2">
              <input type="text" placeholder={section.placeholder} value={section.input} onChange={(e) => section.setter(e.target.value)} className={inputClass} />
              <button type="button" onClick={() => addItem(section.field, section.input, section.setter)} className="bg-slate-900 text-white px-4 rounded-xl font-bold hover:bg-slate-800 transition-colors">
                <Plus size={20} />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {(tutor?.[section.field] || []).map((item) => (
                <span key={item} className="flex items-center gap-2 bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full text-xs font-semibold">
                  {item}
                  <button onClick={() => removeItem(section.field, item)} className="hover:text-red-500"><X size={12} /></button>
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}