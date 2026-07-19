// src/modules/tutors/components/tutorDashboard/TutorWorkExperience.jsx

import { Briefcase, CalendarDays, BadgeCheck, Building2 } from "lucide-react";

export default function TutorWorkExperience({ tutor = {} }) {
  const experiences = tutor?.workExperience || [];

  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-xs overflow-hidden">
      {/* HEADER */}
      <div className="border-b border-slate-100 px-6 py-5">
        <h2 className="text-lg font-black text-slate-900 tracking-tight">Work Experience</h2>
        <p className="text-xs font-medium text-slate-400 mt-0.5">Professional career journey</p>
      </div>

      <div className="p-6 space-y-8">
        {/* COMPACT SUMMARY CARD */}
        <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900 text-white">
          <div className="p-3 bg-white/10 rounded-lg">
            <Briefcase size={20} className="text-cyan-300" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Roles</p>
            <p className="text-lg font-black">{experiences.length} Positions Held</p>
          </div>
        </div>

        {/* TIMELINE */}
        <div>
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-6">Experience Timeline</h3>
          
          {experiences.length === 0 ? (
            <div className="text-center py-10 border-2 border-dashed border-slate-100 rounded-xl text-slate-400 text-sm">
              No experience added yet
            </div>
          ) : (
            <div className="relative space-y-8 pl-4">
              {/* Vertical Connector Line */}
              <div className="absolute left-[19px] top-2 bottom-0 w-0.5 bg-slate-100" />

              {experiences.map((item, index) => (
                <div key={item._id || index} className="relative flex gap-4">
                  {/* Timeline Dot */}
                  <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-white">
                    <BadgeCheck size={12} />
                  </div>

                  {/* Content Card */}
                  <div className="flex-1 pb-2">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                      <h4 className="text-sm font-bold text-slate-900">{item.role || "N/A"}</h4>
                      <span className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 bg-slate-50 px-2 py-1 rounded-md w-fit">
                        <CalendarDays size={10} />
                        {item.startDate ? new Date(item.startDate).getFullYear() : "N/A"} - 
                        {item.currentlyWorking ? "Present" : item.endDate ? new Date(item.endDate).getFullYear() : "N/A"}
                      </span>
                    </div>
                    
                    <p className="text-xs font-semibold text-slate-600 mb-2 flex items-center gap-1.5">
                      <Building2 size={12} className="text-slate-400" />
                      {item.organization}
                    </p>
                    
                    <p className="text-xs leading-relaxed text-slate-500">
                      Worked as {item.role} at {item.organization}.
                    </p>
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