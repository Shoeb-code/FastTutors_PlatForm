// src/modules/tutors/components/tutorDashboard/TutorHeroCard.jsx

import { Coins, ArrowUpRight, MapPin, BookOpen, Briefcase, ExternalLink } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";

export default function TutorHeroCard({ tutor = {} }) {
  const navigate = useNavigate();

  const tutorName = tutor?.name || "Tutor";
  const firstName = tutorName.split(" ")[0];
  const tutorCity = tutor?.location?.city || "India";
  const subjectsCount = tutor?.subjects?.length || 0;
  const experienceYears = tutor?.experience || 0;
  const hourlyRate = tutor?.pricing?.hourlyRate;
  const publicProfileId = tutor?.tutorId || tutor?._id || tutor?.id;

  return (
    <div className="relative isolate overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-6 sm:p-8 xl:p-10 shadow-2xl">
      {/* BACKGROUND ACCENTS: Subtle SaaS Glows (No animation/pulse) */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-blue-500/5 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/[0.03] via-transparent to-transparent" />

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        
        {/* LEFT: IDENTITY & TELEMETRY */}
        <div className="flex-1 space-y-3.5 max-w-2xl">
          <div>
            <h1 className="text-3xl sm:text-4xl xl:text-5xl font-black text-white tracking-tight">
              Welcome back, {firstName}
            </h1>
            <p className="mt-2 text-slate-300 text-sm sm:text-base leading-relaxed">
              Your centralized dashboard to manage your tutoring profile, unlock student inquiries, and monitor your teaching availability.
            </p>
          </div>

          {/* TELEMETRY PILLS (SaaS Quick Stats) */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-white/5 border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-300">
              <MapPin size={13} className="text-rose-400" />
              <span>{tutorCity}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-xl bg-white/5 border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-300">
              <BookOpen size={13} className="text-sky-400" />
              <span>{subjectsCount > 0 ? `${subjectsCount} Subjects Offered` : "Add Subjects"}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-xl bg-white/5 border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-300">
              <Briefcase size={13} className="text-amber-400" />
              <span>{experienceYears > 0 ? `${experienceYears} Yrs Experience` : "Fresher"}</span>
            </div>

            {hourlyRate > 0 && (
              <div className="inline-flex items-center gap-1 rounded-xl bg-white/5 border border-white/10 px-3 py-1.5 text-xs font-semibold text-slate-200">
                <span className="text-blue-400 font-bold">₹</span>
                <span>₹{hourlyRate} / hr</span>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: FASTCOINS WALLET MODULE */}
        <div className="w-full lg:w-auto shrink-0">
          <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-5 sm:p-6 backdrop-blur-xl shadow-xl min-w-[280px]">
            <div className="flex items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 text-slate-400 mb-1">
                  <div className="flex items-center justify-center p-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
                    <Coins size={16} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300">FastCoins Balance</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-black text-white tabular-nums tracking-tight">
                    {tutor?.fastCoins || 0}
                  </span>
                  <span className="text-xs font-semibold text-slate-400 uppercase">Coins</span>
                </div>
              </div>
            </div>

            <p className="mt-2.5 text-xs text-slate-400 max-w-[260px] leading-relaxed">
              Use FastCoins to unlock verified parent phone numbers and apply for tuitions.
            </p>

            <div className="mt-4 flex items-center gap-2.5">
              <button
                onClick={() => navigate("/tutors/fastcoins")}
                className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white py-2.5 px-4 text-xs font-bold transition-all shadow-md shadow-blue-600/25 active:scale-[0.98]"
              >
                <span>Add Coins</span>
                <ArrowUpRight size={15} />
              </button>

              {publicProfileId && (
                <Link
                  to={`/tutors/${publicProfileId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center p-2.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                  title="Preview Public Profile"
                >
                  <ExternalLink size={16} />
                </Link>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}