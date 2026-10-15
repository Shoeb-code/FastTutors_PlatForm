// src/modules/tutors/components/tutorDashboard/TutorWorkExperience.jsx

import { Briefcase, CalendarDays, Building2 } from "lucide-react";

export default function TutorWorkExperience({ tutor = {} }) {
  const experiences = tutor?.workExperience || [];

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white shadow-2xs overflow-hidden">
      {/* HEADER */}
      <div className="border-b border-slate-100 px-6 py-5 bg-slate-50/40">
        <h2 className="text-lg font-bold text-slate-900 tracking-tight">
          Work Experience
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Teaching history, academic roles and institutional experience
        </p>
      </div>

      <div className="p-6">
        {experiences.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-500 mb-3">
              <Briefcase size={20} />
            </div>
            <p className="text-sm font-semibold text-slate-800">No work experience listed</p>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              No previous appointments or tutoring positions recorded.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {experiences.map((item, index) => {
              const startFormatted = item.startDate ? new Date(item.startDate).toLocaleDateString("en-US", { month: "short", year: "numeric" }) : "N/A";
              const endFormatted = item.currentlyWorking
                ? "Present"
                : item.endDate
                ? new Date(item.endDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })
                : "N/A";

              return (
                <div
                  key={item._id || index}
                  className="rounded-xl border border-slate-200/80 bg-white p-4 hover:border-slate-300 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600 shrink-0">
                        <Briefcase size={16} />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">
                          {item.role || "Educator"}
                        </h3>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                          <Building2 size={12} className="text-slate-400" />
                          <span>{item.organization || "Independent Practice"}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-auto">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200">
                        <CalendarDays size={12} className="text-slate-400" />
                        {startFormatted} – {endFormatted}
                      </span>
                      {item.currentlyWorking && (
                        <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                          Current
                        </span>
                      )}
                    </div>
                  </div>

                  {item.description && (
                    <p className="mt-3 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {item.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}