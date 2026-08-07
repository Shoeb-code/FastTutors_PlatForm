import { motion } from "framer-motion";
import { IndianRupee, Coins, Wallet, TrendingUp, BadgeCheck, Check } from "lucide-react";

export default function EarningPlan() {
  const earningPlans = [
    {
      title: "Starter Tutor",
      students: "5–10 Students",
      earning: "₹10K – ₹25K",
      description: "Perfect for part-time tutors beginning their teaching journey.",
      icon: Wallet,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Professional Tutor",
      students: "10–25 Students",
      earning: "₹25K – ₹60K",
      description: "Ideal for experienced tutors teaching multiple subjects or classes.",
      icon: TrendingUp,
      color: "text-indigo-400",
      bgColor: "bg-white/10",
      highlighted: true,
    },
    {
      title: "Top Tutor",
      students: "25+ Students",
      earning: "₹60K – ₹1L+",
      description: "Premium tutors with strong ratings, reviews, and high platform visibility.",
      icon: BadgeCheck,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-slate-50 py-16 md:py-24">
      
      {/* Background Radial Glow */}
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
            <IndianRupee size={14} className="text-blue-600" />
            <span className="text-xs font-bold text-slate-700 tracking-wide">
              Tutor Earnings
            </span>
          </motion.div>

          {/* Heading */}
          <h2 className="mt-6 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Earn based on{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              your effort & expertise
            </span>
          </h2>

          {/* Description */}
          <p className="mt-4 text-sm leading-relaxed text-slate-500 sm:text-base">
            Your income scales directly with experience, student count, and consistency. 
            Grow your student base rapidly with high ratings and premium matching parameters.
          </p>
        </motion.div>

        {/* PLANS GRID */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {earningPlans.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[32px] border p-6 sm:p-8 transition-all duration-300 ${
                  item.highlighted
                    ? "border-slate-950 bg-slate-950 text-white shadow-xl shadow-indigo-950/20"
                    : "border-slate-200 bg-white text-slate-900 shadow-sm hover:shadow-xl hover:shadow-slate-100/80"
                }`}
              >
                {/* Background Card glow for the highlighted element */}
                {item.highlighted && (
                  <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-indigo-500/10 blur-[60px]" />
                )}

                <div>
                  {/* Card Header Row */}
                  <div className="flex items-center justify-between">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.bgColor} ${item.color} transition-transform duration-300 group-hover:scale-105`}>
                      <Icon size={22} />
                    </div>

                    {item.highlighted && (
                      <span className="rounded-full bg-indigo-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                        Most Popular
                      </span>
                    )}
                  </div>

                  {/* Title & Students Subhead */}
                  <h3 className="mt-6 text-[15px] sm:text-[19px] font-black tracking-tight">
                    {item.title}
                  </h3>
                  <p className={`mt-1 text-[14px] sm:text-[17px] font-semibold ${item.highlighted ? "text-slate-400" : "text-blue-600"}`}>
                    {item.students}
                  </p>

                  {/* Earnings Breakdown */}
                  <div className="mt-6 rounded-2xl bg-slate-50/50 p-4 border border-slate-100/60 dark:bg-white/[0.03] dark:border-white/[0.05]">
                    <p className={`text-[12px] sm:text-[17px] font-bold uppercase tracking-wider ${item.highlighted ? "text-slate-300" : "text-slate-700"}`}>
                      Est. Monthly Income
                    </p>
                    <h2 className="mt-0.5 text-[26px] sm:text-[35px] font-black text-pink-800 tracking-tight sm:text-3xl">
                      {item.earning}
                    </h2>
                  </div>

                  {/* Description */}
                  <p className={`mt-5 text-[15px] sm:text-[18px] leading-relaxed sm:text-sm ${item.highlighted ? "text-indigo-300" : "text-green-700"}`}>
                    {item.description}
                  </p>
                </div>

                <div>
                  {/* Divider */}
                  <div className={`my-6 border-t ${item.highlighted ? "border-white/[0.08]" : "border-slate-100"}`} />

                  {/* Feature Checks */}
                  <div className="space-y-3.5">
                    {[
                      "Flexible scheduling parameters",
                      "Online & offline classes",
                      "Direct student inquiries",
                      "Performance-based growth",
                    ].map((feature) => (
                      <div key={feature} className="flex items-center gap-3">
                        <div className={`flex h-4 w-4 items-center justify-center rounded-full ${item.highlighted ? "bg-indigo-500/20 text-indigo-400" : "bg-blue-50 text-blue-600"}`}>
                          <Check size={20} strokeWidth={3} />
                        </div>
                        <span className={`text-[14px] sm:text-[17px] font-medium ${item.highlighted ? "text-slate-300" : "text-slate-600"}`}>
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* BOTTOM METRIC CARD: FASTCOINS ENGAGEMENT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-14 overflow-hidden rounded-[32px] border border-slate-200/70 bg-white p-6 shadow-lg shadow-slate-100/50 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h3 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Want to accelerate your growth?
              </h3>
              <p className="mt-2 text-[14px] sm:text-[17px] leading-relaxed text-slate-600 sm:text-sm">
                Tutors using <span className="font-bold text-pink-700">FastCoins</span> can 
                boost profile parameters, rise high in student search indices, and double 
                the inflow of verified parent leads.
              </p>
            </div>

            {/* FastCoins Badge Widget */}
            <div className="flex items-center gap-4 rounded-2xl bg-amber-500/10 p-4 border border-amber-500/10 min-w-[240px]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-amber-600 shadow-sm">
                <Coins size={22} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-amber-800">
                  Premium Booster
                </p>
                <h3 className="text-base font-black text-slate-900">
                  FastCoins Boost
                </h3>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}