// src/modules/tutors/components/tutorDashboard/TutorTeachingProfile.jsx

import { Briefcase, Laptop, GraduationCap, IndianRupee, BookOpen, CheckCircle, MapPin } from "lucide-react";

export default function TutorTeachingProfile({ tutor = {} }) {
  const subjects = tutor?.subjects || [];
  const teachingModes = tutor?.teachingModes || [];
  const hourlyRate = tutor?.pricing?.hourlyRate;
  const monthlyRate = tutor?.pricing?.monthlyRate;
  const freeDemo = Boolean(tutor?.pricing?.freeDemoClass);
  const servicedLocalities = tutor?.location?.servicedLocalities || [];

  const coreStrengths = [
    "Concept Clarity & Fundamentals",
    "Targeted Exam Preparation",
    "Interactive Doubt Resolution",
    "Customized Learning Pace"
  ];

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white shadow-2xs overflow-hidden">
      {/* HEADER */}
      <div className="border-b border-slate-100 px-6 py-5 bg-slate-50/40">
        <h2 className="text-lg font-bold text-slate-900 tracking-tight">
          Teaching Profile
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Pricing, subjects, pedagogical focus and delivery modes
        </p>
      </div>

      <div className="p-6 space-y-6">
        {/* KPI METRIC STRIP (Tuition Economics) */}
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
            Pricing & Availability
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {/* Hourly Rate */}
            <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                Hourly Fee
              </span>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-lg sm:text-xl font-bold text-slate-900">
                  {hourlyRate > 0 ? `₹${hourlyRate}` : "Negotiable"}
                </span>
                {hourlyRate > 0 && <span className="text-xs text-slate-400">/ hr</span>}
              </div>
            </div>

            {/* Monthly Rate */}
            <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                Monthly Fee
              </span>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-lg sm:text-xl font-bold text-slate-900">
                  {monthlyRate > 0 ? `₹${monthlyRate}` : "On Request"}
                </span>
                {monthlyRate > 0 && <span className="text-xs text-slate-400">/ mo</span>}
              </div>
            </div>

            {/* Demo Class */}
            <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                Free Demo
              </span>
              <div className="mt-1.5">
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-md text-xs font-bold ${
                    freeDemo
                      ? "bg-blue-50 text-blue-700 border border-blue-200"
                      : "bg-slate-100 text-slate-600 border border-slate-200"
                  }`}
                >
                  {freeDemo ? "Available" : "Not Offered"}
                </span>
              </div>
            </div>

            {/* Experience */}
            <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                Experience
              </span>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-lg sm:text-xl font-bold text-slate-900">
                  {tutor.experience || 0}
                </span>
                <span className="text-xs text-slate-400">Years</span>
              </div>
            </div>
          </div>
        </div>

        {/* TEACHING MODES */}
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
            Teaching Modes
          </span>
          <div className="flex flex-wrap gap-2">
            {teachingModes.length > 0 ? (
              teachingModes.map((mode) => (
                <div
                  key={mode}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/60 text-xs font-semibold text-slate-800"
                >
                  <Laptop size={14} className="text-indigo-600" />
                  <span>{mode}</span>
                </div>
              ))
            ) : (
              <span className="text-xs text-slate-400 italic">Online & Offline available</span>
            )}
          </div>
        </div>

        {/* SUBJECTS TAUGHT */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Subjects Offered ({subjects.length})
            </span>
          </div>

          {subjects.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {subjects.map((subj) => (
                <span
                  key={subj}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-indigo-100 bg-indigo-50/50 text-indigo-950 text-xs font-semibold hover:border-indigo-200 transition-colors"
                >
                  <BookOpen size={13} className="text-indigo-600" />
                  {subj}
                </span>
              ))}
            </div>
          ) : (
            <div className="p-4 rounded-xl border border-dashed border-slate-200 text-center">
              <p className="text-xs text-slate-400">No subjects configured yet.</p>
            </div>
          )}
        </div>

        {/* SERVICED LOCALITIES (IF OFFLINE) */}
        {servicedLocalities.length > 0 && (
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
              Service Areas
            </span>
            <div className="flex flex-wrap gap-1.5">
              {servicedLocalities.map((loc, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-600"
                >
                  <MapPin size={11} className="text-slate-400" />
                  {loc}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* TEACHING STRENGTHS */}
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
            Teaching Approach & Strengths
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {coreStrengths.map((strength) => (
              <div
                key={strength}
                className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200/80 bg-white text-xs font-medium text-slate-700"
              >
                <CheckCircle size={15} className="text-blue-600 shrink-0" />
                <span>{strength}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}