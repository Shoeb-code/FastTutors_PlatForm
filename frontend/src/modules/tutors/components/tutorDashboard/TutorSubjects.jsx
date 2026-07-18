// src/modules/tutors/components/TutorSubjects.jsx

import { BookOpen, GraduationCap, Languages, Briefcase, Laptop, IndianRupee } from "lucide-react";

export default function TutorSubjects({ tutor = {} }) {
  
  const details = [
    { label: "Qualification", value: tutor.qualification || "N/A", icon: GraduationCap },
    { label: "Languages", value: tutor.languages?.join(", ") || "N/A", icon: Languages },
    { label: "Experience", value: `${tutor.experience || 0} Years`, icon: Briefcase },
    { label: "Mode", value: tutor?.teachingModes?.length ? tutor.teachingModes.join(", ") : "Online", icon: Laptop },
  ];

  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-xs overflow-hidden">
      {/* Header */}
      <div className="border-b border-slate-100 px-4 py-3 flex items-center gap-3">
        <div className="p-2 bg-slate-50 rounded-lg text-slate-600">
          <BookOpen size={16} />
        </div>
        <h2 className="text-sm font-black text-slate-900">Teaching Details</h2>
      </div>

      <div className="p-4 space-y-4">
        {/* Subjects - Compact Tags */}
        <div>
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Subjects</h3>
          <div className="flex flex-wrap gap-1.5">
            {tutor?.subjects?.map((s) => (
              <span key={s} className="px-2 py-0.5 rounded-md border border-slate-100 bg-slate-50 text-[10px] font-semibold text-slate-700">
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Info Grid - 2 Column Mobile Layout */}
        <div className="grid grid-cols-2 gap-2">
          {details.map((item) => (
            <div key={item.label} className="p-2.5 rounded-lg border border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-1.5 mb-1 text-slate-500">
                <item.icon size={12} />
                <span className="text-[9px] font-bold uppercase tracking-wider">{item.label}</span>
              </div>
              <p className="text-xs font-semibold text-slate-900 truncate">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Hourly Fee - High Contrast Card */}
        <div className="p-3 rounded-lg border border-slate-100 bg-slate-900 text-white flex justify-between items-center">
          <div className="flex items-center gap-2">
            <IndianRupee size={14} className="text-yellow-400" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Hourly Fee</span>
          </div>
          <p className="text-sm font-black">
            ₹{tutor.hourlyFee || 0}
            <span className="text-[10px] font-normal text-slate-400 ml-0.5">/hr</span>
          </p>
        </div>
      </div>
    </div>
  );
}