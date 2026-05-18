// src/modules/home/components/about/AboutHero.jsx

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  GraduationCap,
  Users,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

export default function AboutHero() {
  const stats = [
    {
      value: "10K+",
      label: "Students",
      icon: Users,
    },
    {
      value: "2K+",
      label: "Verified Tutors",
      icon: ShieldCheck,
    },
    {
      value: "4.9★",
      label: "Tutor Rating",
      icon: Star,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f8fafc]">

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-sky-50" />

      {/* Glow Effects */}
      <div className="absolute left-[-120px] top-10 h-[320px] w-[320px] rounded-full bg-indigo-300/20 blur-[100px]" />

      <div className="absolute right-[-100px] top-0 h-[380px] w-[380px] rounded-full bg-sky-300/20 blur-[110px]" />

      <div className="absolute bottom-[-100px] left-1/2 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-violet-300/10 blur-[100px]" />

      <div className="relative mx-auto max-w-[1500px] px-5 py-16 md:px-8 lg:py-24">

        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="max-w-3xl"
          >

            {/* Badge */}
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                delay: 0.2,
              }}
              className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-5 py-2 shadow-lg backdrop-blur-xl"
            >
              <Sparkles
                size={16}
                className="text-indigo-600"
              />

              <span className="text-sm font-semibold text-slate-700">
                About FastTutors
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.3,
                duration: 0.7,
              }}
              className="mt-7 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-7xl lg:leading-[1]"
            >
              Building the future of{" "}

              <span className="bg-gradient-to-r from-indigo-700 via-violet-800 to-sky-700 bg-clip-text text-transparent">
                smarter learning
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.45,
              }}
              className="mt-7 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg"
            >
              FastTutors helps parents discover
              trusted tutors while empowering
              educators to build meaningful
              teaching careers. We believe
              learning should be accessible,
              personalized, and inspiring for
              every student.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.6,
              }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >

              <Link
                to="/tutors"
                className="group inline-flex items-center justify-center gap-2 rounded-[24px] bg-gradient-to-r from-indigo-700 via-black to-sky-700 px-7 py-4 font-semibold text-white shadow-[0_15px_40px_rgba(99,102,241,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_25px_50px_rgba(99,102,241,0.45)]"
              >
                Find a Tutor

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/become-tutor"
                className="rounded-[24px] border border-slate-200 bg-white/70 px-7 py-4 font-semibold text-slate-800 shadow-md backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white"
              >
                Become a Tutor
              </Link>
            </motion.div>

            {/* Bottom Trust */}
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 0.8,
              }}
              className="mt-8 flex flex-wrap gap-3"
            >
              {[
                "Verified Tutors",
                "Safe Learning",
                "Flexible Education",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur-xl"
                >
                  {item}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT VISUAL */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.8,
            }}
            className="relative"
          >

            {/* Main Glass Card */}
            <div className="relative overflow-hidden rounded-[42px] border border-white/40 bg-white/70 p-8 shadow-[0_25px_70px_rgba(99,102,241,0.15)] backdrop-blur-2xl">

              {/* Floating Gradient */}
              <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-indigo-400/20 blur-[80px]" />

              {/* Logo Area */}
              <div className="relative flex items-center gap-5">

                <motion.div
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 4,
                  }}
                  className="flex h-24 w-24 items-center justify-center rounded-[30px] bg-gradient-to-br from-indigo-900 to-violet-800 text-white shadow-xl"
                >
                  <GraduationCap
                    size={42}
                  />
                </motion.div>

                <div>
                  <h3 className="text-3xl font-black text-slate-900">
                    FastTutors
                  </h3>

                  <p className="mt-1 text-slate-500">
                    Smarter Learning Ecosystem
                  </p>
                </div>
              </div>

              {/* Mission */}
              <div className="mt-8 rounded-[32px] bg-gradient-to-br from-indigo-600 via-black to-sky-500 p-7 text-white shadow-xl">

                <p className="text-sm uppercase tracking-[0.25em] text-white/70">
                  Our Mission
                </p>

                <h2 className="mt-3 text-3xl font-black leading-tight">
                  Make quality education
                  accessible to every student.
                </h2>
              </div>

              {/* Stats */}
              <div className="mt-8 grid grid-cols-3 gap-4">

                {stats.map((item) => {
                  const Icon =
                    item.icon;

                  return (
                    <motion.div
                      whileHover={{
                        y: -6,
                      }}
                      key={
                        item.label
                      }
                      className="rounded-[28px] bg-slate-50 p-5 text-center shadow-sm"
                    >
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[18px] bg-indigo-100 text-indigo-600">

                        <Icon
                          size={20}
                        />
                      </div>

                      <h4 className="mt-4 text-2xl font-black text-slate-900">
                        {
                          item.value
                        }
                      </h4>

                      <p className="text-sm text-slate-500">
                        {
                          item.label
                        }
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}