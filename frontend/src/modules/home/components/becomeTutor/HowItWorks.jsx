// src/modules/home/components/becomeTutor/HowItWorks.jsx

import { motion } from "framer-motion";
import { UserPlus, ShieldCheck, MessageSquare, IndianRupee, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import stepImg from "../../../../assets/tutors/student-teacher4.webp";

export default function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Create Profile",
      description: "Build your tutor card with your degrees, taught subjects, and preferred localities or online slots.",
      icon: UserPlus,
    },
    {
      step: "02",
      title: "Get Verified",
      description: "Submit basic ID and credentials to earn the FastTutors Verified badge within 24 hours.",
      icon: ShieldCheck,
    },
    {
      step: "03",
      title: "Receive Inquiries",
      description: "Get direct notifications from parents and students looking for tutors in your subject area.",
      icon: MessageSquare,
    },
    {
      step: "04",
      title: "Teach & Earn",
      description: "Conduct 1-on-1 home or virtual sessions and receive 100% of your tuition fees directly.",
      icon: IndianRupee,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-slate-50/60 py-16 sm:py-24 lg:py-28 border-b border-slate-200/80">
      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        
        {/* HEADER SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 shadow-2xs">
            <Sparkles size={14} className="text-[#0606cc]" />
            <span className="text-xs font-semibold text-slate-700 tracking-wide">
              How It Works
            </span>
          </div>

          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-slate-900 leading-[1.2]">
            Start teaching in <span className="text-[#0606cc]">4 simple steps</span>
          </h2>

          <p className="mt-3 text-base text-slate-600 font-normal">
            A frictionless path from registration to your first confirmed student booking.
          </p>
        </motion.div>

        {/* 4 HORIZONTAL / RESPONSIVE STEP CARDS */}
        <div className="mt-12 sm:mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
                whileHover={{ y: -5 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs hover:shadow-xl hover:border-slate-300 transition-all duration-300"
              >
                <div>
                  {/* Step Number & Icon Row */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-[#0606cc] border border-blue-100/60 transition-transform group-hover:scale-105">
                      <Icon size={20} />
                    </div>
                    <span className="text-2xl font-bold font-mono tracking-tight text-slate-300 group-hover:text-[#0606cc] transition-colors">
                      {item.step}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="mt-6 text-lg font-bold tracking-tight text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-slate-400 group-hover:text-slate-700 transition-colors">
                  <span>Step {item.step}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* DEDICATED VISUAL ONBOARDING BANNER WITH IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-12 sm:mt-16 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm"
        >
          <div className="grid lg:grid-cols-12 items-center">
            
            {/* Left Content Column */}
            <div className="p-7 sm:p-10 lg:p-12 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-xs font-semibold border border-emerald-200/60 mb-3">
                <CheckCircle2 size={13} />
                Average Onboarding Time: Under 10 Minutes
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-tight">
                Ready to meet your first student?
              </h3>

              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-normal max-w-xl">
                Create your profile today and connect with serious parents who are actively looking for private tutoring in your subject area.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  to="/tutor-register?role=tutor"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0606cc] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0505a8] transition-all"
                >
                  Create Tutor Profile
                  <ArrowRight size={16} />
                </Link>

                <span className="text-xs text-slate-400 text-center sm:text-left">
                  100% Free registration • No credit card required
                </span>
              </div>
            </div>

            {/* Right Image Frame Column */}
            <div className="relative h-[240px] sm:h-[300px] lg:h-full min-h-[280px] lg:col-span-5 bg-slate-100 overflow-hidden">
              <img
                src={stepImg}
                alt="Interactive teaching session"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent lg:bg-gradient-to-l lg:from-transparent lg:to-white/20 pointer-events-none" />

              {/* Floating Live Chip */}
              <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:bottom-4 rounded-2xl bg-white/95 backdrop-blur-md p-3.5 border border-slate-200/80 shadow-lg flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Match Speed</p>
                  <p className="text-xs font-bold text-slate-900">&lt; 4 Hours to First Lead</p>
                </div>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}