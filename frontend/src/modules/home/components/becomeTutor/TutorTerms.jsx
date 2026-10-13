// src/modules/home/components/becomeTutor/TutorTerms.jsx

import { motion } from "framer-motion";
import { ShieldCheck, CheckCircle2, Award, Users, Lock } from "lucide-react";

export default function TutorTerms() {
  const standards = [
    {
      title: "Educator Verification",
      subtitle: "Baseline requirements to earn your badge",
      icon: ShieldCheck,
      items: [
        "Verified academic credentials & degrees",
        "Valid government photo identification",
        "Clear subject-matter proficiency check",
      ],
    },
    {
      title: "Teaching Excellence",
      subtitle: "Delivering quality 1-on-1 sessions",
      icon: Award,
      items: [
        "Punctual attendance for all scheduled classes",
        "Personalized lesson plans per student needs",
        "Respectful, transparent parent communication",
      ],
    },
    {
      title: "Community Safety",
      subtitle: "Maintaining a trusted environment",
      icon: Lock,
      items: [
        "Strict adherence to child safety protocols",
        "Accurate representation of experience levels",
        "Zero hidden fees or unauthorized solicitations",
      ],
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-28 border-b border-slate-200/80">
      
      {/* Background Subtle Gradient */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />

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
            <ShieldCheck size={14} className="text-[#0606cc]" />
            <span className="text-xs font-semibold text-slate-700 tracking-wide">
              Trust & Quality Benchmarks
            </span>
          </div>

          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-slate-900 leading-[1.2]">
            Built on transparency & <span className="text-[#0606cc]">mutual respect</span>
          </h2>

          <p className="mt-3 text-base text-slate-600 font-normal">
            Our clear standards ensure an elite, high-trust environment where serious tutors thrive.
          </p>
        </motion.div>

        {/* 3 SPACIOUS STANDARDS CARDS */}
        <div className="mt-12 sm:mt-16 grid gap-6 lg:grid-cols-3 items-stretch">
          {standards.map((col, index) => {
            const Icon = col.icon;
            return (
              <motion.div
                key={col.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.45 }}
                whileHover={{ y: -5 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-8 shadow-xs hover:shadow-xl hover:border-slate-300 transition-all duration-300"
              >
                <div>
                  {/* Top Icon & Titles */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#0606cc] border border-blue-100/60 transition-transform group-hover:scale-105">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold tracking-tight text-slate-900">
                    {col.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-500 font-normal">
                    {col.subtitle}
                  </p>

                  {/* Bullet Points with Generous Space */}
                  <div className="mt-6 space-y-3 pt-2">
                    {col.items.map((item) => (
                      <div key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#0606cc]" />
                        <span className="text-xs sm:text-sm leading-relaxed text-slate-600 font-normal">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-400">
                  <span>Standard Verified</span>
                  <span className="text-emerald-600 font-bold">100% Guaranteed</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* TRUST ACCREDITATION STRIP */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-12 sm:mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 rounded-3xl border border-slate-200/90 bg-slate-50/70 p-6 sm:p-8"
        >
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-emerald-600 border border-slate-200/80 shadow-2xs">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-slate-900">
                100% Verified Community Protection
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 font-normal mt-0.5">
                Every tutor and student on FastTutors passes identity and phone verification checkpoints.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-xs font-bold text-slate-700 shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              99.8% Safety Satisfaction
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}