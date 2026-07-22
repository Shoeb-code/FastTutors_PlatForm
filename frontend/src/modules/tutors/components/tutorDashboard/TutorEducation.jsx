// src/modules/tutors/components/TutorEducation.jsx

import { GraduationCap, CalendarDays, School, BadgeCheck } from "lucide-react";

export default function TutorEducation({ tutor = {} }) {
  const educations = tutor?.education || [];

  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-xs overflow-hidden">
      {/* HEADER */}
      <div className="border-b border-slate-100 px-6 py-5">
        <h2 className="text-lg font-black text-slate-900 tracking-tight">Academic Background</h2>
        <p className="text-xs font-medium text-slate-400 mt-0.5">Education & qualifications</p>
      </div>

      <div className="p-4 lg:p-6 space-y-8">
        {/* COMPACT QUALIFICATION CARD */}
        <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900 text-white">
          <div className="p-3 bg-white/10 rounded-lg">
            <GraduationCap size={20} className="text-cyan-300" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Highest Qualification</p>
            <p className="text-sm lg:text-base font-black">{tutor.highestQualification || "Not specified"}</p>
          </div>
        </div>

        {/* TIMELINE */}
        <div>
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-6">Education Timeline</h3>
          
          {educations.length === 0 ? (
            <div className="text-center py-10 border-2 border-dashed border-slate-100 rounded-xl text-slate-400 text-sm">
              No academic history added
            </div>
          ) : (
            <div className="relative space-y-8 pl-4">
              {/* Vertical Connector Line */}
              <div className="absolute left-[19px] top-2 bottom-0 w-0.5 bg-slate-100" />

              {educations.map((item, index) => (
                <div key={item._id || index} className="relative flex gap-4">
                  {/* Timeline Dot */}
                  <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-white">
                    <BadgeCheck size={12} />
                  </div>

                  {/* Content Card */}
                  <div className="flex-1 pb-2">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                      <h4 className="text-sm lg:text-base font-bold text-slate-900">{item.degree || "N/A"}</h4>
                      <span className="flex items-center gap-1.5 text-[10px] lg:text-xs font-bold text-slate-500 bg-slate-50 px-2 py-1 rounded-md w-fit">
                        <CalendarDays size={10} />
                        {item.startYear} - {item.endYear || "Present"}
                      </span>
                    </div>
                    
                    <p className="text-xs lg:text-sm font-semibold text-slate-600 mb-1 flex items-center gap-1.5">
                      <School size={12} className="text-slate-400" />
                      {item.institution}
                    </p>
                    
                    {item.specialization && (
                      <p className="text-[11px] lg:text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded w-fit">
                        {item.specialization}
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