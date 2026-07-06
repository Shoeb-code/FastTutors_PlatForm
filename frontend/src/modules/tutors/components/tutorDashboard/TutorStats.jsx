// src/modules/tutors/components/TutorStats.jsx

import {
  Users,
  Star,
  Wallet,
  BookOpen,
  TrendingUp,
} from "lucide-react";

export default function TutorStats({ tutor = {} }) {
  const stats = [
    {
      title: "Students",
      value: tutor.stats?.students || 0,
      growth: "+12%",
      icon: Users,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      accent: "from-blue-500 to-cyan-500",
    },
    {
      title: "Classes",
      value: tutor.stats?.classes || 0,
      growth: "+18%",
      icon: BookOpen,
      iconBg: "bg-violet-50",
      iconColor: "text-violet-600",
      accent: "from-violet-500 to-fuchsia-500",
    },
    {
      title: "Rating",
      value: tutor.stats?.rating || 0,
      growth: "+0.2",
      icon: Star,
      iconBg: "bg-amber-50",
      iconColor: "text-amber-500",
      accent: "from-amber-400 to-orange-500",
    },
    {
      title: "Earnings",
      value: `₹${tutor.stats?.earnings || 0}`,
      growth: "+22%",
      icon: Wallet,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      accent: "from-emerald-500 to-teal-500",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-2 xl:grid-cols-4 xl:gap-6">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="group relative overflow-hidden rounded-2xl lg:rounded-[34px] border border-slate-200 bg-white p-3 sm:p-4 lg:p-6 shadow-[0_8px_25px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,23,42,0.10)]"
          >
            {/* Top */}
            <div className="flex items-start justify-between">
              <div
                className={`flex h-10 w-10 sm:h-12 sm:w-12 lg:h-16 lg:w-16 items-center justify-center rounded-xl lg:rounded-[24px] ${item.iconBg}`}
              >
                <Icon
                  size={18}
                  className={`${item.iconColor} sm:h-5 sm:w-5 lg:h-7 lg:w-7`}
                />
              </div>

              <div className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 lg:px-3 lg:py-1.5 text-[10px] sm:text-xs font-semibold text-emerald-700">
                <TrendingUp size={12} className="lg:h-4 lg:w-4" />
                {item.growth}
              </div>
            </div>

            {/* Content */}
            <div className="mt-4 sm:mt-5 lg:mt-8">
              <p className="text-[11px] sm:text-xs lg:text-sm font-medium text-slate-500">
                {item.title}
              </p>

              <h3 className="mt-1 sm:mt-2 text-xl sm:text-2xl lg:text-4xl font-bold tracking-tight text-slate-900">
                {item.value}
              </h3>
            </div>

            {/* Accent Bar */}
            <div
              className={`absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r ${item.accent} transition-transform duration-300 group-hover:scale-x-100`}
            />

            {/* Hover Glow */}
            <div
              className={`absolute -right-8 -top-8 h-20 w-20 lg:h-28 lg:w-28 rounded-full bg-gradient-to-br ${item.accent} opacity-0 blur-[60px] lg:blur-[80px] transition-opacity duration-300 group-hover:opacity-10`}
            />
          </div>
        );
      })}
    </div>
  );
}