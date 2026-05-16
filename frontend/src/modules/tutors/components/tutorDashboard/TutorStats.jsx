// src/modules/tutors/components/TutorStats.jsx

import {
    Users,
    Star,
    Wallet,
    BookOpen,
    TrendingUp,
  } from "lucide-react";
  
  export default function TutorStats({
    tutor = {},
  }) {
    const stats = [
      {
        title:
          "Students",
        value:
          tutor.stats
            ?.students || 0,
        growth:
          "+12%",
        icon: Users,
        iconBg:
          "bg-blue-50",
        iconColor:
          "text-blue-600",
        accent:
          "from-blue-500 to-cyan-500",
      },
  
      {
        title:
          "Classes",
        value:
          tutor.stats
            ?.classes || 0,
        growth:
          "+18%",
        icon: BookOpen,
        iconBg:
          "bg-violet-50",
        iconColor:
          "text-violet-600",
        accent:
          "from-violet-500 to-fuchsia-500",
      },
  
      {
        title:
          "Rating",
        value:
          tutor.stats
            ?.rating || 0,
        growth:
          "+0.2",
        icon: Star,
        iconBg:
          "bg-amber-50",
        iconColor:
          "text-amber-500",
        accent:
          "from-amber-400 to-orange-500",
      },
  
      {
        title:
          "Earnings",
        value: `₹${
          tutor.stats
            ?.earnings || 0
        }`,
        growth:
          "+22%",
        icon: Wallet,
        iconBg:
          "bg-emerald-50",
        iconColor:
          "text-emerald-600",
        accent:
          "from-emerald-500 to-teal-500",
      },
    ];
  
    return (
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(
          (item) => {
            const Icon =
              item.icon;
  
            return (
              <div
                key={
                  item.title
                }
                className="group relative overflow-hidden rounded-[34px] border border-slate-200 bg-white p-6 shadow-[0_10px_40px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,23,42,0.10)]"
              >
                {/* Top */}
                <div className="flex items-start justify-between">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-[24px] ${item.iconBg}`}
                  >
                    <Icon
                      size={
                        28
                      }
                      className={
                        item.iconColor
                      }
                    />
                  </div>
  
                  <div className="flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                    <TrendingUp
                      size={
                        14
                      }
                    />
  
                    {
                      item.growth
                    }
                  </div>
                </div>
  
                {/* Content */}
                <div className="mt-8">
                  <p className="text-sm font-medium text-slate-500">
                    {
                      item.title
                    }
                  </p>
  
                  <h3 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
                    {
                      item.value
                    }
                  </h3>
                </div>
  
                {/* Accent Bar */}
                <div
                  className={`absolute bottom-0 left-0 h-1 w-full scale-x-0 bg-gradient-to-r ${item.accent} origin-left transition-transform duration-300 group-hover:scale-x-100`}
                />
  
                {/* Hover Glow */}
                <div
                  className={`absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${item.accent} opacity-0 blur-[80px] transition-opacity duration-300 group-hover:opacity-10`}
                />
              </div>
            );
          }
        )}
      </div>
    );
  }