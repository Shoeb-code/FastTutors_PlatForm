import { useState } from "react";
import { BookOpen, Briefcase, GraduationCap, Plus, X, Laptop, Home, RefreshCw, CheckCircle2 } from "lucide-react";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-base font-normal text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

const labelClass =
  "mb-2 block text-sm font-semibold text-slate-700 tracking-tight";

const POPULAR_SUBJECTS = [
  "Mathematics", "Physics", "Chemistry", "Biology", "English", "Science", "Computer Science", 
  "Economics", "Accountancy", "Business Studies", "Social Studies", "Hindi"
];

const POPULAR_CLASSES = [
  "Class 1-5 (Primary)", "Class 6-8 (Middle)", "Class 9-10 (Secondary)", "Class 11-12 (Higher Secondary)", 
  "IIT-JEE Foundation", "NEET Medical Prep", "Undergraduate / College", "Adult Learner"
];

const POPULAR_EXPERTISE = [
  "CBSE Board", "ICSE / ISC", "State Board", "IB / Cambridge (IGCSE)", 
  "Concept Building", "Board Exam Prep", "Olympiad Coaching", "Doubt Clearing & Revisions"
];

export default function TeachingInfoForm({ tutor, setTutor }) {
  const [subjectInput, setSubjectInput] = useState("");
  const [classInput, setClassInput] = useState("");
  const [expertiseInput, setExpertiseInput] = useState("");

  const handleChange = (field, value) => {
    setTutor((prev) => ({ ...prev, [field]: value }));
  };

  const addItem = (field, value, setter) => {
    const trimmed = (value || "").trim();
    if (!trimmed) return;
    const current = tutor?.[field] || [];
    if (current.some((item) => item.toLowerCase() === trimmed.toLowerCase())) {
      if (setter) setter("");
      return;
    }
    setTutor((prev) => ({
      ...prev,
      [field]: [...current, trimmed],
    }));
    if (setter) setter("");
  };

  const removeItem = (field, value) => {
    setTutor((prev) => ({
      ...prev,
      [field]: (prev?.[field] || []).filter((item) => item !== value),
    }));
  };

  const toggleMode = (mode) => {
    const current = tutor?.teachingModes || [];
    const exists = current.includes(mode);
    setTutor((prev) => ({
      ...prev,
      teachingModes: exists
        ? current.filter((item) => item !== mode)
        : [...current, mode],
    }));
  };

  const teachingModesConfig = [
    {
      id: "online",
      title: "Online Tutoring",
      desc: "Live 1-on-1 sessions via Zoom, Google Meet, or digital whiteboard",
      icon: Laptop,
      badge: "Remote / Flexible",
    },
    {
      id: "offline",
      title: "In-Person / Offline",
      desc: "At student's home or tutor's private coaching center",
      icon: Home,
      badge: "Local / Face-to-Face",
    },
    {
      id: "hybrid",
      title: "Hybrid Model",
      desc: "Combination of online classes with weekly offline revision tests",
      icon: RefreshCw,
      badge: "Highest Demand",
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* SECTION HEADER */}
      <div className="pb-2 border-b border-slate-100">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Teaching Information & Expertise
          </h2>
          <p className="text-sm sm:text-base font-normal text-slate-500 mt-1">
            Specify the subjects you specialize in, target student grade levels, and modes of instruction
          </p>
        </div>
      </div>

      {/* TEACHING EXPERIENCE CARD */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-cyan-50 text-cyan-600 border border-cyan-100">
            <Briefcase size={22} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Years of Teaching Experience
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Total number of years spent teaching students professionally or privately
            </p>
          </div>
        </div>

        <div className="max-w-md">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleChange("experience", Math.max(0, (Number(tutor?.experience) || 0) - 1))}
              className="h-12 w-12 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold text-lg flex items-center justify-center transition-colors"
            >
              -
            </button>
            <input
              type="number"
              min="0"
              max="50"
              value={tutor?.experience !== undefined ? tutor.experience : ""}
              onChange={(e) => handleChange("experience", e.target.value === "" ? "" : Math.max(0, Number(e.target.value)))}
              className="w-24 text-center rounded-xl border border-slate-200 bg-slate-50/60 py-3 text-lg font-bold text-slate-900 outline-none focus:bg-white focus:border-indigo-500"
              placeholder="0"
            />
            <button
              type="button"
              onClick={() => handleChange("experience", (Number(tutor?.experience) || 0) + 1)}
              className="h-12 w-12 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold text-lg flex items-center justify-center transition-colors"
            >
              +
            </button>
            <span className="text-sm font-semibold text-slate-600">Years of Experience</span>
          </div>

          <div className="flex gap-2 mt-3">
            {[1, 3, 5, 8, 10].map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => handleChange("experience", yr)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-all ${
                  Number(tutor?.experience) === yr
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                }`}
              >
                {yr} {yr === 1 ? "yr" : "yrs"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* TEACHING MODES */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600 border border-purple-100">
            <Laptop size={22} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Delivery Modes
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Select one or multiple formats in which you are available to teach
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {teachingModesConfig.map((mode) => {
            const Icon = mode.icon;
            const active = (tutor?.teachingModes || []).includes(mode.id);

            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => toggleMode(mode.id)}
                className={`relative flex flex-col justify-between p-5 rounded-2xl border text-left transition-all ${
                  active
                    ? "border-slate-900 bg-slate-900 text-white shadow-md ring-2 ring-slate-900/10"
                    : "border-slate-200 bg-slate-50/50 hover:bg-white hover:border-slate-300 text-slate-800"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`p-2.5 rounded-xl ${
                        active ? "bg-white/10 text-white" : "bg-purple-50 text-purple-600"
                      }`}
                    >
                      <Icon size={22} />
                    </div>
                    {active ? (
                      <CheckCircle2 size={20} className="text-emerald-400" />
                    ) : (
                      <span className="h-5 w-5 rounded-full border-2 border-slate-300" />
                    )}
                  </div>
                  <h4 className="font-bold text-base mb-1">{mode.title}</h4>
                  <p className={`text-xs leading-relaxed ${active ? "text-slate-300" : "text-slate-500"}`}>
                    {mode.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200/20">
                  <span
                    className={`inline-block text-[11px] font-semibold px-2.5 py-1 rounded-md ${
                      active ? "bg-white/20 text-white" : "bg-slate-200/60 text-slate-600"
                    }`}
                  >
                    {mode.badge}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* SUBJECTS OFFERED */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
            <BookOpen size={22} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Subjects Offered
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Add the specific subjects you teach. These are used directly to match parent search queries.
            </p>
          </div>
        </div>

        <div className="flex gap-2.5">
          <input
            type="text"
            placeholder="Type a subject name (e.g. Mathematics, Organic Chemistry)..."
            value={subjectInput}
            onChange={(e) => setSubjectInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addItem("subjects", subjectInput, setSubjectInput))}
            className={inputClass}
          />
          <button
            type="button"
            onClick={() => addItem("subjects", subjectInput, setSubjectInput)}
            className="flex items-center justify-center px-5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors shrink-0 shadow-xs text-sm font-semibold"
          >
            <Plus size={18} className="mr-1" /> Add
          </button>
        </div>

        {/* Quick Add Pills */}
        <div className="mt-4 pt-3 border-t border-slate-100">
          <p className="text-xs font-semibold text-slate-500 mb-2">Popular Subjects:</p>
          <div className="flex flex-wrap gap-1.5">
            {POPULAR_SUBJECTS.map((subj) => {
              const alreadyAdded = (tutor?.subjects || []).some((s) => s.toLowerCase() === subj.toLowerCase());
              return (
                <button
                  key={subj}
                  type="button"
                  disabled={alreadyAdded}
                  onClick={() => addItem("subjects", subj, null)}
                  className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                    alreadyAdded
                      ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-60"
                      : "bg-blue-50/60 hover:bg-blue-100 text-blue-700 border-blue-200/80 cursor-pointer"
                  }`}
                >
                  {alreadyAdded ? "✓ " : "+ "}{subj}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Badges */}
        <div className="mt-4 flex flex-wrap gap-2">
          {(tutor?.subjects || []).length > 0 ? (
            tutor.subjects.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-sm font-medium text-blue-900 animate-in zoom-in-95 duration-150"
              >
                {item}
                <button
                  type="button"
                  onClick={() => removeItem("subjects", item)}
                  className="text-blue-400 hover:text-red-600 transition-colors p-0.5 rounded-full hover:bg-white"
                >
                  <X size={14} />
                </button>
              </span>
            ))
          ) : (
            <p className="text-sm text-slate-400 italic">No subjects added yet. Add at least one subject.</p>
          )}
        </div>
      </div>

      {/* TARGET CLASSES / GRADES */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
            <GraduationCap size={22} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Target Classes & Grade Levels
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Specify the education tiers and grade brackets you feel most comfortable coaching
            </p>
          </div>
        </div>

        <div className="flex gap-2.5">
          <input
            type="text"
            placeholder="Type a class or grade (e.g. Class 10, Grade 12, JEE Prep)..."
            value={classInput}
            onChange={(e) => setClassInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addItem("classes", classInput, setClassInput))}
            className={inputClass}
          />
          <button
            type="button"
            onClick={() => addItem("classes", classInput, setClassInput)}
            className="flex items-center justify-center px-5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors shrink-0 shadow-xs text-sm font-semibold"
          >
            <Plus size={18} className="mr-1" /> Add
          </button>
        </div>

        {/* Quick Add Pills */}
        <div className="mt-4 pt-3 border-t border-slate-100">
          <p className="text-xs font-semibold text-slate-500 mb-2">Suggested Grades:</p>
          <div className="flex flex-wrap gap-1.5">
            {POPULAR_CLASSES.map((cls) => {
              const alreadyAdded = (tutor?.classes || []).some((c) => c.toLowerCase() === cls.toLowerCase());
              return (
                <button
                  key={cls}
                  type="button"
                  disabled={alreadyAdded}
                  onClick={() => addItem("classes", cls, null)}
                  className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                    alreadyAdded
                      ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-60"
                      : "bg-emerald-50/60 hover:bg-emerald-100 text-emerald-800 border-emerald-200/80 cursor-pointer"
                  }`}
                >
                  {alreadyAdded ? "✓ " : "+ "}{cls}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Badges */}
        <div className="mt-4 flex flex-wrap gap-2">
          {(tutor?.classes || []).length > 0 ? (
            tutor.classes.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-sm font-medium text-emerald-950 animate-in zoom-in-95 duration-150"
              >
                {item}
                <button
                  type="button"
                  onClick={() => removeItem("classes", item)}
                  className="text-emerald-500 hover:text-red-600 transition-colors p-0.5 rounded-full hover:bg-white"
                >
                  <X size={14} />
                </button>
              </span>
            ))
          ) : (
            <p className="text-sm text-slate-400 italic">No classes added yet.</p>
          )}
        </div>
      </div>

      {/* AREAS OF EXPERTISE */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 border border-amber-100">
            <Briefcase size={22} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Areas of Specialization & Boards
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Curriculum boards, competitive examination coaching, or unique tutoring methods
            </p>
          </div>
        </div>

        <div className="flex gap-2.5">
          <input
            type="text"
            placeholder="Type an area of expertise (e.g. CBSE Board, Olympiad, Spoken English)..."
            value={expertiseInput}
            onChange={(e) => setExpertiseInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addItem("expertise", expertiseInput, setExpertiseInput))}
            className={inputClass}
          />
          <button
            type="button"
            onClick={() => addItem("expertise", expertiseInput, setExpertiseInput)}
            className="flex items-center justify-center px-5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors shrink-0 shadow-xs text-sm font-semibold"
          >
            <Plus size={18} className="mr-1" /> Add
          </button>
        </div>

        {/* Quick Add Pills */}
        <div className="mt-4 pt-3 border-t border-slate-100">
          <p className="text-xs font-semibold text-slate-500 mb-2">Suggested Specializations:</p>
          <div className="flex flex-wrap gap-1.5">
            {POPULAR_EXPERTISE.map((exp) => {
              const alreadyAdded = (tutor?.expertise || []).some((e) => e.toLowerCase() === exp.toLowerCase());
              return (
                <button
                  key={exp}
                  type="button"
                  disabled={alreadyAdded}
                  onClick={() => addItem("expertise", exp, null)}
                  className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                    alreadyAdded
                      ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-60"
                      : "bg-amber-50/60 hover:bg-amber-100 text-amber-800 border-amber-200/80 cursor-pointer"
                  }`}
                >
                  {alreadyAdded ? "✓ " : "+ "}{exp}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Badges */}
        <div className="mt-4 flex flex-wrap gap-2">
          {(tutor?.expertise || []).length > 0 ? (
            tutor.expertise.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-sm font-medium text-amber-950 animate-in zoom-in-95 duration-150"
              >
                {item}
                <button
                  type="button"
                  onClick={() => removeItem("expertise", item)}
                  className="text-amber-500 hover:text-red-600 transition-colors p-0.5 rounded-full hover:bg-white"
                >
                  <X size={14} />
                </button>
              </span>
            ))
          ) : (
            <p className="text-sm text-slate-400 italic">No specializations added yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}