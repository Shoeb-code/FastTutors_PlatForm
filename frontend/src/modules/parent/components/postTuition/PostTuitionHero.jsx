import { motion } from "framer-motion";
import heroImage from "../../../../assets/images/do.jpg";
import { GraduationCap, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

export default function PostTuitionHero() {
  return (
    <section className="bg-slate-50 px-3 py-4 md:px-6 lg:px-8">
      <div className="mx-auto max-w-[1400px] overflow-hidden rounded-3xl bg-slate-900 shadow-xl shadow-slate-900/10">
        <div className="grid items-stretch grid-cols-1 lg:grid-cols-2">
          
          {/* IMAGE PANEL - 30% DEEPER MOBILE COMPRESSION */}
          <motion.div 
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative min-h-[90px] sm:min-h-[160px] lg:min-h-full overflow-hidden"
          >
            <img
              src={heroImage}
              alt="Education Workspace"
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Gradient Overlay Mask */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-slate-900/20 lg:to-slate-900" />

            {/* Floating Trust Metrics Card */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-4 left-4 hidden rounded-xl border border-white/[0.08] bg-slate-950/40 p-3 backdrop-blur-md md:block will-change-transform"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
                  <GraduationCap size={18} />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white tracking-tight">
                    25K+ Verified Tutors
                  </h3>
                  <p className="text-[10px] text-slate-300">
                    Personalized matching metrics per student
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* CONTENT SIDE */}
          <div className="flex flex-col justify-center bg-slate-900 p-4 sm:p-8 lg:p-14">
            <div>
              
              {/* Trust Badge */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1"
              >
                <Sparkles size={12} className="text-amber-400" />
                <span className="text-[10px] font-bold text-emerald-300 tracking-wide uppercase">
                  Trusted by thousands of parents
                </span>
              </motion.div>

              {/* Title Header */}
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mt-3 text-xl font-black leading-tight text-white sm:text-3xl lg:text-[42px] lg:leading-[1.15]"
              >
                Find the
                <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-200 bg-clip-text text-transparent">
                  {" "}perfect tutor{" "}
                </span>
                for your child
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-2 text-xs leading-relaxed text-slate-300 sm:mt-4 sm:text-sm"
              >
                Post your requirement instantly. Interface directly with vetted local educators for home tuition, remote classrooms, and custom exam strategies.
              </motion.p>

              {/* Trust Index List */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-4 space-y-2 sm:space-y-3"
              >
                <TrustItem text="Verified academic background checkpoints" />
                <TrustItem text="Hybrid options (Online & local home classrooms)" />
                <TrustItem text="Algorithmic tutor deployment in minutes" />
              </motion.div>

              {/* Bottom Quick-Action Interactive Card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                whileHover={{ y: -2 }}
                className="mt-5 flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.03] p-3 sm:p-4 backdrop-blur-md cursor-pointer group hover:bg-white/[0.05] transition-colors duration-300 will-change-transform"
              >
                <div>
                  <h4 className="text-xs font-bold text-white tracking-tight sm:text-sm">
                    Start posting tuition requirements
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    Takes under 2 minutes to deploy
                  </p>
                </div>
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-slate-900 transition-transform duration-300 group-hover:translate-x-1 sm:h-10 sm:w-10">
                  <ArrowRight size={14} className="sm:size-4" />
                </div>
              </motion.div>

            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}

function TrustItem({ text }) {
  return (
    <motion.div 
      whileHover={{ x: 3 }}
      className="flex items-center gap-2.5 cursor-default will-change-transform"
    >
      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
        <CheckCircle2 size={12} />
      </div>
      <span className="text-[11px] font-semibold text-slate-200 sm:text-sm">
        {text}
      </span>
    </motion.div>
  );
}