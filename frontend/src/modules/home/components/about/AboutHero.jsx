// src/modules/home/components/about/AboutHero.jsx

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import aboutHero from "../../../../assets/about/about-hero.png";
import { ArrowRight, GraduationCap, Users, ShieldCheck, Sparkles, Star } from "lucide-react";

export default function AboutHero() {
  const stats = [
    { value: "10K+", label: "Students Mapped", icon: Users },
    { value: "2K+", label: "Verified Tutors", icon: ShieldCheck },
    { value: "4.9★", label: "Average Rating", icon: Star },
  ];

  return (
    <section className="relative overflow-hidden bg-slate-50 border-b border-slate-200/50">
      
      {/* BRAND GRADIENT MASK BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/40 via-white to-sky-50/40" />
      
      {/* VISUAL LIGHT GLOW ANCHORS */}
      <div className="absolute left-[-10%] top-10 h-[300px] w-[300px] rounded-full bg-indigo-400/10 blur-[80px]" />
      <div className="absolute right-[-5%] top-0 h-[350px] w-[350px] rounded-full bg-sky-400/10 blur-[100px]" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 py-12 sm:py-20 lg:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* LEFT COLUMN: HERO INFORMATION FRAME */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left max-w-2xl mx-auto lg:mx-0"
          >
            {/* SPARK FEATURE BADGE */}
            <div className="inline-flex items-center gap-2 rounded-lg border border-indigo-100 bg-white px-3 py-1.5 shadow-sm">
              <Sparkles size={14} className="text-indigo-600 animate-pulse" />
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                About FastTutors
              </span>
            </div>

            {/* SEED CONTAINER HEADLINE */}
            <h1 className="mt-6 text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.1]">
              Building the future of{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-700 to-sky-600 bg-clip-text text-transparent">
                smarter learning
              </span>
            </h1>

            {/* DESCRIPTION META COPY */}
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-500 font-medium">
              FastTutors helps parents discover trusted educators while empowering professional tutors to build meaningful teaching careers. We believe learning should be structured, accessible, and inspiring for every student.
            </p>

            {/* CALL TO ACTION BUTTON BAR */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <Link
                to="/find-tutors"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-xs font-bold text-white shadow-md hover:bg-slate-800 transition-all"
              >
                Find a Tutor
                <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              <Link
                to="/become-tutor"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition-all"
              >
                Become a Tutor
              </Link>
            </div>

            {/* CORE VALUE PILLS MATRIX */}
            <div className="mt-8 pt-8 border-t border-slate-200/60 flex flex-wrap justify-center lg:justify-start gap-2">
              {["Verified Profiles", "1-on-1 Frameworks", "Flexible Class Tuning"].map((item) => (
                <span
                  key={item}
                  className="rounded-md bg-white border border-slate-200/60 px-2.5 py-1 text-[14px] font-bold text-slate-600 shadow-xs"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* RIGHT COLUMN: HERO VISUAL SHOWCASE COMPONENT (SCALED DOWN) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative flex justify-center w-full mx-auto"
          >
            {/* 
              SCALING CORRECTIONS APPLIED BELOW:
              - Mobile/Tablet: Changed from full max-w-lg to a highly compact max-w-[280px] (~25% scaling reduction feel)
              - Desktop (lg): Constrained from full width down to a clean max-w-[340px] (~50% layout footprint reduction)
            */}
            <div className="relative w-full max-w-[280px] lg:max-w-[340px] aspect-[4/5] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-xl group">
              
              <img
                src={aboutHero}
                alt="FastTutors Learning Experience Platform"
                className="w-full h-full object-cover transition duration-500 group-hover:scale-102"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />

              {/* OVERLAY GLASS DATA CARD: LEFT ANCHOR */}
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute left-3 top-3 rounded-xl border border-white/40 bg-white/90 p-2 shadow-lg backdrop-blur-md max-w-[110px]"
              >
                <p className="text-[11px] uppercase tracking-wider text-slate-600 font-bold">Verified Network</p>
                <h3 className="text-xs font-black text-slate-900 mt-0.5">2,000+ Tutors</h3>
              </motion.div>

              {/* OVERLAY GLASS DATA CARD: RIGHT ANCHOR */}
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 4, delay: 0.5, ease: "easeInOut" }}
                className="absolute right-3 top-3 rounded-xl border border-white/40 bg-white/90 px-2 py-1.5 shadow-lg backdrop-blur-md flex items-center gap-1"
              >
                <Star size={20} className="text-amber-500 fill-amber-500" />
                <h4 className="text-[15px] font-black text-slate-900">4.9</h4>
              </motion.div>

              {/* SYSTEM CAPABILITY BANNER AT ANCHOR BASE */}
              <div className="absolute bottom-3 inset-x-3 rounded-xl border border-white/20 bg-white/95 p-2.5 shadow-xl backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-indigo-700 text-white shadow-sm">
                    <GraduationCap size={14} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-[14px] font-black text-slate-900 tracking-tight truncate">
                      India's Premium Tutors
                    </h4>
                    <p className="text-[13px] text-slate-500 font-medium truncate">
                      Personalized 1-on-1 matches
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}