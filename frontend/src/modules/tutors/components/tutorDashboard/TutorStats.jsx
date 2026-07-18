// src/modules/tutors/components/TutorStats.jsx

import { Users, Star, Wallet, BookOpen, TrendingUp } from "lucide-react";

export default function TutorStats({ tutor = {} }) {
  // Use a cleaner data mapping
  const stats = [
    { title: "Students", value: tutor.stats?.students || 0, change: "+12%", icon: Users },
    { title: "Classes", value: tutor.stats?.classes || 0, change: "+18%", icon: BookOpen },
    { title: "Rating", value: tutor.stats?.rating || "0.0", change: "+0.2", icon: Star },
    { title: "Earnings", value: `₹${tutor.stats?.earnings || 0}`, change: "+22%", icon: Wallet },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.title}
            className="group relative flex flex-col justify-between rounded-xl border border-slate-100 bg-white p-4 sm:p-5 shadow-xs transition-all duration-200 hover:shadow-md hover:border-slate-200"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 rounded-lg bg-slate-50 text-slate-600 group-hover:bg-black group-hover:text-white transition-colors">
                <Icon size={18} strokeWidth={2} />
              </div>
              <span className="flex items-center gap-0.5 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
                <TrendingUp size={10} />
                {item.change}
              </span>
            </div>

            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                {item.title}
              </p>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight tabular-nums">
                {item.value}
              </h3>
            </div>
          </div>
        );
      })}
    </div>
  );
}