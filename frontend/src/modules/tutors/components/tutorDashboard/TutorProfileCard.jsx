// src/modules/tutors/components/TutorHeroCard.jsx

import { Sparkles, Coins, ArrowRight, BookOpen, CalendarDays } from "lucide-react";

export default function TutorHeroCard({ tutor = {} }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-700 via-indigo-700 to-cyan-600 p-6 lg:p-8 shadow-xl">
      {/* Background Accents */}
      <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-white/10 blur-[80px]" />
      <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-cyan-300/10 blur-[80px]" />

      <div className="relative z-10 grid gap-8 lg:grid-cols-12">
        {/* LEFT: Welcome Section */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white w-fit">
            <Sparkles size={14} />
            WELCOME BACK
          </div>

          <h1 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight">
            Hi, <span className="text-cyan-200">{tutor.name}</span> 👋
          </h1>

          <p className="mt-3 text-blue-100 max-w-xl text-sm lg:text-base leading-relaxed">
            Continue growing your tutoring profile, manage students, and improve learning outcomes.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button className="flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-slate-900 transition hover:bg-slate-50">
              Edit Profile
              <ArrowRight size={16} />
            </button>
            <button className="rounded-xl border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/20 transition">
              View Students
            </button>
          </div>
        </div>

        {/* RIGHT: Stats Section */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
          {/* Stat Card Component */}
          {[
            { label: "Coins", value: tutor.fastCoins || 0, icon: Coins, color: "text-amber-300" },
            { label: "Students", value: tutor.stats?.students || 0, icon: BookOpen, color: "text-cyan-200" },
            { label: "Profile", value: `${tutor.profileCompletion || 0}%`, icon: CalendarDays, color: "text-emerald-300", progress: true },
          ].map((stat, i) => (
            <div key={i} className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-blue-100 uppercase tracking-wider">{stat.label}</span>
                <stat.icon size={18} className={stat.color} />
              </div>
              <h3 className="text-xl lg:text-2xl font-black text-white">{stat.value}</h3>
              
              {stat.progress && (
                <div className="mt-3 h-1 w-full bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-white rounded-full" style={{ width: `${tutor.profileCompletion}%` }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}