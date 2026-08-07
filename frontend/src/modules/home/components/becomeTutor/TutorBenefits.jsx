import { motion } from "framer-motion";
import { Wallet, Clock3, Users, BadgeCheck, Sparkles, ArrowUpRight } from "lucide-react";

export default function TutorBenefits() {
  const benefits = [
    {
      icon: Wallet,
      title: "Earn on Your Terms",
      description: "Set your own pricing, teach online or offline, and build a stable tutoring income.",
      stat: "₹80K+ Potential",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "group-hover:border-blue-200",
    },
    {
      icon: Clock3,
      title: "Flexible Schedule",
      description: "Choose your preferred timings and availability without fixed working hours.",
      stat: "100% Flexible",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      borderColor: "group-hover:border-emerald-200",
    },
    {
      icon: Users,
      title: "Verified Leads",
      description: "Connect with serious parents and students actively searching for local and online tutors.",
      stat: "10K+ Students",
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      borderColor: "group-hover:border-indigo-200",
    },
    {
      icon: BadgeCheck,
      title: "Build Reputation",
      description: "Grow ratings, reviews, and trust while becoming a top-rated tutor in your subject.",
      stat: "Trusted Platform",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "group-hover:border-purple-200",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-16 md:py-24">
      {/* Dynamic Background Glows */}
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
        className="absolute right-0 top-12 h-[350px] w-[350px] rounded-full bg-indigo-100/40 blur-[100px] will-change-transform"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        
        {/* HEADER SECTION */}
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
            <Sparkles size={14} className="text-blue-600" />
            <span className="text-xs font-bold text-slate-700 tracking-wide">
              Why Tutors Love FastTutors
            </span>
          </motion.div>

          {/* Title */}
          <h2 className="mt-6 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              scale your tutoring brand
            </span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-500 sm:text-base">
            We provide the tools, verified leads, and booking infrastructure so you can focus 
            entirely on delivering world-class instruction.
          </p>
        </motion.div>

        {/* BENEFITS GRID */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className={`group relative overflow-hidden rounded-[28px] border border-slate-200/70 bg-white p-6 transition-all duration-300 hover:shadow-xl hover:shadow-slate-100/80 ${item.borderColor}`}
              >
                {/* Background Card Hover Glow */}
                <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-slate-50/50 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100" />

                {/* Animated Index Card Number */}
                <div className="absolute right-6 top-6 text-4xl font-black tracking-tight text-slate-50 select-none transition-colors duration-300 group-hover:text-slate-100/70">
                  0{index + 1}
                </div>

                {/* Styled Icon Wrapper */}
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.bgColor} ${item.color} transition-transform duration-300 group-hover:scale-105`}>
                  <Icon size={22} />
                </div>

                {/* Stat Pill */}
                <div className="mt-6 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                  {item.stat}
                </div>

                {/* Content */}
                <h3 className="mt-5 text-[15px] sm:text-[19px] font-bold tracking-tight text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13px] sm:text-[15px]  leading-relaxed text-slate-500 sm:text-sm">
                  {item.description}
                </p>

                {/* Inline CTA Anchor */}
                <div className="mt-6 flex items-center gap-1.5 text-[13px] sm:text-[16px]  font-bold text-slate-800">
                  <span>Learn More</span>
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* BOTTOM TELEMETRY CTA SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 overflow-hidden rounded-[32px] border border-slate-200/70 bg-white p-6 shadow-lg shadow-slate-100/50 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h3 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl lg:text-3xl">
                Join thousands of educators growing with FastTutors
              </h3>
              <p className="mt-2 text-[15px] sm:text-[17px]  leading-relaxed text-slate-500 sm:text-sm">

                Get discovered instantly by student networks, build trust reviews, and 
                securely claim tutoring packages tailored perfectly to your schedule.
              </p>
            </div>

            {/* Simulated Live Average Earnings Widget */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-full rounded-2xl bg-slate-900 p-5 text-white shadow-xl shadow-slate-900/10 sm:w-auto sm:min-w-[240px]"
            >
              <p className=" text-[14px] sm:text-[17px] font-bold uppercase tracking-wider text-slate-300">
                Average Active Earnings
              </p>
              <h2 className="mt-1 text-2xl font-black text-blue-500 tracking-tight sm:text-3xl">
                ₹25K + <span className="text-sm font-medium text-slate-300">/ month</span>
              </h2>
              <p className="mt-1 text-[14px] sm:text-[17px] text-slate-300">
                Based on current active tutor metrics
              </p>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}