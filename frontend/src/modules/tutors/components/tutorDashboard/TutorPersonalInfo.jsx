// src/modules/tutors/components/TutorPersonalInfo.jsx

import { Mail, Phone, MapPin, User2, Briefcase, Laptop } from "lucide-react";

export default function TutorPersonalInfo({ tutor = {} }) {
  // Helper to ensure safe access to nested data with vibrant icon themes
  const infoCards = [
    { 
      icon: Mail, 
      label: "Email", 
      value: tutor.email,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
      borderColor: "border-blue-100"
    },
    { 
      icon: Phone, 
      label: "Phone", 
      value: tutor.phone,
      bgColor: "bg-emerald-50",
      iconColor: "text-emerald-600",
      borderColor: "border-emerald-100"
    },
    { 
      icon: MapPin, 
      label: "Location", 
      value: tutor.location?.city || "N/A",
      bgColor: "bg-rose-50",
      iconColor: "text-rose-600",
      borderColor: "border-rose-100"
    },
    { 
      icon: User2, 
      label: "Role", 
      value: tutor.role,
      bgColor: "bg-indigo-50",
      iconColor: "text-indigo-600",
      borderColor: "border-indigo-100"
    },
    { 
      icon: Briefcase, 
      label: "Experience", 
      value: tutor.experience,
      bgColor: "bg-amber-50",
      iconColor: "text-amber-600",
      borderColor: "border-amber-100"
    },
    { 
      icon: Laptop, 
      label: "Mode", 
      value: tutor?.teachingModes?.join(", ") || "Online",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600",
      borderColor: "border-purple-100"
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-xs">
      {/* HEADER */}
      <div className="border-b border-slate-100 px-6 py-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
            Personal Info
          </h2>
          <p className="text-base font-normal text-slate-500 mt-0.5">
            Basic contact and profile details
          </p>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* ABOUT SECTION */}
        <div>
          <h3 className="text-base font-semibold text-slate-900 uppercase tracking-wider mb-3">
            About
          </h3>
          <div className="rounded-xl bg-slate-50/80 p-4 border border-slate-100">
            <p className="text-base font-normal text-slate-700 leading-relaxed">
              {tutor.bio || "No summary provided."}
            </p>
          </div>
        </div>

        {/* INFO GRID */}
        <div>
          <h3 className="text-base font-semibold text-slate-900 uppercase tracking-wider mb-4">
            Details
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3"> 
            {infoCards.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="p-4 rounded-xl border border-slate-100 bg-white shadow-xs">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2.5 rounded-lg ${item.bgColor} ${item.iconColor} ${item.borderColor} border`}>
                      <Icon size={20} />
                    </div>
                    <span className="text-base font-semibold text-slate-900 uppercase tracking-wider">
                      {item.label}
                    </span>
                  </div>
                  <p className="text-base font-normal text-slate-700 truncate pl-1">
                    {item.value || "N/A"}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* LANGUAGES */}
        <div>
          <h3 className="text-base font-semibold text-slate-900 uppercase tracking-wider mb-3">
            Languages
          </h3>
          <div className="flex flex-wrap gap-2">
            {tutor.languages?.length > 0 ? (
              tutor.languages.map((lang) => (
                <span
                  key={lang}
                  className="px-4 py-2 rounded-full border border-indigo-100 bg-indigo-50/60 text-base font-normal text-indigo-900"
                >
                  {lang}
                </span>
              ))
            ) : (
              <span className="text-base font-normal text-slate-400">Not specified</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}