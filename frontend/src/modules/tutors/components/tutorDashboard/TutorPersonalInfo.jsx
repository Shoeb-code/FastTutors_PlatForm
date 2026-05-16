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
  
  export default function TutorPersonalInfo({
    tutor = {},
  }) {
    const infoCards = [
      {
        icon: Mail,
        label:
          "Email Address",
        value:
          tutor.email,
        color:
          "bg-blue-50 text-blue-600",
      },
  
      {
        icon: Phone,
        label:
          "Phone Number",
        value:
          tutor.phone,
        color:
          "bg-emerald-50 text-emerald-600",
      },
  
      {
        icon: MapPin,
        label:
          "Address",
        value:
          tutor.address,
        color:
          "bg-orange-50 text-orange-600",
      },
  
      {
        icon: User2,
        label:
          "Role",
        value:
          tutor.role,
        color:
          "bg-violet-50 text-violet-600",
      },
  
      {
        icon: Briefcase,
        label:
          "Teaching Experience",
        value:
          tutor.experience,
        color:
          "bg-cyan-50 text-cyan-600",
      },
  
      {
        icon: Laptop,
        label:
          "Teaching Mode",
        value:
          tutor.teachingMode,
        color:
          "bg-pink-50 text-pink-600",
      },
    ];
  
    return (
      <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-[0_10px_40px_rgba(15,23,42,0.06)]">
  
        {/* HEADER */}
        <div className="border-b border-slate-100 px-6 py-5 md:px-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-wider text-blue-600">
                Personal Details
              </p>
  
              <h2 className="mt-1 text-2xl font-bold text-slate-900">
                Personal Information
              </h2>
            </div>
  
            <div className="hidden rounded-2xl bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 md:block">
              Tutor Profile
            </div>
          </div>
        </div>
  
        <div className="p-6 md:p-8">
  
          {/* ABOUT */}
          <div className="rounded-[32px] bg-gradient-to-br from-slate-50 to-blue-50 p-6">
  
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white p-3 shadow-sm">
                <User2
                  className="text-blue-600"
                  size={22}
                />
              </div>
  
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  About Tutor
                </h3>
  
                <p className="text-sm text-slate-500">
                  Professional summary
                </p>
              </div>
            </div>
  
            <p className="mt-5 text-[15px] leading-8 text-slate-600">
              {tutor.about}
            </p>
          </div>
  
          {/* INFO GRID */}
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {infoCards.map(
              (item) => {
                const Icon =
                  item.icon;
  
                return (
                  <div
                    key={
                      item.label
                    }
                    className="group rounded-[28px] border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:bg-white hover:shadow-lg"
                  >
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.color}`}
                    >
                      <Icon
                        size={
                          24
                        }
                      />
                    </div>
  
                    <p className="mt-5 text-sm font-medium text-slate-500">
                      {
                        item.label
                      }
                    </p>
  
                    <h3 className="mt-2 text-base font-semibold leading-7 text-slate-900">
                      {
                        item.value
                      }
                    </h3>
                  </div>
                );
              }
            )}
          </div>
  
          {/* LANGUAGES */}
          <div className="mt-8 rounded-[30px] border border-slate-200 bg-slate-50 p-6">
  
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white p-3 shadow-sm">
                <Languages
                  className="text-blue-600"
                  size={20}
                />
              </div>
  
              <div>
                <h3 className="font-bold text-slate-900">
                  Languages
                </h3>
  
                <p className="text-sm text-slate-500">
                  Languages spoken
                </p>
              </div>
            </div>
  
            <div className="mt-5 flex flex-wrap gap-3">
              {tutor.languages?.map(
                (
                  language
                ) => (
                  <span
                    key={
                      language
                    }
                    className="rounded-full border border-blue-100 bg-white px-5 py-2 text-sm font-medium text-blue-700 shadow-sm"
                  >
                    {
                      language
                    }
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }