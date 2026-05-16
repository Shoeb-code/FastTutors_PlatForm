// src/modules/auth/components/login/LoginBanner.jsx

import { GraduationCap, Star, Users, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginBanner() {
  return (
    <div className="hidden lg:flex relative overflow-hidden bg-black p-14 flex-col justify-between border-r border-white/10">

      {/* Premium Background Glow */}
      <div className="absolute top-0 left-0 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent_30%)]" />

      {/* Top Section */}
      <div className="relative z-10">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-12"
        >
          <div className="flex items-center justify-center h-16 w-16 rounded-[24px] bg-gradient-to-br from-blue-600 to-cyan-500 shadow-[0_0_40px_rgba(59,130,246,0.4)]">
            <GraduationCap
              className="text-white"
              size={30}
            />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              FastTutors
            </h1>

            <p className="text-sm text-slate-400">
              Learn Faster. Grow Smarter.
            </p>
          </div>
        </motion.div>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 backdrop-blur-xl px-5 py-2 text-sm font-medium text-blue-300 mb-8">
            <Star size={15} />
            Trusted by 10,000+ students
          </span>
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-xl"
        >
          <h2 className="text-6xl font-bold text-white leading-[1.05] tracking-tight mb-6">
            Unlock Your
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent block">
              Full Potential
            </span>
          </h2>

          <p className="text-lg text-slate-400 leading-relaxed max-w-lg">
            Join thousands of learners connecting
            with verified tutors for personalized
            education, real-time guidance, and
            measurable progress.
          </p>
        </motion.div>
      </div>

      {/* Bottom Cards */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="relative z-10 grid grid-cols-2 gap-5 mt-16"
      >
        <motion.div
          whileHover={{ y: -6 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="group rounded-[30px] border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-7 hover:bg-white/[0.07] transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-5">
            <Users className="text-blue-400" size={28} />

            <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
          </div>

          <h3 className="text-4xl font-bold text-white">
            10K+
          </h3>

          <p className="mt-2 text-slate-400">
            Active Students
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -6 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="group rounded-[30px] border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-7 hover:bg-white/[0.07] transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-5">
            <BookOpen
              className="text-cyan-400"
              size={28}
            />

            <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
          </div>

          <h3 className="text-4xl font-bold text-white">
            5K+
          </h3>

          <p className="mt-2 text-slate-400">
            Expert Tutors
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}