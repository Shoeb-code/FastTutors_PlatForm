// src/modules/home/components/about/ParentBenefits.jsx

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Search,
  GraduationCap,
  Clock3,
  MapPin,
  BadgeCheck,
  Star,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

export default function ParentBenefits() {

  const benefits = [
    {
      icon:
        ShieldCheck,
      title:
        "Verified Tutors",
      description:
        "Choose from trusted tutors with qualifications, experience, and teaching expertise.",
      gradient:
        "from-emerald-500 to-teal-500",
      bg:
        "bg-emerald-50",
    },

    {
      icon:
        Search,
      title:
        "Smart Discovery",
      description:
        "Search tutors by subject, class, city, fees, ratings, and teaching mode.",
      gradient:
        "from-indigo-500 to-violet-500",
      bg:
        "bg-indigo-50",
    },

    {
      icon:
        GraduationCap,
      title:
        "Personalized Learning",
      description:
        "Find tutors tailored to your child’s learning style and academic goals.",
      gradient:
        "from-sky-500 to-cyan-500",
      bg:
        "bg-sky-50",
    },

    {
      icon:
        Clock3,
      title:
        "Flexible Schedule",
      description:
        "Choose convenient class timings for better routine and productivity.",
      gradient:
        "from-orange-500 to-amber-500",
      bg:
        "bg-orange-50",
    },

    {
      icon:
        MapPin,
      title:
        "Online + Offline",
      description:
        "Learn from home or connect with tutors nearby for in-person classes.",
      gradient:
        "from-pink-500 to-rose-500",
      bg:
        "bg-pink-50",
    },

    {
      icon:
        BadgeCheck,
      title:
        "Trusted Platform",
      description:
        "Transparent tutor profiles for confident education decisions.",
      gradient:
        "from-violet-500 to-fuchsia-500",
      bg:
        "bg-violet-50",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-28">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-sky-50/30 to-indigo-50/30" />

      {/* Glow */}
      <div className="absolute right-0 top-20 h-[350px] w-[350px] rounded-full bg-sky-300/20 blur-[120px]" />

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

          <div className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-white/80 px-5 py-2 shadow-lg backdrop-blur-xl">

            <Sparkles
              size={16}
              className="text-sky-600"
            />

            <span className="text-sm font-semibold text-slate-700">
              For Parents
            </span>
          </div>

          <h2 className="mt-6 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">

            Helping parents make{" "}

            <span className="bg-gradient-to-r from-sky-700 via-indigo-700 to-violet-700 bg-clip-text text-transparent">
              smarter education
            </span>{" "}

            decisions
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">
            FastTutors helps parents discover
            trusted educators, personalized
            learning, and flexible teaching
            options for their child.
          </p>
        </motion.div>

        {/* Main Layout */}
        <div className="mt-20 grid gap-8 xl:grid-cols-12">

          {/* Left Featured Card */}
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
              duration: 0.8,
            }}
            className="relative overflow-hidden rounded-[42px] bg-gradient-to-br from-green-700 via-black to-sky-700 p-8 text-white shadow-[0_25px_80px_rgba(99,102,241,0.25)] xl:col-span-5"
          >

            {/* Glow */}
            <div className="absolute right-0 top-0 h-[250px] w-[250px] rounded-full bg-white/10 blur-[90px]" />

            <div className="relative">

              <div className="flex h-20 w-20 items-center justify-center rounded-[30px] bg-white/15 backdrop-blur-xl">

                <GraduationCap
                  size={40}
                />
              </div>

              <p className="mt-8 text-sm uppercase tracking-[0.25em] text-white/70">
                Parent Experience
              </p>

              <h3 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">
                Find the right tutor with confidence
              </h3>

              <p className="mt-5 leading-8 text-white/80">
                We simplify tutor discovery by
                helping parents compare tutors,
                explore profiles, and make
                trusted education choices.
              </p>

              {/* Floating Stats */}
              <div className="mt-10 grid grid-cols-3 gap-4">

                {[
                  {
                    value:
                      "98%",
                    label:
                      "Satisfaction",
                  },
                  {
                    value:
                      "10K+",
                    label:
                      "Students",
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

              {/* Review Card */}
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
                    Trusted by parents
                  </span>
                </div>

                <p className="mt-3 text-white/80">
                  “Finding the right tutor for
                  my child became simple and
                  stress-free.”
                </p>
              </motion.div>
            </div>
          </motion.div>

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
        </div>
      </div>
    </section>
  );
}