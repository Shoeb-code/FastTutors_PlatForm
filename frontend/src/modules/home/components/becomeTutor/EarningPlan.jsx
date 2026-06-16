// src/modules/home/components/becomeTutor/EarningPlan.jsx

import { motion } from "framer-motion";

import {
  IndianRupee,
  Coins,
  Wallet,
  TrendingUp,
  BadgeCheck,
} from "lucide-react";

export default function EarningPlan() {

  const earningPlans = [
    {
      title:
        "Starter Tutor",

      students:
        "5–10 Students",

      earning:
        "₹10K – ₹25K",

      description:
        "Perfect for part-time tutors beginning their teaching journey.",

      icon:
        Wallet,
    },

    {
      title:
        "Professional Tutor",

      students:
        "10–25 Students",

      earning:
        "₹25K – ₹60K",

      description:
        "Ideal for experienced tutors teaching multiple subjects or classes.",

      icon:
        TrendingUp,

      highlighted:
        true,
    },

    {
      title:
        "Top Tutor",

      students:
        "25+ Students",

      earning:
        "₹60K – ₹1L+",

      description:
        "Premium tutors with strong ratings, reviews, and FastCoins boosts.",

      icon:
        BadgeCheck,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-slate-50 py-16 md:py-24">

      {/* Glow */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.1, 0.18, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-slate-200 blur-[100px]"
      />

      <div className="relative mx-auto max-w-[1500px] px-5 md:px-8">

        {/* HEADER */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
          }}
          className="mx-auto max-w-3xl text-center"
        >

          {/* Badge */}
          <motion.div
            whileHover={{
              scale: 1.04,
            }}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm"
          >

            <IndianRupee
              size={16}
              className="text-slate-700"
            />

            <span className="text-sm font-semibold text-slate-700">
              Tutor Earnings
            </span>
          </motion.div>

          {/* Heading */}
          <h2 className="mt-6 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Earn based on{" "}

            <span className="bg-gradient-to-r from-slate-900 to-slate-500 bg-clip-text text-transparent">
              your effort & expertise
            </span>
          </h2>

          {/* Description */}
          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
            Your income depends on
            experience, student count,
            subject demand, and
            consistency. Grow faster
            with better ratings and
            premium visibility.
          </p>
        </motion.div>

        {/* PLANS */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3">

          {earningPlans.map(
            (
              item,
              index
            ) => {

              const Icon =
                item.icon;

              return (
                <motion.div
                  key={
                    item.title
                  }
                  initial={{
                    opacity: 0,
                    y: 30,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay:
                      index * 0.12,
                  }}
                  whileHover={{
                    y: -10,
                    scale: 1.02,
                  }}
                  className={`group relative overflow-hidden rounded-[36px] border p-6 sm:p-8 transition-all duration-500 ${
                    item.highlighted
                      ? "border-slate-900 bg-slate-900 text-white shadow-[0_25px_60px_rgba(15,23,42,0.2)]"
                      : "border-slate-200 bg-white text-slate-900 shadow-sm hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)]"
                  }`}
                >

                  {/* Glow */}
                  <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-white/5 blur-[80px]" />

                  {/* Badge */}
                  {item.highlighted && (
                    <motion.div
                      initial={{
                        scale: 0.9,
                      }}
                      animate={{
                        scale: [1, 1.03, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat:
                          Infinity,
                      }}
                      className="absolute right-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-900 shadow-sm"
                    >
                      Most Popular
                    </motion.div>
                  )}

                  {/* Icon */}
                  <motion.div
                    whileHover={{
                      rotate: 6,
                      scale: 1.08,
                    }}
                    className={`flex h-16 w-16 items-center justify-center rounded-[22px] ${
                      item.highlighted
                        ? "bg-white/10"
                        : "border border-slate-200 bg-slate-50"
                    }`}
                  >
                    <Icon
                      size={30}
                    />
                  </motion.div>

                  {/* Title */}
                  <h3 className="mt-7 text-2xl font-black">
                    {
                      item.title
                    }
                  </h3>

                  {/* Students */}
                  <p
                    className={`mt-2 text-sm font-medium ${
                      item.highlighted
                        ? "text-slate-300"
                        : "text-slate-500"
                    }`}
                  >
                    {
                      item.students
                    }
                  </p>

                  {/* Earnings */}
                  <div className="mt-8">

                    <p
                      className={`text-sm ${
                        item.highlighted
                          ? "text-slate-400"
                          : "text-slate-500"
                      }`}
                    >
                      Estimated Monthly Earnings
                    </p>

                    <motion.h2
                      whileHover={{
                        scale: 1.03,
                      }}
                      className="mt-2 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl"
                    >
                      {
                        item.earning
                      }
                    </motion.h2>
                  </div>

                  {/* Description */}
                  <p
                    className={`mt-6 leading-7 ${
                      item.highlighted
                        ? "text-slate-300"
                        : "text-slate-600"
                    }`}
                  >
                    {
                      item.description
                    }
                  </p>

                  {/* Divider */}
                  <div
                    className={`my-8 border-t ${
                      item.highlighted
                        ? "border-white/10"
                        : "border-slate-200"
                    }`}
                  />

                  {/* Features */}
                  <div className="space-y-4">

                    {[
                      "Flexible schedule",
                      "Online & offline classes",
                      "Verified student leads",
                      "Performance-based growth",
                    ].map(
                      (
                        feature
                      ) => (
                        <motion.div
                          whileHover={{
                            x: 5,
                          }}
                          key={
                            feature
                          }
                          className="flex items-center gap-3"
                        >

                          <div
                            className={`h-2.5 w-2.5 rounded-full ${
                              item.highlighted
                                ? "bg-white"
                                : "bg-slate-900"
                            }`}
                          />

                          <span
                            className={`text-sm ${
                              item.highlighted
                                ? "text-slate-300"
                                : "text-slate-700"
                            }`}
                          >
                            {
                              feature
                            }
                          </span>
                        </motion.div>
                      )
                    )}
                  </div>
                </motion.div>
              );
            }
          )}
        </div>

        {/* BOTTOM CARD */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.2,
          }}
          whileHover={{
            y: -5,
          }}
          className="mt-14 rounded-[36px] border border-slate-200 bg-white p-6 shadow-sm md:p-10"
        >

          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

            <div className="max-w-2xl">

              <h3 className="text-2xl font-black text-slate-900 sm:text-3xl">
                Want to grow faster?
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Tutors using{" "}

                <span className="font-semibold text-slate-900">
                  FastCoins
                </span>{" "}

                can boost profile visibility,
                appear higher in search
                results, and attract more
                student inquiries.
              </p>
            </div>

            <motion.div
              whileHover={{
                scale: 1.03,
              }}
              className="flex items-center gap-4 rounded-[28px] bg-amber-50 px-6 py-5 shadow-sm"
            >

              <div className="flex h-16 w-16 items-center justify-center rounded-[22px] bg-white">
                <Coins
                  size={28}
                  className="text-amber-600"
                />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Premium Visibility
                </p>

                <h3 className="text-xl font-black text-slate-900">
                  FastCoins Boost
                </h3>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}