import { motion } from "framer-motion";

import {
  Search,
  GraduationCap,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import { tutorImages } from "../../../../assets/tutors/tutors-teacher.photos";

export default function FindTutorsHero() {

  const navigate =
    useNavigate();

  return (
    <section className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-slate-950 via-slate-900 to-black px-5 py-10 text-white shadow-[0_30px_80px_rgba(15,23,42,0.18)] sm:px-7 md:px-10 lg:px-14 lg:py-14">

      {/* GLOW */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.2, 0.35, 0.2],
        }}
        transition={{
          duration: 8,
          repeat:
            Infinity,
          ease:
            "easeInOut",
        }}
        className="absolute right-0 top-0 h-[360px] w-[360px] rounded-full bg-slate-700 blur-[120px]"
      />

      <motion.div
        animate={{
          x: [0, 25, 0],
          y: [0, -10, 0],
        }}
        transition={{
          duration: 9,
          repeat:
            Infinity,
          ease:
            "easeInOut",
        }}
        className="absolute bottom-[-100px] left-[-80px] h-[260px] w-[260px] rounded-full bg-slate-800 blur-[120px]"
      />

      {/* GRID */}
      <div className="relative z-10 grid items-center gap-10 xl:grid-cols-[0.9fr_1.1fr]">

        {/* LEFT */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration:
              0.6,
          }}
        >

          {/* BADGE */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 backdrop-blur-xl">

            <Sparkles
              size={15}
              className="text-slate-300"
            />

            <span className="text-sm font-semibold text-slate-200">
              Trusted by
              10,000+
              Families
            </span>
          </div>

          {/* TITLE */}
          <h1 className="max-w-2xl text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">

            Find the{" "}

            <span className="bg-gradient-to-r from-white via-slate-300 to-slate-500 bg-clip-text text-transparent">

              right tutor

            </span>{" "}

            for your child
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">

            Discover verified
            tutors for school,
            coding, languages,
            exams and more —
            online or offline.

          </p>

          {/* TRUST */}
          <div className="mt-6 flex flex-wrap gap-3">

            <div className="rounded-full bg-white/10 px-4 py-2 text-sm text-slate-200 backdrop-blur-xl">
              ✓ Verified Tutors
            </div>

            <div className="rounded-full bg-white/10 px-4 py-2 text-sm text-slate-200 backdrop-blur-xl">
              ✓ Safe for Kids
            </div>

            <div className="rounded-full bg-white/10 px-4 py-2 text-sm text-slate-200 backdrop-blur-xl">
              ✓ Fast Responses
            </div>
          </div>

          {/* CTA */}
          <div className="mt-8 flex flex-wrap gap-4">

            <motion.button
              whileHover={{
                y: -2,
              }}
              whileTap={{
                scale: 0.97,
              }}
              onClick={() =>
                navigate(
                  "/find-tutors"
                )
              }
              className="flex items-center gap-2 rounded-[22px] bg-white px-6 py-4 font-semibold text-black transition hover:bg-slate-200"
            >

              <Search
                size={18}
              />

              Explore Tutors
            </motion.button>

            <motion.button
              whileHover={{
                y: -2,
              }}
              whileTap={{
                scale: 0.97,
              }}
              onClick={() =>
                navigate(
                  "/become-tutor"
                )
              }
              className="flex items-center gap-2 rounded-[22px] border border-white/10 bg-white/10 px-6 py-4 font-semibold text-white backdrop-blur-xl transition hover:bg-white/20"
            >

              Become Tutor

              <ArrowRight
                size={18}
              />
            </motion.button>
          </div>
        </motion.div>

        {/* RIGHT IMAGE SLIDER */}
        {/* FULL WIDTH HERO BANNER */}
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
    duration: 0.7,
  }}
  className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/5 backdrop-blur-xl"
>

  {/* SLIDER */}
  <div className="relative overflow-hidden">

    <motion.div
      animate={{
        x: [
          "0%",
          "-100%",
        ],
      }}
      transition={{
        duration: 28,
        repeat:
          Infinity,
        ease:
          "linear",
      }}
      className="flex"
    >

      {[
        ...tutorImages,
        ...tutorImages,
      ].map(
        (
          item,
          index
        ) => (

          <div
            key={index}
            className="relative h-[260px] min-w-full overflow-hidden sm:h-[340px] lg:h-[500px]"
          >

            <img
              src={
                item.image
              }
              alt={
                item.title
              }
              loading="lazy"
              className="h-full w-full object-cover transition duration-700"
            />

            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/10 to-transparent" />
          </div>
        )
      )}
    </motion.div>

    {/* FLOATING CARD */}
    <div className="absolute bottom-5 left-5 rounded-[28px] border border-white/10 bg-black/30 px-5 py-4 backdrop-blur-xl sm:bottom-8 sm:left-8 sm:px-7 sm:py-5">

      <div className="flex items-center gap-4">

        <div className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-white text-black sm:h-14 sm:w-14">

          <GraduationCap
            size={24}
          />
        </div>

        <div>

          <h3 className="text-lg font-black text-white sm:text-2xl">
            Better Tutors.
            Better Future.
          </h3>

          <p className="text-sm text-slate-200 sm:text-base">
            Trusted by
            thousands of
            parents.
          </p>
        </div>
      </div>
    </div>
  </div>
</motion.div>
      </div>
    </section>
  );
}