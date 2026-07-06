import { Coins, Sparkles, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function TutorHeroCard({ tutor = {} }) {
  const navigate = useNavigate();

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4 py-3 sm:px-6 sm:py-5 text-white shadow-xl">
      {/* Glow */}
      <div className="absolute -top-12 -right-12 h-28 w-28 rounded-full bg-fuchsia-500/10 blur-3xl" />
      <div className="absolute -bottom-10 -left-10 h-24 w-24 rounded-full bg-violet-500/10 blur-3xl" />

      <div className="relative z-10 flex items-center justify-between gap-3">
        {/* Left */}
        <div className="flex-1 min-w-0">
          <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-1 backdrop-blur">
            <Sparkles size={12} className="text-yellow-300" />
            <span className="text-[10px] sm:text-xs text-slate-200">
              Welcome Back
            </span>
          </div>

          <h1 className="mt-2 text-lg font-bold leading-tight sm:text-3xl">
            Hi,{" "}
            <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              {tutor?.name}
            </span>{" "}
            👋
          </h1>

          <p className="mt-1 hidden sm:block text-sm text-slate-300">
            Manage your teaching profile and earnings from one dashboard.
          </p>
        </div>

        {/* FastCoins */}
        <div className="w-[135px] sm:w-[280px] shrink-0">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-1">
                  <Coins size={14} className="text-yellow-400" />
                  <span className="text-[11px] sm:text-sm text-white/80">
                    FastCoins
                  </span>
                </div>

                <h2 className="mt-1 text-xl sm:text-3xl font-bold">
                  {tutor?.fastCoins || 0}
                </h2>
              </div>

              <div className="hidden sm:flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-400/10">
                <Coins size={20} className="text-yellow-400" />
              </div>
            </div>

            <button
              onClick={() => navigate("/tutors/fastcoins")}
              className="mt-3 flex w-full items-center justify-center gap-1 rounded-lg bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-500 py-2 text-xs sm:text-sm font-semibold text-slate-900 transition hover:scale-[1.02]"
            >
              <Coins size={14} />
              <span>Buy</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}