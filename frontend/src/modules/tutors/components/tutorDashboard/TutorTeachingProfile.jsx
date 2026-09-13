// src/modules/tutors/components/TutorTeachingProfile.jsx

import { Briefcase, Laptop, GraduationCap, IndianRupee } from "lucide-react";

export default function TutorTeachingProfile({ tutor = {} }) {
  const strengths = ["Personalized Learning", "Exam Preparation", "Doubt Solving", "Concept Clarity"];

  // Helper to ensure safe access to nested data with vibrant icon themes
  const details = [
    { 
      label: "Experience", 
      value: tutor.experience || "N/A", 
      icon: Briefcase,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
      borderColor: "border-blue-100"
    },
    { 
      label: "Teaching Mode", 
      value: tutor?.teachingModes?.join(", ") || "Online", 
      icon: Laptop,
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600",
      borderColor: "border-purple-100"
    },
    { 
      label: "Qualification", 
      value: tutor.education?.[0]?.degree || "N/A", 
      icon: GraduationCap,
      bgColor: "bg-emerald-50",
      iconColor: "text-emerald-600",
      borderColor: "border-emerald-100"
    },
    { 
      label: "Hourly Fee", 
      value: `₹${tutor?.pricing?.hourlyRate || 0}/hr`, 
      icon: IndianRupee,
      bgColor: "bg-amber-50",
      iconColor: "text-amber-600",
      borderColor: "border-amber-100"
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-xs">
      {/* HEADER */}
      <div className="border-b border-slate-100 px-6 py-5">
        <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
          Teaching Profile
        </h2>
        <p className="text-base font-normal text-slate-500 mt-0.5">
          Professional expertise and credentials
        </p>
      </div>

      <div className="p-6 space-y-8">
        {/* DETAILS GRID */}
        <div>
          <h3 className="text-base font-semibold text-slate-900 uppercase tracking-wider mb-4">
            Credentials
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {details.map((item) => {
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
                    {item.value}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* SUBJECTS */}
        <div>
          <h3 className="text-base font-semibold text-slate-900 uppercase tracking-wider mb-3">
            Subjects Taught
          </h3>
          <div className="flex flex-wrap gap-2">
            {tutor.subjects?.length > 0 ? (
              tutor.subjects.map((subject) => (
                <span
                  key={subject}
                  className="px-4 py-2 rounded-full border border-indigo-100 bg-indigo-50/60 text-base font-normal text-indigo-900"
                >
                  {subject}
                </span>
              ))
            ) : (
              <span className="text-base font-normal text-slate-400">No subjects listed</span>
            )}
          </div>
        </div>

        {/* STRENGTHS */}
        <div>
          <h3 className="text-base font-semibold text-slate-900 uppercase tracking-wider mb-3">
            Teaching Strengths
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {strengths.map((strength) => (
              <div
                key={strength}
                className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-100 bg-slate-50/80 text-base font-normal text-slate-700"
              >
                <div className="h-2 w-2 rounded-full bg-indigo-500" />
                {strength}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}