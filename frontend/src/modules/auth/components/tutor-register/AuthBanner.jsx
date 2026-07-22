// src/modules/auth/components/login/AuthBanner.jsx
import { GraduationCap, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import StatsCard from "./StatsCard";

export default function AuthBanner() {
  return (
    <div className="relative hidden lg:flex flex-col justify-between bg-[#0c0a21] p-8 text-white border-r border-violet-950 overflow-hidden">
      {/* Decorative Glows */}
      <div className="absolute right-0 top-0 h-[350px] w-[350px] rounded-full bg-indigo-600/20 blur-[90px]" />
      <div className="relative z-10">
        <div className="mb-8 flex items-center gap-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3"><GraduationCap size={24} /></div>
          <div>
            <h1 className="text-lg font-black">FastTutors</h1>
            <p className="text-[10px] text-indigo-400 uppercase tracking-wider">Educator Workspace</p>
          </div>
        </div>
        <h2 className="text-3xl font-black mb-3">Teach. Inspire. <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-fuchsia-400">Earn More.</span></h2>
        <p className="text-sm text-slate-400 leading-relaxed">Welcome back to your instructional dashboard.</p>
      </div>

      <div className="relative z-10 grid grid-cols-3 gap-3 mt-10">
        <StatsCard title="15K+" subtitle="Students Matched" />
        <StatsCard title="2K+" subtitle="Verified Tutors" />
        <StatsCard title="₹50L+" subtitle="Total Payouts" />
      </div>
    </div>
  );
}