import {
  GraduationCap,
  Users,
  BadgeCheck,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const stats = [
  {
    title: "Expert Tutors",
    value: 48000,
    suffix: "+",
    icon: GraduationCap,
  },
  {
    title: "Students",
    value: 21000,
    suffix: "+",
    icon: Users,
  },
  {
    title: "Sessions Completed",
    value: 280000,
    suffix: "+",
    icon: BadgeCheck,
  },
];

export default function AchievementSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1, // Trigger slightly earlier for better mobile feel
  });

  return (
    <section
      ref={ref}
      className="overflow-hidden bg-white px-4 py-12 sm:py-20 md:px-6"
    >
      <div className="mx-auto max-w-7xl">
        
        {/* Main Wrapper Container */}
        <div className="relative overflow-hidden rounded-3xl sm:rounded-[3rem] border border-slate-100 bg-gradient-to-br from-[#f8fbff] via-white to-[#fffaf7] p-5 sm:p-10 md:p-16 shadow-[0_30px_80px_rgba(15,23,42,0.04)]">
          
          {/* Ambient Background Blurs */}
          <div className="absolute -top-24 left-0 h-48 w-48 sm:h-72 sm:w-72 rounded-full bg-blue-100 blur-3xl opacity-70 pointer-events-none" />
          <div className="absolute bottom-0 right-0 h-48 w-48 sm:h-72 sm:w-72 rounded-full bg-orange-100 blur-3xl opacity-70 pointer-events-none" />

          <div className="relative grid gap-12 md:gap-20 md:grid-cols-2 items-center">
            
            {/* LEFT CONTENT BLOCK */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-left"
            >
              {/* Badge Element */}
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 shadow-sm">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs sm:text-sm font-semibold text-slate-700">
                  Trusted by Thousands
                </span>
              </div>

              {/* Heading */}
              <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-slate-900">
                Modern tutoring platform built for real results
              </h2>

              {/* Description Context */}
              <p className="mt-4 text-sm sm:text-base md:text-lg leading-relaxed text-slate-600">
                FastTutors connects students with verified teachers across academics, coding, music, fitness, and professional skills through a premium learning experience.
              </p>

              {/* Functional Mini List Feature Matrix */}
              <div className="mt-6 sm:mt-8 space-y-3.5">
                {[
                  "Verified & experienced tutors",
                  "Fast tutor matching",
                  "Flexible online & offline classes",
                  "Trusted learning ecosystem",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm">
                      <ArrowUpRight size={14} className="text-slate-800" />
                    </div>
                    <p className="text-sm sm:text-base font-semibold text-slate-700">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* RIGHT IMAGE FRAME */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative flex justify-center w-full"
            >
              {/* Image Dynamic Overlay Glow Ring */}
              <div className="absolute inset-0 m-auto h-[280px] w-[280px] sm:h-[400px] sm:w-[400px] rounded-full bg-gradient-to-br from-blue-300/20 to-orange-200/30 blur-3xl pointer-events-none" />

              {/* Main Graphics Display Asset */}
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200"
                alt="Students collaborating together"
                className="relative z-10 w-full aspect-[4/3] md:aspect-auto md:h-[520px] rounded-2xl sm:rounded-[2.5rem] object-cover shadow-xl md:shadow-2xl"
              />

              {/* Dynamic Floating Success Tag */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="absolute -bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 sm:gap-4 rounded-2xl border border-white/80 bg-white/90 px-4 sm:px-6 py-2.5 sm:py-4 shadow-xl backdrop-blur-md min-w-[160px] sm:min-w-[200px]"
              >
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 flex-shrink-0 items-center justify-center rounded-xl bg-emerald-50">
                  <BadgeCheck size={22} className="text-emerald-600" />
                </div>
                <div>
                  <p className="text-[10px] sm:text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Success Rate
                  </p>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                    98%
                  </h3>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* SaaS Core Analytical Data Metrics Grid Layout */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative mt-12 sm:mt-16 md:mt-20 grid gap-4 sm:grid-cols-2 md:grid-cols-3"
          >
            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/80 bg-white/60 p-5 sm:p-6 shadow-sm backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-center md:items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-slate-900">
                        {item.value.toLocaleString()}
                        {item.suffix}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-500">
                        {item.title}
                      </p>
                    </div>

                    <div className="flex h-11 w-11 sm:h-12 sm:w-12 flex-shrink-0 items-center justify-center rounded-xl bg-slate-50 border border-slate-100">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-slate-800" />
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}