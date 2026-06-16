// src/modules/home/components/becomeTutor/BecomeTutorHero.jsx

import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  ArrowRight,
  BadgeCheck,
  IndianRupee,
  Users,
} from "lucide-react";

export default function BecomeTutorHero() {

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
    <section className="relative overflow-hidden bg-white">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-slate-100" />

      {/* Animated Glow */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.12, 0.22, 0.12],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-slate-200 blur-[100px]"
      />

      <div className="relative mx-auto max-w-[1500px] px-5 py-14 md:px-8 lg:py-24">

        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
            }}
            className="max-w-3xl"
          >

            {/* Badge */}
            <motion.div
              whileHover={{
                scale: 1.03,
              }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm"
            >

              <motion.div
                animate={{
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="h-2.5 w-2.5 rounded-full bg-emerald-500"
              />

              <span className="text-sm font-semibold text-slate-700">
                Join India's Growing Tutor Network
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.15,
                duration: 0.6,
              }}
              className="mt-7 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl lg:leading-[1.08]"
            >

              Teach.

              <span className="text-slate-500">
                {" "}Inspire.
              </span>

              <br />

              Earn with{" "}

              <span className="relative inline-block">

                <span className="bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
                  FastTutors
                </span>

                <motion.span
                  initial={{
                    width: 0,
                  }}
                  whileInView={{
                    width: "100%",
                  }}
                  transition={{
                    delay: 0.6,
                    duration: 0.7,
                  }}
                  className="absolute -bottom-1 left-0 h-[5px] rounded-full bg-slate-900/10"
                />
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.25,
              }}
              className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg"
            >
              Build your tutoring career
              with FastTutors. Teach
              students online or offline,
              manage your own schedule,
              and grow your income while
              making a real impact.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.35,
              }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >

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
                  className="group inline-flex items-center justify-center gap-2 rounded-[24px] bg-slate-900 px-7 py-4 font-semibold text-white shadow-lg transition duration-300 hover:bg-slate-800"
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
                  to="/find-tutors"
                  className="inline-flex items-center justify-center rounded-[24px] border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-800 transition hover:bg-slate-100"
                >
                  Explore Tutors
                </Link>
              </motion.div>
            </motion.div>

            {/* Note */}
            <motion.p
              initial={{
                opacity: 0,
              }}
              whileInView={{
                opacity: 1,
              }}
              transition={{
                delay: 0.5,
              }}
              className="mt-5 text-sm text-slate-500"
            >
              No joining fees • Flexible teaching • Fast onboarding
            </motion.p>
          </motion.div>

          {/* RIGHT CARD */}
          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.7,
            }}
            className="relative"
          >

            {/* Main Card */}
            <motion.div
              whileHover={{
                y: -8,
                scale: 1.01,
              }}
              transition={{
                duration: 0.3,
              }}
              className="overflow-hidden rounded-[40px] border border-slate-200 bg-white shadow-[0_25px_60px_rgba(15,23,42,0.08)]"
            >

              {/* Top */}
              <div className="border-b border-slate-100 bg-slate-50 p-6">

                <div className="flex items-center gap-4">

                  <img
                    src="https://ui-avatars.com/api/?name=Shoeb+Tutor&background=0f172a&color=fff"
                    alt="Tutor"
                    className="h-16 w-16 rounded-2xl object-cover sm:h-20 sm:w-20"
                  />

                  <div>
                    <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                      Shoeb Khan
                    </h3>

                    <p className="text-sm text-slate-500">
                      Mathematics Tutor
                    </p>
                  </div>
                </div>

                <motion.div
                  whileHover={{
                    scale: 1.02,
                  }}
                  className="mt-5 rounded-[24px] bg-emerald-50 p-5"
                >
                  <p className="text-sm font-medium text-emerald-700">
                    Monthly Earnings
                  </p>

                  <h2 className="mt-1 text-3xl font-black text-emerald-700 sm:text-4xl">
                    ₹42,500
                  </h2>
                </motion.div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 divide-x divide-slate-100">

                {stats.map(
                  (
                    item
                  ) => {

                    const Icon =
                      item.icon;

                    return (
                      <motion.div
                        whileHover={{
                          y: -5,
                        }}
                        key={
                          item.label
                        }
                        className="p-4 text-center sm:p-5"
                      >

                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100">
                          <Icon
                            size={20}
                            className="text-slate-700"
                          />
                        </div>

                        <h4 className="mt-4 text-lg font-bold text-slate-900 sm:text-xl">
                          {
                            item.value
                          }
                        </h4>

                        <p className="text-xs text-slate-500 sm:text-sm">
                          {
                            item.label
                          }
                        </p>
                      </motion.div>
                    );
                  }
                )}
              </div>
            </motion.div>

            {/* Floating Badge */}
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute -left-5 top-8 hidden rounded-[24px] border border-slate-200 bg-white p-4 shadow-xl lg:block"
            >
              <p className="text-sm text-slate-500">
                Active Students
              </p>

              <h3 className="text-2xl font-bold text-slate-900">
                128+
              </h3>
            </motion.div>

            {/* Floating Badge */}
            <motion.div
              animate={{
                y: [0, 10, 0],
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
              }}
              className="absolute -bottom-5 right-0 hidden rounded-[24px] border border-slate-200 bg-white p-4 shadow-xl lg:block"
            >
              <p className="text-sm text-slate-500">
                Tutor Rating
              </p>

              <h3 className="text-2xl font-bold text-slate-900">
                ⭐ 4.9
              </h3>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}