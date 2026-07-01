// src/modules/home/components/about/AboutHero.jsx

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import aboutHero from "../../../../assets/about/about-hero.png";
import {ArrowRight,GraduationCap, Users,
  ShieldCheck,Sparkles,Star,} from "lucide-react";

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

        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">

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
  initial={{ opacity: 0, x: 60 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.9 }}
  className="relative flex justify-center mt-12 lg:mt-0"
>

  {/* Glow */}
  <div className="absolute -top-20 -left-12 h-30 w-60 rounded-full bg-indigo-400/20 blur-[100px]" />
  <div className="absolute -bottom-20 right-0 h-32 w-72 rounded-full bg-sky-400/20 blur-[120px]" />

  {/* Image */}
  <div
  className="
    relative
    w-full
    max-w-[520px]
    overflow-hidden
    rounded-[28px]
    md:rounded-[36px]
    border
    border-white/50
    bg-white/30
    shadow-[0_30px_80px_rgba(99,102,241,0.20)]
    backdrop-blur-xl
  "
>

    <img
      src={aboutHero}
      alt="FastTutors Student"
      className="h-80 w-130 sm:h-80
    md:h-130 lg:h-[560px] lg:w-[470px] xl:h-[620px]
    xl:w-130 object-cover transition duration-700 hover:scale-105"
    />

    {/* Gradient Overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

    {/* Badge */}
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ repeat: Infinity, duration: 4 }}
      className="absolute
left-3
top-3
sm:left-5
sm:top-5
rounded-2xl
border
border-white/20
bg-white/90
px-3
py-2
sm:px-5
sm:py-4
shadow-xl
backdrop-blur-xl"
    >
      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
        Trusted
      </p>

      <h3 className="mt-1 text-base sm:text-lg font-bold text-slate-900">
        2,000+ Tutors
      </h3>
    </motion.div>

    {/* Rating Card */}
    <motion.div
      animate={{ y: [0, 8, 0] }}
      transition={{ repeat: Infinity, duration: 5 }}
      className="
absolute
right-3
top-3
sm:right-5
sm:top-5
rounded-2xl
bg-white/90
px-3
py-2
sm:px-5
sm:py-4
shadow-xl
backdrop-blur-xl
"
    >
      <p className="text-sm text-slate-500">
        Student Rating
      </p>

      <h3 className="mt-1 text-xl sm:text-3xl font-black text-yellow-500">
        ⭐ 4.9
      </h3>
    </motion.div>

    {/* Bottom Card */}
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ repeat: Infinity, duration: 6 }}
      className="
absolute
bottom-4
left-1/2
w-[92%]
sm:w-[88%]
lg:w-[82%]
-translate-x-1/2
rounded-2xl
sm:rounded-3xl
border
border-white/20
bg-white/90
p-4
sm:p-6
shadow-2xl
backdrop-blur-xl
"
    >
      <div className="flex items-center gap-4">

        <div className="flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-sky-600 text-white">
          <GraduationCap size={28} className="hidden sm:block" />
        </div>

        <div>

          <h4 className="text-sm sm:text-lg font-bold text-slate-900">
            Learn from India's Best Tutors
          </h4>

          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Personalized learning • Verified experts • Online & Offline
          </p>

        </div>

      </div>
    </motion.div>

  </div>

</motion.div>
        </div>
      </div>
    </section>
  );
}