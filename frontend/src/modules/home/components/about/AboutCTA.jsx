// src/modules/home/components/about/AboutCTA.jsx

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  GraduationCap,
  Users,
  Sparkles,
} from "lucide-react";

export default function AboutCTA() {
  return (
    <section className="relative overflow-hidden bg-[#060816] py-20 md:py-28">

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.18),transparent_30%)]" />

      {/* Glow */}
      <div className="absolute left-[-100px] top-0 h-[320px] w-[320px] rounded-full bg-violet-500/20 blur-[120px]" />

      <div className="absolute right-[-100px] bottom-0 h-[350px] w-[350px] rounded-full bg-sky-500/20 blur-[120px]" />

      {/* Grid Overlay */}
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
              Get Started Today
            </span>
          </div>

          <h2 className="mt-7 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">

            Ready to transform{" "}

            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-sky-400 bg-clip-text text-transparent">
              learning?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
            Whether you're searching for the
            right tutor or building your
            teaching career, FastTutors helps
            you move forward with confidence.
          </p>
        </motion.div>

        {/* CTA Cards */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2">

          {/* Parents Card */}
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
            whileHover={{
              y: -8,
            }}
            className="group relative overflow-hidden rounded-[42px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-2xl transition duration-500 hover:border-sky-400/20 hover:bg-white/[0.06]"
          >

            {/* Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-sky-500/0 via-indigo-500/0 to-violet-500/0 opacity-0 transition duration-500 group-hover:opacity-100 group-hover:from-sky-500/10 group-hover:via-indigo-500/10 group-hover:to-violet-500/10" />

            <div className="relative">

              <div className="flex h-20 w-20 items-center justify-center rounded-[28px] bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-[0_15px_40px_rgba(14,165,233,0.25)]">

                <Users
                  size={36}
                />
              </div>

              <p className="mt-8 text-sm uppercase tracking-[0.25em] text-sky-400">
                For Parents
              </p>

              <h3 className="mt-4 text-3xl font-black text-white">
                Find the perfect tutor
              </h3>

              <p className="mt-4 leading-8 text-slate-300">
                Discover trusted educators
                based on subject, class,
                expertise, pricing, and
                learning style.
              </p>

              <Link
                to="/tutors"
                className="mt-8 inline-flex items-center gap-3 rounded-[24px] bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-4 font-semibold text-white shadow-[0_15px_40px_rgba(59,130,246,0.30)] transition duration-300 hover:-translate-y-1"
              >
                Find Tutors

                <ArrowRight
                  size={18}
                />
              </Link>
            </div>
          </motion.div>

          {/* Tutor Card */}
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
              duration: 0.7,
            }}
            whileHover={{
              y: -8,
            }}
            className="group relative overflow-hidden rounded-[42px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-2xl transition duration-500 hover:border-violet-400/20 hover:bg-white/[0.06]"
          >

            {/* Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/0 via-indigo-500/0 to-sky-500/0 opacity-0 transition duration-500 group-hover:opacity-100 group-hover:from-violet-500/10 group-hover:via-indigo-500/10 group-hover:to-sky-500/10" />

            <div className="relative">

              <div className="flex h-20 w-20 items-center justify-center rounded-[28px] bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-[0_15px_40px_rgba(139,92,246,0.25)]">

                <GraduationCap
                  size={36}
                />
              </div>

              <p className="mt-8 text-sm uppercase tracking-[0.25em] text-violet-400">
                For Tutors
              </p>

              <h3 className="mt-4 text-3xl font-black text-white">
                Start teaching today
              </h3>

              <p className="mt-4 leading-8 text-slate-300">
                Build your profile, connect
                with students, grow your
                credibility, and create
                flexible earning opportunities.
              </p>

              <Link
                to="/become-tutor"
                className="mt-8 inline-flex items-center gap-3 rounded-[24px] bg-gradient-to-r from-violet-500 to-indigo-600 px-6 py-4 font-semibold text-white shadow-[0_15px_40px_rgba(99,102,241,0.30)] transition duration-300 hover:-translate-y-1"
              >
                Become a Tutor

                <ArrowRight
                  size={18}
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}