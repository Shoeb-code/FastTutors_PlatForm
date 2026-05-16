// src/modules/tutors/components/TutorHeroCard.jsx

import {
    Sparkles,
    Coins,
    ArrowRight,
    BookOpen,
    CalendarDays,
  } from "lucide-react";
  
  export default function TutorHeroCard({
    tutor = {},
  }) {
    return (
      <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-blue-700 via-indigo-700 to-cyan-600 p-6 md:p-8 shadow-[0_25px_50px_rgba(37,99,235,0.20)]">
  
        {/* Background Glow */}
        <div className="absolute -left-16 top-0 h-72 w-72 rounded-full bg-white/10 blur-[100px]" />
  
        <div className="absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-cyan-300/10 blur-[100px]" />
  
        <div className="relative z-10 grid gap-8 lg:grid-cols-12">
  
          {/* LEFT */}
          <div className="lg:col-span-8">
  
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md">
              <Sparkles
                size={16}
              />
              Welcome back to
              FastTutors
            </div>
  
            {/* Heading */}
            <h1 className="mt-5 text-4xl font-bold leading-tight text-white md:text-5xl">
              Hi,{" "}
              <span className="text-cyan-200">
                {
                  tutor.name
                }
              </span>{" "}
              👋
            </h1>
  
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100 md:text-lg">
              Continue growing
              your tutoring
              profile, manage
              students, and
              improve learning
              outcomes through
              personalized
              teaching.
            </p>
  
            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
  
              <button className="group flex items-center gap-2 rounded-2xl bg-white px-6 py-4 font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:shadow-xl">
                Edit Profile
  
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </button>
  
              <button className="rounded-2xl border border-white/20 bg-white/10 px-6 py-4 font-semibold text-white backdrop-blur-md transition hover:bg-white/20">
                View Students
              </button>
            </div>
          </div>
  
          {/* RIGHT */}
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
  
            {/* FastCoins */}
            <div className="rounded-[30px] border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
  
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-100">
                    FastCoins
                  </p>
  
                  <h3 className="mt-2 text-4xl font-bold text-white">
                    {
                      tutor.fastCoins
                    }
                  </h3>
                </div>
  
                <div className="rounded-2xl bg-white/20 p-4">
                  <Coins
                    size={28}
                    className="text-amber-300"
                  />
                </div>
              </div>
            </div>
  
            {/* Students */}
            <div className="rounded-[30px] border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
  
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-100">
                    Students
                  </p>
  
                  <h3 className="mt-2 text-4xl font-bold text-white">
                    {
                      tutor.stats
                        ?.students
                    }
                  </h3>
                </div>
  
                <div className="rounded-2xl bg-white/20 p-4">
                  <BookOpen
                    size={28}
                    className="text-cyan-200"
                  />
                </div>
              </div>
            </div>
  
            {/* Completion */}
            <div className="rounded-[30px] border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
  
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-100">
                    Profile
                  </p>
  
                  <h3 className="mt-2 text-4xl font-bold text-white">
                    {
                      tutor.profileCompletion
                    }
                    %
                  </h3>
                </div>
  
                <div className="rounded-2xl bg-white/20 p-4">
                  <CalendarDays
                    size={28}
                    className="text-emerald-300"
                  />
                </div>
              </div>
  
              {/* Progress */}
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-white"
                  style={{
                    width: `${tutor.profileCompletion}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }