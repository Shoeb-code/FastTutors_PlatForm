// src/modules/tutors/components/TutorEducation.jsx

import {
    GraduationCap,
    Award,
    CalendarDays,
    School,
    BadgeCheck,
  } from "lucide-react";
  
  export default function TutorEducation({
    tutor = {},
  }) {
    return (
      <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-[0_10px_40px_rgba(15,23,42,0.06)]">
  
        {/* Header */}
        <div className="border-b border-slate-100 px-6 py-5 md:px-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-wider text-blue-600">
                Education
              </p>
  
              <h2 className="mt-1 text-2xl font-bold text-slate-900">
                Academic Background
              </h2>
            </div>
  
            <div className="hidden rounded-2xl bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 md:block">
              Verified Education
            </div>
          </div>
        </div>
  
        <div className="p-6 md:p-8">
  
          {/* Highest Qualification */}
          <div className="relative overflow-hidden rounded-[34px] bg-black p-6 text-white">
  
            {/* Glow */}
            <div className="absolute -top-10 right-0 h-44 w-44 rounded-full bg-white/10 blur-[90px]" />
  
            <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
  
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur-md">
                  <Award
                    size={16}
                  />
                  Highest Qualification
                </div>
  
                <h3 className="mt-5 text-3xl font-bold">
                  {
                    tutor.highestQualification
                  }
                </h3>
  
                <p className="mt-2 text-blue-100">
                  Academic expertise &
                  teaching foundation
                </p>
              </div>
  
              <div className="flex h-20 w-20 items-center justify-center rounded-[28px] bg-white/10 backdrop-blur-xl">
                <GraduationCap
                  size={40}
                  className="text-cyan-200"
                />
              </div>
            </div>
          </div>
  
          {/* Timeline */}
          <div className="mt-8">
            <div className="mb-6 flex items-center gap-3">
              <School
                size={22}
                className="text-blue-600"
              />
  
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Education Timeline
                </h3>
  
                <p className="text-sm text-slate-500">
                  Academic journey
                </p>
              </div>
            </div>
  
            <div className="relative">
  
              {/* Timeline line */}
              <div className="absolute left-[17px] top-0 h-full w-[2px] bg-slate-200" />
  
              <div className="space-y-6">
                {tutor.education?.map(
                  (
                    item,
                    index
                  ) => (
                    <div
                      key={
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
                                item.degree
                              }
                            </h4>
  
                            <p className="mt-1 text-slate-600">
                              {
                                item.institute
                              }
                            </p>
                          </div>
  
                          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
                            <CalendarDays
                              size={
                                16
                              }
                            />
  
                            {
                              item.year
                            }
                          </div>
                        </div>
  
                        {/* Description */}
                        <p className="mt-4 text-sm leading-7 text-slate-500">
                          Successfully completed{" "}
                          {
                            item.degree
                          }{" "}
                          from{" "}
                          <span className="font-medium text-slate-700">
                            {
                              item.institute
                            }
                          </span>
                          , building strong
                          subject expertise
                          and analytical
                          skills.
                        </p>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }