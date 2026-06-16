// src/modules/home/components/becomeTutor/TutorBenefits.jsx

import { motion } from "framer-motion";

import {
  Wallet,
  Clock3,
  Users,
  BadgeCheck,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

export default function TutorBenefits() {

  const benefits = [
    {
      icon: Wallet,
      title:
        "Earn on Your Terms",
      description:
        "Set your own pricing, teach online or offline, and build a stable tutoring income.",
      stat:
        "₹80K+ Potential",
    },

    {
      icon: Clock3,
      title:
        "Flexible Schedule",
      description:
        "Choose your preferred timings and availability without fixed working hours.",
      stat:
        "100% Flexible",
    },

    {
      icon: Users,
      title:
        "Verified Student Leads",
      description:
        "Connect with serious parents and students actively searching for tutors.",
      stat:
        "10K+ Students",
    },

    {
      icon:
        BadgeCheck,
      title:
        "Build Your Reputation",
      description:
        "Grow ratings, reviews, and trust while becoming a top tutor in your subject.",
      stat:
        "Trusted Platform",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-16 md:py-24">

      {/* Glow */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.08, 0.15, 0.08],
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

            <Sparkles
              size={16}
              className="text-slate-700"
            />

            <span className="text-sm font-semibold text-slate-700">
              Why Tutors Love FastTutors
            </span>
          </motion.div>

          {/* Heading */}
          <h2 className="mt-6 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Everything you need to{" "}

            <span className="bg-gradient-to-r from-slate-900 to-slate-500 bg-clip-text text-transparent">
              grow your tutoring career
            </span>
          </h2>

          {/* Description */}
          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
            FastTutors helps tutors
            connect with students,
            manage schedules, and
            earn more with a modern
            tutoring ecosystem.
          </p>
        </motion.div>

        {/* BENEFITS GRID */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          {benefits.map(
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
                      index * 0.08,
                  }}
                  whileHover={{
                    y: -10,
                    scale: 1.02,
                  }}
                  className="group relative overflow-hidden rounded-[36px] border border-slate-200 bg-white p-6 shadow-[0_10px_35px_rgba(15,23,42,0.04)] transition-all duration-500 hover:shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:p-7"
                >

                  {/* Glow */}
                  <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-slate-100 opacity-0 blur-[70px] transition duration-500 group-hover:opacity-100" />

                  {/* Number */}
                  <motion.div
                    whileHover={{
                      scale:
                        1.08,
                    }}
                    className="absolute right-6 top-6 text-5xl font-black text-slate-100"
                  >
                    0
                    {
                      index +
                      1
                    }
                  </motion.div>

                  {/* Icon */}
                  <motion.div
                    whileHover={{
                      rotate: 6,
                      scale: 1.08,
                    }}
                    transition={{
                      duration: 0.25,
                    }}
                    className="flex h-16 w-16 items-center justify-center rounded-[24px] border border-slate-200 bg-slate-50"
                  >

                    <Icon
                      size={28}
                      className="text-slate-800"
                    />
                  </motion.div>

                  {/* Stat */}
                  <motion.div
                    whileHover={{
                      scale:
                        1.04,
                    }}
                    className="mt-6 inline-flex rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700"
                  >
                    {
                      item.stat
                    }
                  </motion.div>

                  {/* Title */}
                  <h3 className="mt-6 text-xl font-black text-slate-900">
                    {
                      item.title
                    }
                  </h3>

                  {/* Description */}
                  <p className="mt-4 leading-7 text-slate-600">
                    {
                      item.description
                    }
                  </p>

                  {/* Footer */}
                  <motion.div
                    whileHover={{
                      x: 4,
                    }}
                    className="mt-8 flex items-center gap-2 text-sm font-semibold text-slate-800"
                  >

                    Learn More

                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </motion.div>
                </motion.div>
              );
            }
          )}
        </div>

        {/* BOTTOM HIGHLIGHT */}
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
          whileHover={{
            y: -5,
          }}
          className="mt-16 overflow-hidden rounded-[40px] border border-slate-200 bg-white shadow-[0_15px_40px_rgba(15,23,42,0.05)]"
        >

          <div className="flex flex-col gap-8 p-6 md:p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">

            <div className="max-w-2xl">

              <h3 className="text-2xl font-black text-slate-900 sm:text-3xl">
                Join thousands of tutors already teaching with FastTutors
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Start building your
                teaching brand,
                receive verified
                student leads, and
                grow your income
                with a platform
                built for modern
                tutors.
              </p>
            </div>

            <motion.div
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat:
                  Infinity,
              }}
              className="rounded-[30px] bg-slate-900 px-8 py-6 text-white shadow-xl"
            >

              <p className="text-sm text-slate-300">
                Average Monthly Earnings
              </p>

              <h2 className="mt-2 text-3xl font-black sm:text-4xl">
                ₹25K+
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Based on active tutors
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}