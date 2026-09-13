// src/modules/tutors/components/tutorDashboard/TutorWorkExperience.jsx

import { Briefcase, CalendarDays, BadgeCheck, Building2 } from "lucide-react";

export default function TutorWorkExperience({ tutor = {} }) {
  const experiences = tutor?.workExperience || [];

  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-xs overflow-hidden">
      {/* HEADER */}
      <div className="border-b border-slate-100 px-6 py-5">
        <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
          Work Experience
        </h2>
        <p className="text-base font-normal text-slate-500 mt-0.5">
          Professional career journey
        </p>
      </div>

      <div className="p-6 space-y-8">
        {/* COMPACT SUMMARY CARD */}
        <div className="flex items-center gap-4 p-4 rounded-xl border border-indigo-100 bg-indigo-50/60">
          <div className="p-3 rounded-xl bg-indigo-600 text-white shadow-xs">
            <Briefcase size={22} />
          </div>
          <div>
            <p className="text-base font-semibold text-slate-900 uppercase tracking-wider">
              Total Roles
            </p>
            <p className="text-base font-normal text-slate-700">
              {experiences.length} Positions Held
            </p>
          </div>
        </div>

        {/* TIMELINE */}
        <div>
          <h3 className="text-base font-semibold text-slate-900 uppercase tracking-wider mb-6">
            Experience Timeline
          </h3>
          
          {experiences.length === 0 ? (
            <div className="text-center py-10 border-2 border-dashed border-slate-100 rounded-xl text-slate-400 text-base font-normal">
              No experience added yet
            </div>
          ) : (
            <div className="relative space-y-8 pl-4">
              {/* Vertical Connector Line */}
              <div className="absolute left-[21px] top-2 bottom-0 w-0.5 bg-slate-100" />

              {experiences.map((item, index) => (
                <div key={item._id || index} className="relative flex gap-4">
                  {/* Timeline Badge */}
                  <div className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-blue-600">
                    <BadgeCheck size={16} />
                  </div>

                  {/* Content Card */}
                  <div className="flex-1 pb-2">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                      <h4 className="text-base font-semibold text-slate-900">
                        {item.role || "N/A"}
                      </h4>
                      <span className="flex items-center gap-1.5 text-base font-normal text-amber-700 bg-amber-50 border border-amber-100 px-3 py-1 rounded-full w-fit">
                        <CalendarDays size={16} className="text-amber-600" />
                        {item.startDate ? new Date(item.startDate).getFullYear() : "N/A"} - 
                        {item.currentlyWorking ? "Present" : item.endDate ? new Date(item.endDate).getFullYear() : "N/A"}
                      </span>
                    </div>
                    
                    <p className="text-base font-normal text-slate-700 mb-2 flex items-center gap-2">
                      <span className="p-1 rounded bg-purple-50 text-purple-600 border border-purple-100">
                        <Building2 size={16} />
                      </span>
                      {item.organization}
                    </p>
                    
                    <p className="text-base font-normal leading-relaxed text-slate-600">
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