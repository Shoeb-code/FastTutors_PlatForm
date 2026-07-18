// src/modules/tutors/components/TutorTeachingProfile.jsx

import { BookOpen, Briefcase, Laptop, GraduationCap, Sparkles, DollarSign } from "lucide-react";

export default function TutorTeachingProfile({ tutor = {} }) {
  const strengths = ["Personalized Learning", "Exam Preparation", "Doubt Solving", "Concept Clarity"];

  // Helper to ensure safe access to nested data
  const details = [
    { label: "Experience", value: tutor.experience || "N/A", icon: Briefcase },
    { label: "Teaching Mode", value: tutor?.teachingModes?.join(", ") || "Online", icon: Laptop },
    { label: "Qualification", value: tutor.education?.[0]?.degree || "N/A", icon: GraduationCap },
    { label: "Hourly Fee", value: `₹${tutor?.pricing?.hourlyRate || 0}/hr`, icon: DollarSign },
  ];

  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-xs">
      {/* HEADER */}
      <div className="border-b border-slate-100 px-6 py-5">
        <h2 className="text-lg font-black text-slate-900 tracking-tight">Teaching Profile</h2>
        <p className="text-xs font-medium text-slate-400 mt-0.5">Professional expertise and credentials</p>
      </div>

      <div className="p-6 space-y-8">
        {/* DETAILS GRID */}
        <div>
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-4">Credentials</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {details.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="p-3 rounded-lg border border-slate-100 bg-white">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-1.5 rounded-md bg-slate-50 text-slate-500">
                      <Icon size={14} />
                    </div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                      {item.label}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-900 truncate">
                    {item.value}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* SUBJECTS */}
        <div>
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Subjects Taught</h3>
          <div className="flex flex-wrap gap-2">
            {tutor.subjects?.length > 0 ? (
              tutor.subjects.map((subject) => (
                <span
                  key={subject}
                  className="px-3 py-1 rounded-full border border-slate-100 bg-slate-50 text-xs font-semibold text-slate-700"
                >
                  {subject}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400">No subjects listed</span>
            )}
          </div>
        </div>

        {/* STRENGTHS */}
        <div>
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Teaching Strengths</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {strengths.map((strength) => (
              <div
                key={strength}
                className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-100 bg-slate-50 text-xs font-semibold text-slate-600"
              >
                <div className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                {strength}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}