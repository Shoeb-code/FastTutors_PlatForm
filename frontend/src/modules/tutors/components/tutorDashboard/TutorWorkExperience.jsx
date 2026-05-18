// src/modules/tutors/components/tutorDashboard/TutorWorkExperience.jsx

import {
    Briefcase,
    CalendarDays,
    BadgeCheck,
    Building2,
  } from "lucide-react";
  
  export default function TutorWorkExperience({
    tutor = {},
  }) {
  
    return (
      <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-[0_10px_40px_rgba(15,23,42,0.06)]">
  
        {/* Header */}
        <div className="border-b border-slate-100 px-6 py-5 md:px-8">
  
          <div className="flex items-center justify-between">
  
            <div>
              <p className="text-sm font-medium uppercase tracking-wider text-blue-600">
                Career Journey
              </p>
  
              <h2 className="mt-1 text-2xl font-bold text-slate-900">
                Work Experience
              </h2>
            </div>
  
            <div className="hidden rounded-2xl bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 md:block">
              Professional Experience
            </div>
          </div>
        </div>
  
        <div className="p-6 md:p-8">
  
          {/* Hero Card */}
          <div className="relative overflow-hidden rounded-[34px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white">
  
            <div className="absolute -top-10 right-0 h-44 w-44 rounded-full bg-white/10 blur-[90px]" />
  
            <div className="relative z-10 flex items-center justify-between">
  
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur-md">
                  <Briefcase
                    size={16}
                  />
                  Experience
                </div>
  
                <h3 className="mt-5 text-3xl font-bold">
                  {
                    tutor
                      ?.workExperience
                      ?.length ||
                    0
                  }{" "}
                  Roles
                </h3>
  
                <p className="mt-2 text-slate-300">
                  Professional &
                  teaching background
                </p>
              </div>
  
              <div className="flex h-20 w-20 items-center justify-center rounded-[28px] bg-white/10 backdrop-blur-xl">
                <Briefcase
                  size={40}
                  className="text-cyan-200"
                />
              </div>
            </div>
          </div>
  
          {/* Timeline */}
          <div className="mt-8">
  
            <div className="mb-6 flex items-center gap-3">
  
              <Building2
                size={22}
                className="text-blue-600"
              />
  
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Experience Timeline
                </h3>
  
                <p className="text-sm text-slate-500">
                  Professional journey
                </p>
              </div>
            </div>
  
            {!tutor
              ?.workExperience
              ?.length ? (
              <div className="rounded-[28px] border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-slate-500">
                No experience added yet
              </div>
            ) : (
              <div className="relative">
  
                {/* Timeline line */}
                <div className="absolute left-[17px] top-0 h-full w-[2px] bg-slate-200" />
  
                <div className="space-y-6">
  
                  {tutor.workExperience.map(
                    (
                      item,
                      index
                    ) => (
                      <div
                        key={
                          item._id ||
                          index
                        }
                        className="relative flex gap-5"
                      >
                        {/* Dot */}
                        <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 shadow-lg shadow-blue-200">
                          <BadgeCheck
                            size={18}
                            className="text-white"
                          />
                        </div>
  
                        {/* Card */}
                        <div className="flex-1 rounded-[30px] border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:border-slate-300 hover:bg-white hover:shadow-lg">
  
                          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
  
                            <div>
                              <h4 className="text-lg font-bold text-slate-900">
                                {
                                  item.role ||
                                  "N/A"
                                }
                              </h4>
  
                              <p className="mt-1 text-slate-600">
                                {
                                  item.organization
                                }
                              </p>
                            </div>
  
                            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
                              <CalendarDays
                                size={16}
                              />
  
                              {item.startDate
                                ? new Date(
                                    item.startDate
                                  ).getFullYear()
                                : "N/A"}{" "}
                              -{" "}
                              {item.currentlyWorking
                                ? "Present"
                                : item.endDate
                                ? new Date(
                                    item.endDate
                                  ).getFullYear()
                                : "N/A"}
                            </div>
                          </div>
  
                          <p className="mt-4 text-sm leading-7 text-slate-500">
                            Worked as{" "}
                            <span className="font-medium text-slate-700">
                              {
                                item.role
                              }
                            </span>{" "}
                            at{" "}
                            <span className="font-medium text-slate-700">
                              {
                                item.organization
                              }
                            </span>
                            .
                          </p>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }