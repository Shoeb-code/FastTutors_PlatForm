// src/modules/tutors/components/TutorPersonalInfo.jsx

import { Mail, Phone, MapPin, User2, Languages, Briefcase, Laptop } from "lucide-react";

export default function TutorPersonalInfo({ tutor = {} }) {
  const infoCards = [
    { icon: Mail, label: "Email", value: tutor.email },
    { icon: Phone, label: "Phone", value: tutor.phone },
    { icon: MapPin, label: "Location", value: tutor.location?.city || "N/A" },
    { icon: User2, label: "Role", value: tutor.role },
    { icon: Briefcase, label: "Experience", value: tutor.experience },
    { icon: Laptop, label: "Mode", value: tutor?.teachingModes?.join(", ") || "Online" },
  ];

  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-xs">
      {/* HEADER */}
      <div className="border-b border-slate-100 px-6 py-4 flex items-center justify-between">
        <div>
          <h2 className="text-[20px] sm:text-2xl font-black text-indigo-900 tracking-tight">Personal Info</h2>
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-6">
        {/* ABOUT SECTION */}
        <div>
          <h3 className="text-[13px] font-bold text-slate-700 uppercase tracking-wider mb-2">About</h3>
          <div className="rounded-lg bg-slate-50 p-3 border border-slate-100">
            <p className="text-[15px] text-slate-600 line-clamp-3">
              {tutor.bio || "No summary provided."}
            </p>
          </div>
        </div>

        {/* INFO GRID: Updated to 2 columns on mobile */}
        <div>
          <h3 className="text-[13px] font-bold text-slate-700 uppercase tracking-wider mb-3">Details</h3>
          <div className="grid grid-cols-2 gap-2"> 
            {infoCards.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="p-3 rounded-lg border border-slate-100 bg-white">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-1.5 rounded-md bg-slate-50 text-slate-600">
                      <Icon size={16} />
                    </div>
                    <span className="text-[12px] font-bold text-slate-800 uppercase tracking-wider">
                      {item.label}
                    </span>
                  </div>
                  <p className="text-[15px] font-semibold text-slate-900 truncate">
                    {item.value || "N/A"}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* LANGUAGES */}
        <div>
          <h3 className="text-[13px] font-bold text-slate-900 uppercase tracking-wider mb-2">Languages</h3>
          <div className="flex flex-wrap gap-1.5">
            {tutor.languages?.length > 0 ? (
              tutor.languages.map((lang) => (
                <span
                  key={lang}
                  className="px-2 py-0.5 rounded-md border border-slate-200 bg-slate-50 text-[14px] font-semibold text-slate-600"
                >
                  {lang}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400">Not specified</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}