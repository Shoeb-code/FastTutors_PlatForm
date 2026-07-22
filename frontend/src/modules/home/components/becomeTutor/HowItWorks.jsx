import { motion } from "framer-motion";
import { UserPlus, BadgeCheck, BookOpen, IndianRupee, Sparkles } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Create Profile",
      description: "Sign up and build your tutor showcase with subjects, credentials, and custom scheduling options.",
      icon: UserPlus,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      step: "02",
      title: "Get Verified",
      description: "Complete our standard credential check to build immediate trust parameters with parents.",
      icon: BadgeCheck,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      step: "03",
      title: "Receive Leads",
      description: "Get targeted match notifications matching your immediate proximity, pricing, and subjects.",
      icon: BookOpen,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      step: "04",
      title: "Teach & Earn",
      description: "Instruct clients online or locally, stack high reviews, and claim direct platform payouts.",
      icon: IndianRupee,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-16 md:py-24">
      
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
        className="absolute left-0 top-12 h-[350px] w-[350px] rounded-full bg-slate-200/50 blur-[100px] will-change-transform"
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
          {/* Section Indicator Badge */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 shadow-sm"
          >
            <Sparkles size={14} className="text-blue-600" />
            <span className="text-xs font-bold text-slate-700 tracking-wide">
              Simple Pipeline
            </span>
          </motion.div>

          {/* Headline Typography */}
          <h2 className="mt-6 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Start teaching in{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              4 frictionless steps
            </span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-500 sm:text-base">
            FastTutors provides an immediate launch track. Set your preferences, claim matching client inquiries, 
            and elevate your educational career.
          </p>
        </motion.div>

        {/* UNIFIED FULLY RESPONSIVE FLOW GRID */}
        <div className="mt-16 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className="group relative rounded-[28px] border border-slate-200/70 bg-white p-6 shadow-sm hover:shadow-xl hover:shadow-slate-100/80 transition-all duration-300"
              >
                {/* Flow Step Telemetry Overlay Badge */}
                <div className="absolute right-6 top-6 text-3xl font-black tracking-tight text-slate-900 select-none group-hover:text-slate-700/70 transition-colors duration-300">
                  {item.step}
                </div>

                {/* Micro Icon Framing Panel */}
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.bgColor} ${item.color} transition-transform duration-300 group-hover:scale-105`}>
                  <Icon size={22} />
                </div>

                {/* Sub-Badging Status Details */}
                <div className="mt-6">
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[12px] sm:text-[14px]  font-bold tracking-wider text-slate-600 uppercase">
                    Phase {item.step}
                  </span>
                </div>

                {/* Step Metadata Card Body */}
                <h3 className="mt-4 text-[15px] sm:text-[19px] font-bold tracking-tight text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] sm:text-[16px] leading-relaxed text-slate-500 sm:text-sm">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* BOTTOM METRIC SIGNUP INCENTIVE BOX */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-16 overflow-hidden rounded-[32px] border border-slate-200/70 bg-white p-6 shadow-lg shadow-slate-100/50 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h3 className="text-[16px] sm:text-[21px] font-bold tracking-tight text-slate-900 sm:text-2xl">
                Ready to spin up your student portal?
              </h3>
              <p className="mt-2 text-[14px] sm:text-[16px] leading-relaxed text-slate-500 sm:text-sm">
                Complete your baseline onboarding application sequence today and activate direct access matching metrics 
                targeting active local pools instantly.
              </p>
            </div>

            {/* Simulated Speed Verification Metric */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="w-full rounded-2xl bg-slate-900 p-5 text-white shadow-xl shadow-slate-900/10 sm:w-auto sm:min-w-[240px]"
            >
              <p className="text-[13px] font-bold uppercase tracking-wider text-slate-400">
                Setup Execution Window
              </p>
              <h2 className="mt-1 text-[20px] sm:text-[23px] font-black tracking-tight sm:text-3xl">
                &lt; 10 Mins
              </h2>
              <p className="mt-1 text-[14px] text-slate-300">
                Optimized mobile setup wizard
              </p>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}