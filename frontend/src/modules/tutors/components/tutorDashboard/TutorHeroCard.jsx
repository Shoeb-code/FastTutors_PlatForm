// src/modules/tutors/components/tutorDashboard/TutorHeroCard.jsx

import { Coins, Sparkles, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function TutorHeroCard({ tutor = {} }) {
  const navigate = useNavigate();

  return (
    <div className="relative isolate overflow-hidden rounded-3xl bg-slate-950 p-6 sm:p-8 shadow-2xl">
      {/* BACKGROUND EFFECTS: Premium Depth */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-yellow-500/10 via-transparent to-transparent" />
      <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-blue-500/5 blur-3xl" />

      <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        
        {/* LEFT: IDENTITY */}
        <div className="flex-1 space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/5 bg-white/5 px-3 py-1 text-[11px] font-medium tracking-wide text-slate-300 uppercase">
            <Sparkles size={12} className="text-yellow-400" />
            Dashboard Overview
          </div>

          <div>
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Welcome back, {tutor?.name?.split(" ")[0] || "Tutor"}
            </h1>
            <p className="mt-2 text-slate-400 text-sm sm:text-base max-w-sm">
              Manage your teaching profile, track student progress, and monitor your earnings.
            </p>
          </div>
        </div>

        {/* RIGHT: FASTCOINS MODULE */}
        <div className="w-full sm:w-auto shrink-0">
          <div className="group relative rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md transition-all hover:border-yellow-500/30">
            <div className="flex items-center justify-between gap-8">
              <div>
                <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                  <Coins size={14} className="text-yellow-400" />
                  <span className="text-xs font-semibold uppercase tracking-wider">FastCoins</span>
                </div>
                <h2 className="text-3xl font-black text-white tabular-nums">
                  {tutor?.fastCoins || 0}
                </h2>
              </div>
            </div>

            <button
              onClick={() => navigate("/tutors/fastcoins")}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 py-2.5 text-xs font-bold text-slate-950 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-yellow-500/20"
            >
              <span>Add Balance</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}