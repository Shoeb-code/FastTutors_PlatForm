// src/modules/home/components/about/VisionSection.jsx

import { motion } from "framer-motion";
import {
  Rocket,
  Globe,
  Brain,
  Users,
  GraduationCap,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

export default function VisionSection() {

  const futureGoals = [
    {
      icon:
        Users,
      title:
        "1M+ Students",
      description:
        "Making quality tutoring accessible across India.",
    },

    {
      icon:
        GraduationCap,
      title:
        "50K+ Tutors",
      description:
        "Empowering educators to grow meaningful careers.",
    },

    {
      icon:
        Brain,
      title:
        "Smart Matching",
      description:
        "Technology-powered tutor discovery for better learning outcomes.",
    },

    {
      icon:
        Globe,
      title:
        "Nationwide Access",
      description:
        "Building India’s most trusted education ecosystem.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#070B18] py-24 text-white md:py-32">

      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.18),transparent_30%)]" />

      {/* Glow */}
      <div className="absolute left-[-120px] top-0 h-[400px] w-[400px] rounded-full bg-violet-500/20 blur-[120px]" />

      <div className="absolute right-[-100px] bottom-0 h-[400px] w-[400px] rounded-full bg-sky-500/20 blur-[120px]" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="h-full w-full bg-[linear-gradient(rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.18)_1px,transparent_1px)] bg-[size:70px_70px]" />
      </div>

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
          className="mx-auto max-w-4xl text-center"
        >

          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-xl">

            <Sparkles
              size={16}
              className="text-sky-400"
            />

            <span className="text-sm font-semibold text-slate-200">
              Vision 2030
            </span>
          </div>

          <h2 className="mt-7 text-4xl font-black tracking-tight sm:text-5xl lg:text-7xl lg:leading-[1.05]">

            Building the{" "}

            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-sky-400 bg-clip-text text-transparent">
              future of education
            </span>{" "}

            for millions
          </h2>

          <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
            We believe education should be
            smarter, accessible, and deeply
            personalized. FastTutors is
            building an ecosystem where
            students find trusted tutors and
            educators unlock limitless
            opportunities.
          </p>
        </motion.div>

        {/* Main Vision Card */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.96,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.9,
          }}
          className="relative mt-20 overflow-hidden rounded-[50px] border border-white/10 bg-white/[0.04] p-8 shadow-[0_30px_100px_rgba(99,102,241,0.14)] backdrop-blur-2xl md:p-12"
        >

          {/* Glow */}
          <div className="absolute right-0 top-0 h-[320px] w-[320px] rounded-full bg-indigo-500/10 blur-[100px]" />

          <div className="absolute left-0 bottom-0 h-[300px] w-[300px] rounded-full bg-sky-500/10 blur-[100px]" />

          <div className="relative grid gap-14 xl:grid-cols-12">

            {/* Left Content */}
            <div className="xl:col-span-6">

              <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  repeat:
                    Infinity,
                  duration:
                    5,
                }}
                className="flex h-24 w-24 items-center justify-center rounded-[32px] bg-gradient-to-br from-indigo-500 via-violet-500 to-sky-500 shadow-[0_15px_50px_rgba(99,102,241,0.35)]"
              >

                <Rocket
                  size={46}
                />
              </motion.div>

              <p className="mt-8 text-sm uppercase tracking-[0.3em] text-sky-400">
                Our Big Vision
              </p>

              <h3 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">

                A world where every student
                gets access to the right tutor
              </h3>

              <p className="mt-6 max-w-2xl leading-8 text-slate-300">
                FastTutors aims to redefine
                tutoring by combining trusted
                educator networks, smarter
                discovery, and modern learning
                experiences — all powered by
                technology.
              </p>

              {/* Quote */}
              <div className="mt-10 rounded-[34px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">

                <p className="text-lg italic leading-8 text-slate-200">
                  “We are not just building a
                  tutoring platform — we are
                  shaping the future of how
                  learning happens.”
                </p>

                <div className="mt-5 flex items-center gap-4">

                  <div className="h-12 w-12 rounded-full bg-gradient-to-r from-indigo-500 to-sky-500" />

                  <div>
                    <h4 className="font-bold">
                      FastTutors
                    </h4>

                    <p className="text-sm text-slate-400">
                      Future of Learning
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Goals */}
            <div className="grid gap-5 sm:grid-cols-2 xl:col-span-6">

              {futureGoals.map(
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
                        y: 40,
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
                          0.1,
                      }}
                      whileHover={{
                        y: -8,
                        scale: 1.02,
                      }}
                      className="group relative overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 hover:border-indigo-400/20"
                    >

                      {/* Hover Glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-violet-500/0 to-sky-500/0 opacity-0 transition duration-500 group-hover:opacity-100 group-hover:from-indigo-500/10 group-hover:via-violet-500/10 group-hover:to-sky-500/10" />

                      <div className="relative">

                        <div className="flex h-16 w-16 items-center justify-center rounded-[24px] bg-gradient-to-br from-indigo-500/20 to-sky-500/20 text-sky-300">

                          <Icon
                            size={28}
                          />
                        </div>

                        <h4 className="mt-6 text-2xl font-black">
                          {
                            item.title
                          }
                        </h4>

                        <p className="mt-3 leading-7 text-slate-300">
                          {
                            item.description
                          }
                        </p>

                        <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-sky-300">

                          Learn More

                          <ArrowUpRight
                            size={16}
                            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                          />
                        </div>
                      </div>
                    </motion.div>
                  );
                }
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}