// src/modules/tutors/components/TutorPersonalInfo.jsx

import {
  Mail,
  Phone,
  MapPin,
  User2,
  Languages,
  Briefcase,
  Laptop,
} from "lucide-react";

export default function TutorPersonalInfo({ tutor = {} }) {
  const infoCards = [
    {
      icon: Mail,
      label: "Email Address",
      value: tutor.email,
      color: "bg-blue-50 text-blue-600",
    },
    {
      icon: Phone,
      label: "Phone Number",
      value: tutor.phone,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      icon: MapPin,
      label: "Address",
      value: tutor.location?.city || "N/A",
      color: "bg-orange-50 text-orange-600",
    },
    {
      icon: User2,
      label: "Role",
      value: tutor.role,
      color: "bg-violet-50 text-violet-600",
    },
    {
      icon: Briefcase,
      label: "Teaching Experience",
      value: tutor.experience,
      color: "bg-cyan-50 text-cyan-600",
    },
    {
      icon: Laptop,
      label: "Teaching Mode",
      value:
        tutor?.teachingModes?.length > 0
          ? tutor.teachingModes.join(", ")
          : "Online",
      color: "bg-pink-50 text-pink-600",
    },
  ];

  return (
    <div className="overflow-hidden rounded-[24px] lg:rounded-[36px] border border-slate-200 bg-white shadow-[0_10px_40px_rgba(15,23,42,0.06)]">
      {/* Header */}
      <div className="border-b border-slate-100 px-4 py-4 sm:px-6 sm:py-5 md:px-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs sm:text-sm font-medium uppercase tracking-wider text-blue-600">
              Personal Details
            </p>

            <h2 className="mt-1 text-xl sm:text-2xl font-bold text-slate-900">
              Personal Information
            </h2>
          </div>

          <div className="hidden md:block rounded-2xl bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            Tutor Profile
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-6 md:p-8">
        {/* About */}
        <div className="rounded-2xl lg:rounded-[32px] bg-gradient-to-br from-slate-50 to-blue-50 p-4 sm:p-5 lg:p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl lg:rounded-2xl bg-white p-2.5 lg:p-3 shadow-sm">
              <User2 className="text-blue-600" size={20} />
            </div>

            <div>
              <h3 className="text-lg lg:text-xl font-bold text-slate-900">
                About Tutor
              </h3>

              <p className="text-xs sm:text-sm text-slate-500">
                Professional summary
              </p>
            </div>
          </div>

          <p className="mt-4 lg:mt-5 text-sm lg:text-[15px] leading-7 lg:leading-8 text-slate-600">
            {tutor.bio}
          </p>
        </div>

        {/* Information Cards */}
        <div className="mt-6 lg:mt-8 grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {infoCards.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="group rounded-2xl lg:rounded-[28px] border border-slate-200 bg-slate-50 p-4 lg:p-5 transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:bg-white hover:shadow-lg"
              >
                <div
  className={`flex h-12 w-12 lg:h-14 lg:w-14 items-center justify-center rounded-xl lg:rounded-2xl ${item.color}`}
>
                  <Icon size={18} className="lg:h-6 lg:w-6" />
                </div>

                <p className="mt-4 lg:mt-5 text-xs lg:text-sm font-medium text-slate-500">
                  {item.label}
                </p>

                <h3 className="mt-2 text-sm lg:text-base font-semibold leading-6 lg:leading-7 text-slate-900 break-words">
                  {item.value}
                </h3>
              </div>
            );
          })}
        </div>

        {/* Languages */}
        <div className="mt-6 lg:mt-8 rounded-2xl lg:rounded-[30px] border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl lg:rounded-2xl bg-white p-2.5 lg:p-3 shadow-sm">
              <Languages className="text-blue-600" size={20} />
            </div>

            <div>
              <h3 className="text-base lg:text-lg font-bold text-slate-900">
                Languages
              </h3>

              <p className="text-xs sm:text-sm text-slate-500">
                Languages spoken
              </p>
            </div>
          </div>

          <div className="mt-4 lg:mt-5 flex flex-wrap gap-2 lg:gap-3">
            {tutor.languages?.map((language) => (
              <span
                key={language}
                className="rounded-full border border-blue-100 bg-white px-3 py-1.5 lg:px-5 lg:py-2 text-xs lg:text-sm font-medium text-blue-700 shadow-sm"
              >
                {language}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}