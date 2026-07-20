// src/modules/auth/components/login/LoginBanner.jsx

import { GraduationCap, Sparkles, TrendingUp, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginBanner() {
  return (
    <div className="hidden lg:flex relative overflow-hidden bg-[#0c0a21] p-10 flex-col justify-between border-r border-violet-950">

      {/* Premium Deep Aurora Glows */}
      <div className="absolute top-0 left-0 h-[350px] w-[350px] rounded-full bg-indigo-600/15 blur-[100px]" />
      <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-fuchsia-600/15 blur-[100px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.02),transparent_40%)]" />

      {/* Top Content Stack */}
      <div className="relative z-10">
        
        {/* Core Branding Alignment */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-3 mb-10"
        >
          <div className="flex items-center justify-center h-11 w-11 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 shadow-md">
            <GraduationCap className="text-white" size={22} />
          </div>
          <div>
            <h1 className="text-xl font-black text-white tracking-tight">
              FastTutors
            </h1>
            <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">
              Educator Console
            </p>
          </div>
        </motion.div>

        {/* Focus Chip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-5"
        >
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-[10px] font-bold text-indigo-300 uppercase tracking-wider">
            <Sparkles size={11} className="text-fuchsia-400" />
            Tutor Login Portal
          </span>
        </motion.div>

        {/* Value Messaging Context */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="max-w-md"
        >
          <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight tracking-tight mb-4">
            Elevate Your{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
              Teaching Career
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-medium space-y-2">
            Welcome back to your dashboard. Sign in to seamlessly organize upcoming local batches, customize your hourly dynamic pricing rates, interface securely with parents, and track your ongoing milestone earnings on the go.
          </p>
        </motion.div>
      </div>

      {/* Bottom Structural Grid Data */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="relative z-10 grid grid-cols-2 gap-4 mt-12"
      >
        <motion.div
          whileHover={{ y: -3 }}
          className="group relative overflow-hidden rounded-xl border border-white/5 bg-white/[0.02] p-4 backdrop-blur-md transition-all duration-200 hover:bg-white/[0.04]"
        >
          <div className="flex items-center justify-between mb-3">
            <Users className="text-indigo-400" size={20} />
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <h3 className="text-xl font-black text-white tracking-tight">50K+</h3>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">
            Classes Scheduled
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -3 }}
          className="group relative overflow-hidden rounded-xl border border-white/5 bg-white/[0.02] p-4 backdrop-blur-md transition-all duration-200 hover:bg-white/[0.04]"
        >
          <div className="flex items-center justify-between mb-3">
            <TrendingUp className="text-fuchsia-400" size={20} />
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <h3 className="text-xl font-black text-white tracking-tight">100%</h3>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">
            Payout Guarantee
          </p>
        </motion.div>
      </motion.div>
      
    </div>
  );
}