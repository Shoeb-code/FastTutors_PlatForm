import { motion } from "framer-motion";
import { ShieldCheck, BadgeCheck, FileText, Ban, CheckCircle2, CircleX } from "lucide-react";

export default function TutorTerms() {
  const requirements = [
    "Provide accurate educational and personal credentials",
    "Maintain respectful, transparent communication loops",
    "Complete identity and verification checkpoints",
    "Adhere explicitly to FastTutors platform guidelines",
  ];

  const responsibilities = [
    "Attend scheduled classes punctually and professionally",
    "Keep immediate availability profiles updated",
    "Maintain exceptional teaching quality and syllabus focus",
    "Avoid misleading claims regarding credentials or success metrics",
  ];

  const prohibited = [
    "Fabricating profiles, qualifications, or experience levels",
    "Engaging in unprofessional behavior with clients",
    "Spamming inquiries or misrepresenting hourly rates",
    "Bypassing platform framework or security layers",
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-slate-50 py-16 md:py-24">
      
      {/* Dynamic Background Glow Layer */}
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.08, 0.15, 0.08],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-0 top-12 h-[350px] w-[350px] rounded-full bg-slate-200/60 blur-[100px] will-change-transform"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        
        {/* HEADER BLOCK */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* Badge */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 shadow-sm"
          >
            <ShieldCheck size={14} className="text-blue-600" />
            <span className="text-xs font-bold text-slate-700 tracking-wide">
              Terms & Guidelines
            </span>
          </motion.div>

          {/* Heading */}
          <h2 className="mt-6 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Tutor standards &{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              platform expectations
            </span>
          </h2>

          {/* Description */}
          <p className="mt-4 text-sm leading-relaxed text-slate-500 sm:text-base">
            FastTutors is built on quality match telemetry and verified trust metrics. 
            Here is the functional baseline expected from our active tutor network.
          </p>
        </motion.div>

        {/* GUIDELINES GRID */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
          
          {/* 1. REQUIREMENTS CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -8 }}
            className="group flex flex-col overflow-hidden rounded-[32px] border border-slate-200/70 bg-white shadow-sm hover:shadow-xl hover:shadow-slate-100/80 transition-all duration-300"
          >
            <div className="border-b border-slate-100 bg-slate-50/50 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-transform duration-300 group-hover:scale-105">
                <BadgeCheck size={22} />
              </div>
              <h3 className="mt-5 text-[15px] sm:text-[19px] font-black tracking-tight text-slate-900">
                Onboarding Requirements
              </h3>
              <p className="mt-1 text-[14px] sm:text-[17px] text-slate-500">
                Prerequisites before launching your tutor portal.
              </p>
            </div>
            <div className="space-y-4 p-6 flex-1">
              {requirements.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-emerald-600" />
                  <p className="text-[14px] sm:text-[16px] leading-relaxed text-slate-600 sm:text-sm">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 2. RESPONSIBILITIES CARD (SPOTLIGHT) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08, duration: 0.5 }}
            whileHover={{ y: -8 }}
            className="group flex flex-col overflow-hidden rounded-[32px] border border-slate-950 bg-slate-950 text-white shadow-xl shadow-indigo-950/20 transition-all duration-300"
          >
            <div className="border-b border-white/[0.08] bg-white/[0.02] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-indigo-400 transition-transform duration-300 group-hover:scale-105">
                <FileText size={22} />
              </div>
              <h3 className="mt-5 text-[15px] sm:text-[19px] font-black tracking-tight">
                Tutor Responsibilities
              </h3>
              <p className="mt-1 text-[14px] sm:text-[17px] text-slate-400">
                Core behavioral guidelines during active classes.
              </p>
            </div>
            <div className="space-y-4 p-6 flex-1">
              {responsibilities.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-emerald-400" />
                  <p className="text-[14px] sm:text-[16px] leading-relaxed text-slate-300 sm:text-sm">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 3. RESTRICTIONS CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16, duration: 0.5 }}
            whileHover={{ y: -8 }}
            className="group flex flex-col overflow-hidden rounded-[32px] border border-red-200 bg-white shadow-sm hover:shadow-xl hover:shadow-red-50/20 transition-all duration-300"
          >
            <div className="border-b border-red-50 bg-red-50/30 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600 transition-transform duration-300 group-hover:scale-105">
                <Ban size={22} />
              </div>
              <h3 className="mt-5 text-[15px] sm:text-[19px] font-black tracking-tight text-slate-900">
                Prohibited Conduct
              </h3>
              <p className="mt-1 text-[14px] sm:text-[17px] text-slate-400">
                Parameters that trigger account suspension cascades.
              </p>
            </div>
            <div className="space-y-4 p-6 flex-1">
              {prohibited.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CircleX size={20} className="mt-0.5 shrink-0 text-red-500" />
                  <p className="text-[14px] sm:text-[16px] leading-relaxed text-slate-600 sm:text-sm">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* BOTTOM METRIC TRUST FOOTER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-16 overflow-hidden rounded-[32px] border border-slate-200/70 bg-white p-6 shadow-lg shadow-slate-100/50 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h3 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Why these metrics matter
              </h3>
              <p className="mt-2 text-[14px] sm:text-[17px] leading-relaxed text-slate-600 sm:text-sm">
                Enforcing explicit platform rules protects professional tutors from unfair bidding pools, 
                retains higher-ticket clientele, and secures matching longevity.
              </p>
            </div>

            {/* Simulated Trust Rating Widget */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-full rounded-2xl bg-slate-900 p-5 text-white shadow-xl shadow-slate-900/10 sm:w-auto sm:min-w-[240px]"
            >
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Network Trust Index
              </p>
              <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
                99.4%
              </h2>
              <p className="mt-1 text-[10px] text-slate-500">
                Verified, risk-mitigated interactions
              </p>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}