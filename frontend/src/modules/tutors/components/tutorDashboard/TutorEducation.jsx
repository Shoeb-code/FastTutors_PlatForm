// src/modules/tutors/components/tutorDashboard/TutorEducation.jsx

import { GraduationCap, CalendarDays, Award, School } from "lucide-react";

export default function TutorEducation({ tutor = {} }) {
  const educationList = tutor?.education || [];

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white shadow-2xs overflow-hidden">
      {/* HEADER */}
      <div className="border-b border-slate-100 px-6 py-5 bg-slate-50/40">
        <h2 className="text-lg font-bold text-slate-900 tracking-tight">
          Education & Degrees
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Academic background, university degrees and certificates
        </p>
      </div>

      <div className="p-6">
        {educationList.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-500 mb-3">
              <GraduationCap size={20} />
            </div>
            <p className="text-sm font-semibold text-slate-800">No education credentials recorded</p>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              No university degrees or certifications on file.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {educationList.map((item, index) => {
              const yearsText = item.startYear
                ? `${item.startYear} – ${item.endYear || "Present"}`
                : item.endYear || "Completed";

              return (
                <div
                  key={item._id || index}
                  className="rounded-xl border border-slate-200/80 bg-white p-4 hover:border-slate-300 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 border border-blue-100 text-blue-600 shrink-0">
                        <GraduationCap size={16} />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">
                          {item.degree || "Degree"}
                        </h3>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                          <School size={12} className="text-slate-400" />
                          <span>{item.institution || "Institution not specified"}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-auto">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200">
                        <CalendarDays size={12} className="text-slate-400" />
                        {yearsText}
                      </span>
                      {item.isVerified && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                          <Award size={11} />
                          Verified
                        </span>
                      )}
                    </div>
                  </div>

                  {item.fieldOfStudy && (
                    <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex items-center gap-1.5 text-xs text-slate-600">
                      <span className="font-semibold text-slate-500">Major:</span>
                      <span>{item.fieldOfStudy}</span>
                    </div>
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