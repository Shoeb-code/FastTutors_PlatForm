// src/modules/home/components/about/AboutMission.jsx

import { motion } from "framer-motion";
import {
  Target,
  Eye,
  HeartHandshake,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

export default function AboutMission() {

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const item = {
    hidden: {
      opacity: 0,
      y: 40,
    },

    show: {
      opacity: 1,
      y: 0,

      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  const values = [
    {
      title:
        "Student First",

      description:
        "Every feature we build focuses on improving learning outcomes and making education more accessible.",

      color:
        "from-indigo-500 to-violet-500",
    },

    {
      title:
        "Trust & Transparency",

      description:
        "We help parents confidently choose tutors through verified profiles and honest information.",

      color:
        "from-sky-500 to-cyan-500",
    },

    {
      title:
        "Tutor Empowerment",

      description:
        "FastTutors gives educators tools, visibility, and opportunities to build long-term careers.",

      color:
        "from-emerald-500 to-teal-500",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f8fafc] py-20 md:py-28">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white to-indigo-50/30" />

      {/* Glow */}
      <div className="absolute left-0 top-0 h-[320px] w-[320px] rounded-full bg-violet-300/20 blur-[100px]" />

      <div className="absolute right-0 bottom-0 h-[350px] w-[350px] rounded-full bg-sky-300/20 blur-[120px]" />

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
            duration: 0.8,
          }}
          className="mx-auto max-w-3xl text-center"
        >

          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/70 px-5 py-2 shadow-md backdrop-blur-xl">

            <Sparkles
              size={16}
              className="text-indigo-600"
            />

            <span className="text-sm font-semibold text-slate-700">
              Why We Exist
            </span>
          </div>

          <h2 className="mt-6 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">

            Reimagining{" "}

            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 bg-clip-text text-transparent">
              education
            </span>{" "}

            for modern learning
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">
            FastTutors was created to bridge
            the gap between students seeking
            quality education and tutors
            looking to create meaningful
            impact.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{
            once: true,
          }}
          className="mt-20 grid gap-6 lg:grid-cols-12"
        >

          {/* Mission Card */}
          <motion.div
            variants={item}
            whileHover={{
              y: -8,
            }}
            className="group relative overflow-hidden rounded-[40px] border border-white/40 bg-white/70 p-8 shadow-[0_20px_60px_rgba(99,102,241,0.10)] backdrop-blur-2xl lg:col-span-7"
          >

            <div className="absolute right-0 top-0 h-[250px] w-[250px] rounded-full bg-indigo-400/10 blur-[90px]" />

            <div className="relative">

              <div className="flex h-20 w-20 items-center justify-center rounded-[30px] bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-xl">

                <Target
                  size={38}
                />
              </div>

              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                Our Mission
              </p>

              <h3 className="mt-4 text-3xl font-black text-slate-900 sm:text-4xl">
                Making quality education
                accessible for everyone
              </h3>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
                We help parents discover
                trusted tutors and empower
                educators to build sustainable
                teaching careers through
                technology-driven education.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">

                {[
                  "Accessible",
                  "Trusted",
                  "Flexible",
                  "Personalized",
                ].map(
                  (
                    item
                  ) => (
                    <span
                      key={item}
                      className="rounded-full bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            variants={item}
            whileHover={{
              y: -8,
            }}
            className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-slate-900 via-indigo-950 to-violet-950 p-8 text-white shadow-[0_20px_70px_rgba(15,23,42,0.2)] lg:col-span-5"
          >

            <div className="absolute -top-10 right-0 h-[240px] w-[240px] rounded-full bg-violet-500/20 blur-[90px]" />

            <div className="relative">

              <div className="flex h-20 w-20 items-center justify-center rounded-[30px] bg-white/10 backdrop-blur-xl">

                <Eye
                  size={38}
                />
              </div>

              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.25em] text-sky-300">
                Our Vision
              </p>

              <h3 className="mt-4 text-3xl font-black leading-tight">
                India’s most trusted
                tutoring ecosystem
              </h3>

              <p className="mt-5 leading-8 text-slate-300">
                We imagine a future where
                every learner can access the
                right tutor and every teacher
                can thrive professionally.
              </p>
            </div>
          </motion.div>

          {/* Values */}
          <motion.div
            variants={container}
            className="grid gap-6 md:grid-cols-3 lg:col-span-12"
          >

            {values.map(
              (
                value
              ) => (
                <motion.div
                  key={
                    value.title
                  }
                  variants={item}
                  whileHover={{
                    y: -8,
                    scale: 1.02,
                  }}
                  className="group relative overflow-hidden rounded-[36px] border border-white/40 bg-white/70 p-7 shadow-lg backdrop-blur-xl"
                >

                  <div
                    className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${value.color}`}
                  />

                  <div className="flex items-center justify-between">

                    <div className={`flex h-16 w-16 items-center justify-center rounded-[22px] bg-gradient-to-r ${value.color} text-white shadow-lg`}>

                      <HeartHandshake
                        size={28}
                      />
                    </div>

                    <ArrowUpRight
                      size={20}
                      className="text-slate-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>

                  <h4 className="mt-6 text-2xl font-black text-slate-900">
                    {
                      value.title
                    }
                  </h4>

                  <p className="mt-4 leading-7 text-slate-600">
                    {
                      value.description
                    }
                  </p>
                </motion.div>
              )
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}