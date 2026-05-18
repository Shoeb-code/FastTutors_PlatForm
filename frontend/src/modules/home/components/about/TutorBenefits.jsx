// src/modules/home/components/about/TutorBenefits.jsx

import { motion } from "framer-motion";
import {
  Wallet,
  Coins,
  TrendingUp,
  Users,
  Clock3,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
  Star,
} from "lucide-react";

export default function TutorBenefits() {

  const benefits = [
    {
      icon:
        Wallet,
      title:
        "Flexible Earnings",
      description:
        "Set your own pricing and earn through online or offline tutoring sessions.",
      gradient:
        "from-emerald-500 to-teal-500",
      bg:
        "bg-emerald-50",
    },

    {
      icon:
        Users,
      title:
        "Student Leads",
      description:
        "Connect with parents actively searching for tutors in your expertise.",
      gradient:
        "from-indigo-500 to-violet-500",
      bg:
        "bg-indigo-50",
    },

    {
      icon:
        Clock3,
      title:
        "Flexible Schedule",
      description:
        "Teach at your own pace and manage availability according to your routine.",
      gradient:
        "from-sky-500 to-cyan-500",
      bg:
        "bg-sky-50",
    },

    {
      icon:
        TrendingUp,
      title:
        "Career Growth",
      description:
        "Build long-term credibility, ratings, and reputation as an educator.",
      gradient:
        "from-orange-500 to-amber-500",
      bg:
        "bg-orange-50",
    },

    {
      icon:
        Coins,
      title:
        "FastCoins Boost",
      description:
        "Increase profile visibility and attract more students with premium reach.",
      gradient:
        "from-violet-500 to-fuchsia-500",
      bg:
        "bg-violet-50",
    },

    {
      icon:
        ShieldCheck,
      title:
        "Trusted Platform",
      description:
        "Build your profile on a platform designed for safety and professional growth.",
      gradient:
        "from-pink-500 to-rose-500",
      bg:
        "bg-pink-50",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f8fafc] py-20 md:py-28">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-violet-50/40 via-white to-indigo-50/30" />

      {/* Glow */}
      <div className="absolute left-[-120px] top-20 h-[320px] w-[320px] rounded-full bg-violet-300/20 blur-[120px]" />

      <div className="absolute right-0 bottom-0 h-[350px] w-[350px] rounded-full bg-indigo-300/20 blur-[120px]" />

      <div className="relative mx-auto max-w-[1500px] px-5 md:px-8">

        {/* Header */}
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
            duration: 0.7,
          }}
          className="mx-auto max-w-3xl text-center"
        >

          <div className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white/80 px-5 py-2 shadow-lg backdrop-blur-xl">

            <Sparkles
              size={16}
              className="text-violet-600"
            />

            <span className="text-sm font-semibold text-slate-700">
              For Tutors
            </span>
          </div>

          <h2 className="mt-6 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">

            Helping tutors{" "}

            <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-500 bg-clip-text text-transparent">
              teach, earn &
              grow
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">
            FastTutors empowers educators with
            flexible teaching opportunities,
            student leads, visibility, and
            long-term professional growth.
          </p>
        </motion.div>

        {/* Layout */}
        <div className="mt-20 grid gap-8 xl:grid-cols-12">

          {/* Bento Grid */}
          <div className="grid gap-6 sm:grid-cols-2 xl:col-span-7">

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
                        index *
                        0.08,
                    }}
                    whileHover={{
                      y: -8,
                    }}
                    className="group relative overflow-hidden rounded-[36px] border border-white/40 bg-white/80 p-7 shadow-lg backdrop-blur-2xl"
                  >

                    <div
                      className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.gradient}`}
                    />

                    <div className="flex items-start justify-between">

                      <div className={`flex h-16 w-16 items-center justify-center rounded-[22px] ${item.bg}`}>

                        <Icon
                          size={28}
                          className="text-slate-800"
                        />
                      </div>

                      <ArrowUpRight
                        size={20}
                        className="text-slate-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </div>

                    <h3 className="mt-6 text-2xl font-black text-slate-900">
                      {
                        item.title
                      }
                    </h3>

                    <p className="mt-4 leading-7 text-slate-600">
                      {
                        item.description
                      }
                    </p>
                  </motion.div>
                );
              }
            )}
          </div>

          {/* Right Featured Card */}
          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.8,
            }}
            className="relative overflow-hidden rounded-[42px] bg-gradient-to-br from-violet-800 via-black to-sky-900 p-8 text-white shadow-[0_25px_80px_rgba(99,102,241,0.28)] xl:col-span-5"
          >

            {/* Glow */}
            <div className="absolute right-0 top-0 h-[260px] w-[260px] rounded-full bg-white/10 blur-[90px]" />

            <div className="relative">

              <div className="flex h-20 w-20 items-center justify-center rounded-[30px] bg-white/15 backdrop-blur-xl">

                <GraduationCap
                  size={40}
                />
              </div>

              <p className="mt-8 text-sm uppercase tracking-[0.25em] text-white/70">
                Tutor Growth
              </p>

              <h3 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">
                Build a rewarding teaching career
              </h3>

              <p className="mt-5 leading-8 text-white/80">
                FastTutors helps tutors attract
                students, grow credibility,
                manage classes, and create
                flexible earning opportunities.
              </p>

              {/* Stats */}
              <div className="mt-10 grid grid-cols-3 gap-4">

                {[
                  {
                    value:
                      "₹80K+",
                    label:
                      "Potential",
                  },
                  {
                    value:
                      "2K+",
                    label:
                      "Tutors",
                  },
                  {
                    value:
                      "4.9★",
                    label:
                      "Rating",
                  },
                ].map(
                  (
                    item
                  ) => (
                    <motion.div
                      whileHover={{
                        y: -6,
                      }}
                      key={
                        item.label
                      }
                      className="rounded-[24px] bg-white/10 p-4 text-center backdrop-blur-xl"
                    >
                      <h4 className="text-2xl font-black">
                        {
                          item.value
                        }
                      </h4>

                      <p className="mt-1 text-sm text-white/70">
                        {
                          item.label
                        }
                      </p>
                    </motion.div>
                  )
                )}
              </div>

              {/* Floating Review */}
              <motion.div
                animate={{
                  y: [0, -6, 0],
                }}
                transition={{
                  repeat:
                    Infinity,
                  duration:
                    4,
                }}
                className="mt-8 rounded-[30px] bg-white/15 p-5 backdrop-blur-xl"
              >

                <div className="flex items-center gap-3">

                  <div className="flex text-amber-300">
                    <Star
                      size={18}
                      fill="currentColor"
                    />
                    <Star
                      size={18}
                      fill="currentColor"
                    />
                    <Star
                      size={18}
                      fill="currentColor"
                    />
                    <Star
                      size={18}
                      fill="currentColor"
                    />
                    <Star
                      size={18}
                      fill="currentColor"
                    />
                  </div>

                  <span className="font-semibold">
                    Tutor Success Stories
                  </span>
                </div>

                <p className="mt-3 text-white/80">
                  “FastTutors helped me grow
                  my student base and build a
                  sustainable teaching career.”
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}