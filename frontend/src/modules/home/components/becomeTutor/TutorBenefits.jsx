// src/modules/home/components/becomeTutor/TutorBenefits.jsx

import { motion } from "framer-motion";
import { Wallet, Clock3, Users, Award, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import benefitImg from "../../../../assets/tutors/student-teacher3.webp";

export default function TutorBenefits() {
  const benefits = [
    {
      icon: Wallet,
      title: "Set Your Own Rates",
      description: "Direct student fee arrangements with zero commission cuts on your regular classes.",
      badge: "100% Retained",
    },
    {
      icon: Clock3,
      title: "Complete Flexibility",
      description: "You decide when, where, and how you teach—in-person home tuitions or virtual online sessions.",
      badge: "Your Schedule",
    },
    {
      icon: Users,
      title: "Verified Student Inquiries",
      description: "Skip cold outreach. Match with serious parents looking for subject experts in your area.",
      badge: "10,000+ Learners",
    },
    {
      icon: Award,
      title: "Reputation & Growth",
      description: "Earn verified badges, collect parent reviews, and rise to the top of local search listings.",
      badge: "Verified Badge",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-slate-50/60 py-16 sm:py-24 lg:py-28 border-b border-slate-200/80">
      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        
        {/* HEADER SECTION - CRISP & AIRY */}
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
              Why Teach With FastTutors
            </span>
          </div>

          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-slate-900 leading-[1.2]">
            Built for educators who <span className="text-[#0606cc]">value freedom</span>
          </h2>

          <p className="mt-3 text-base text-slate-600 font-normal">
            Everything you need to run your private tutoring practice with zero administrative headaches.
          </p>
        </motion.div>

        {/* BENTO GRID: IMAGE SPOTLIGHT + BENEFIT CARDS */}
        <div className="mt-12 sm:mt-16 grid gap-6 lg:grid-cols-12 items-stretch">
          
          {/* LEFT 5 COLS: DEDICATED IMAGE SHOWCASE CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm lg:col-span-5 flex flex-col justify-between min-h-[420px]"
          >
            {/* Image Container with Framing */}
            <div className="relative h-[280px] sm:h-[320px] w-full overflow-hidden bg-slate-100">
              <img
                src={benefitImg}
                alt="1-on-1 tutoring mentorship session"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent pointer-events-none" />

              {/* Floating Tag inside Image */}
              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-xs font-bold text-slate-800 shadow-sm">
                <CheckCircle2 size={13} className="text-[#0606cc]" />
                Direct 1-on-1 Mentorship
              </div>

              {/* Floating Bottom Info inside Image */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-xs font-medium text-slate-300">FastTutors Educator Experience</p>
                <h4 className="text-lg font-bold text-white mt-0.5">Focus on Teaching, Not Admin</h4>
              </div>
            </div>

            {/* Bottom Card Summary */}
            <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 bg-white">
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                Join an ecosystem crafted to give tutors respect, transparent client interactions, 
                and guaranteed payment autonomy.
              </p>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  Ready to step up?
                </span>
                <Link
                  to="/tutor-register?role=tutor"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0606cc] hover:text-[#0505a8] transition-colors"
                >
                  <span>Apply Now</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* RIGHT 7 COLS: 4 CLEAN SPACIOUS BENEFIT CARDS */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {benefits.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
                  whileHover={{ y: -4 }}
                  className="group relative flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs hover:shadow-xl hover:border-slate-300 transition-all duration-300"
                >
                  <div>
                    {/* Top row with icon & badge */}
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-[#0606cc] border border-blue-100/60 transition-transform group-hover:scale-105">
                        <Icon size={20} />
                      </div>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600">
                        {item.badge}
                      </span>
                    </div>

                    {/* Content */}
                    <h3 className="mt-5 text-lg font-bold tracking-tight text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 font-normal">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-3.5 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-[#0606cc] opacity-90 group-hover:opacity-100 transition-opacity">
                    <span>Verified Feature</span>
                    <CheckCircle2 size={13} />
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}