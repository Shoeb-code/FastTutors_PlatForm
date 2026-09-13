// src/modules/tutors/components/tutorDashboard/TutorEducation.jsx

import { GraduationCap, CalendarDays, Award, School } from "lucide-react";

export default function TutorEducation({ tutor = {} }) {
  const educationList = tutor?.education || [];

  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-xs overflow-hidden">
      {/* HEADER */}
      <div className="border-b border-slate-100 px-6 py-5">
        <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
          Education & Qualifications
        </h2>
        <p className="text-base font-normal text-slate-500 mt-0.5">
          Academic background and degree credentials
        </p>
      </div>

      <div className="p-6 space-y-8">
        {/* COMPACT SUMMARY CARD */}
        <div className="flex items-center gap-4 p-4 rounded-xl border border-emerald-100 bg-emerald-50/60">
          <div className="p-3 rounded-xl bg-emerald-600 text-white shadow-xs">
            <GraduationCap size={22} />
          </div>
          <div>
            <p className="text-base font-semibold text-slate-900 uppercase tracking-wider">
              Total Qualifications
            </p>
            <p className="text-base font-normal text-slate-700">
              {educationList.length} Degrees / Certificates
            </p>
          </div>
        </div>

        {/* EDUCATION LIST / TIMELINE */}
        <div>
          <h3 className="text-base font-semibold text-slate-900 uppercase tracking-wider mb-6">
            Academic Timeline
          </h3>

          {educationList.length === 0 ? (
            <div className="text-center py-10 border-2 border-dashed border-slate-100 rounded-xl text-slate-400 text-base font-normal">
              No education details added yet
            </div>
          ) : (
            <div className="relative space-y-8 pl-4">
              {/* Vertical Connector Line */}
              <div className="absolute left-[21px] top-2 bottom-0 w-0.5 bg-slate-100" />

              {educationList.map((item, index) => (
                <div key={item._id || index} className="relative flex gap-4">
                  {/* Timeline Badge */}
                  <div className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-purple-100 bg-purple-50 text-purple-600">
                    <Award size={16} />
                  </div>

                  {/* Content Card */}
                  <div className="flex-1 pb-2">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                      <h4 className="text-base font-semibold text-slate-900">
                        {item.degree || "N/A"}
                      </h4>
                      <span className="flex items-center gap-1.5 text-base font-normal text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full w-fit">
                        <CalendarDays size={16} className="text-blue-600" />
                        {item.startYear || "N/A"} - {item.endYear || "Present"}
                      </span>
                    </div>

                    <p className="text-base font-normal text-slate-700 mb-2 flex items-center gap-2">
                      <span className="p-1 rounded bg-amber-50 text-amber-600 border border-amber-100">
                        <School size={16} />
                      </span>
                      {item.institution || "Institution not specified"}
                    </p>

                    {item.fieldOfStudy && (
                      <p className="text-base font-normal leading-relaxed text-slate-600">
                        Field of Study: {item.fieldOfStudy}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}