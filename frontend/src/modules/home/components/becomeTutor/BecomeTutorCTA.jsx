// src/modules/home/components/becomeTutor/BecomeTutorCTA.jsx

import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  ArrowRight,
  BadgeCheck,
  Users,
  IndianRupee,
  Sparkles,
} from "lucide-react";

export default function BecomeTutorCTA() {

  const stats = [
    {
      icon: Users,
      value: "10K+",
      label: "Students",
    },
    {
      icon: BadgeCheck,
      value: "2K+",
      label: "Verified Tutors",
    },
    {
      icon: IndianRupee,
      value: "₹80K+",
      label: "Monthly Potential",
    },
  ];

  return (
    <section className="bg-slate-50 px-5 py-20 md:px-8 md:py-28 overflow-hidden">

      <div className="mx-auto max-w-[1500px]">

        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
          className="relative overflow-hidden rounded-[42px] border border-slate-200 bg-white shadow-[0_25px_80px_rgba(15,23,42,0.08)]"
        >

          {/* BACKGROUND */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(15,23,42,0.05),transparent_30%)]" />

          <motion.div
            animate={{
              scale: [1, 1.08, 1],
              opacity: [0.15, 0.25, 0.15],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-0 top-0 h-[350px] w-[350px] rounded-full bg-slate-200 blur-[90px]"
          />

          <div className="relative grid items-center gap-14 p-6 sm:p-8 md:p-12 lg:grid-cols-2 lg:p-16">

            {/* LEFT */}
            <motion.div
              initial={{
                opacity: 0,
                x: -30,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.6,
              }}
              className="max-w-2xl"
            >

              {/* Badge */}
              <motion.div
                whileHover={{
                  scale: 1.03,
                }}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 shadow-sm"
              >
                <Sparkles
                  size={16}
                  className="text-slate-700"
                />

                <span className="text-sm font-semibold text-slate-700">
                  Start Your Tutoring Journey
                </span>
              </motion.div>

              {/* Heading */}
              <h2 className="mt-6 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl lg:leading-[1.1]">
                Ready to become a{" "}

                <span className="bg-gradient-to-r from-slate-700 to-slate-500 bg-clip-text text-transparent">
                  top tutor?
                </span>
              </h2>

              {/* Description */}
              <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                Join FastTutors and connect
                with thousands of students
                actively looking for trusted
                tutors. Teach online or
                offline, set your own pricing,
                and grow your professional
                teaching career.
              </p>

              {/* Features */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">

                {[
                  "Flexible teaching schedule",
                  "Verified student leads",
                  "Higher visibility with FastCoins",
                  "No joining fees",
                ].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{
                      opacity: 0,
                      y: 10,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay: index * 0.08,
                    }}
                    className="flex items-center gap-3"
                  >

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900 text-white shadow-md">

                      <BadgeCheck
                        size={16}
                      />
                    </div>

                    <span className="font-medium text-slate-700">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* CTA */}
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">

                <motion.div
                  whileHover={{
                    y: -4,
                    scale: 1.02,
                  }}
                  whileTap={{
                    scale: 0.98,
                  }}
                >
                  <Link
                    to="/tutor-register?role=tutor"
                    className="group inline-flex items-center justify-center gap-2 rounded-[24px] bg-slate-900 px-7 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-slate-800"
                  >
                    Become a Tutor

                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </motion.div>

                <motion.div
                  whileHover={{
                    y: -3,
                  }}
                  whileTap={{
                    scale: 0.98,
                  }}
                >
                  <Link
                    to="/"
                    className="inline-flex items-center justify-center rounded-[24px] border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-800 transition hover:bg-slate-100"
                  >
                    Explore Platform
                  </Link>
                </motion.div>
              </div>
            </motion.div>

            {/* RIGHT */}
            <motion.div
              initial={{
                opacity: 0,
                x: 30,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.6,
              }}
              className="relative"
            >

              {/* MAIN CARD */}
              <motion.div
                whileHover={{
                  y: -8,
                  scale: 1.01,
                }}
                transition={{
                  duration: 0.3,
                }}
                className="overflow-hidden rounded-[38px] border border-slate-200 bg-slate-900 text-white shadow-[0_20px_60px_rgba(15,23,42,0.25)]"
              >

                {/* TOP */}
                <div className="border-b border-white/10 p-6 sm:p-8">

                  <div className="flex items-center gap-4">

                    <img
                      src="https://ui-avatars.com/api/?name=Top+Tutor&background=ffffff&color=111827"
                      alt="Tutor"
                      className="h-16 w-16 rounded-[20px] sm:h-20 sm:w-20 sm:rounded-[24px]"
                    />

                    <div>
                      <h3 className="text-xl font-black sm:text-2xl">
                        Top Tutor
                      </h3>

                      <p className="text-sm text-slate-400 sm:text-base">
                        Mathematics • Science
                      </p>
                    </div>
                  </div>

                  {/* Earnings */}
                  <motion.div
                    whileHover={{
                      scale: 1.02,
                    }}
                    className="mt-8 rounded-[28px] bg-white/10 p-5 backdrop-blur-xl"
                  >
                    <p className="text-sm text-slate-400">
                      Monthly Earnings
                    </p>

                    <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
                      ₹52,000
                    </h2>

                    <p className="mt-2 text-sm text-emerald-400">
                      +18% this month
                    </p>
                  </motion.div>
                </div>

                {/* STATS */}
                <div className="grid grid-cols-3 divide-x divide-white/10">

                  {stats.map((item) => {

                    const Icon =
                      item.icon;

                    return (
                      <motion.div
                        key={item.label}
                        whileHover={{
                          y: -5,
                        }}
                        className="p-4 text-center sm:p-5"
                      >

                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[18px] bg-white/10">
                          <Icon
                            size={20}
                          />
                        </div>

                        <h4 className="mt-4 text-lg font-bold sm:text-xl">
                          {
                            item.value
                          }
                        </h4>

                        <p className="text-xs text-slate-400">
                          {
                            item.label
                          }
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>

              {/* FLOATING CARD */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -left-4 top-10 hidden rounded-[24px] border border-slate-200 bg-white p-4 shadow-2xl lg:block"
              >
                <p className="text-sm text-slate-500">
                  Student Requests
                </p>

                <h3 className="text-2xl font-black text-slate-900">
                  45+
                </h3>
              </motion.div>

              {/* FLOATING CARD */}
              <motion.div
                animate={{
                  y: [0, 10, 0],
                }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-5 right-0 hidden rounded-[24px] border border-slate-200 bg-white p-4 shadow-2xl lg:block"
              >
                <p className="text-sm text-slate-500">
                  Tutor Rating
                </p>

                <h3 className="text-2xl font-black text-slate-900">
                  ⭐ 4.9
                </h3>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}