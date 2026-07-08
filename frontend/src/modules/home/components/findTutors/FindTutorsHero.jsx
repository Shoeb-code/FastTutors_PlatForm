// src/modules/tutors/components/findTutors/FindTutorsHero.jsx

import { motion } from "framer-motion";
import { Search, GraduationCap, Sparkles, ArrowRight,} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { tutorImages } from "../../../../assets/tutors/tutors-teacher.photos";

export default function FindTutorsHero() {
  const navigate = useNavigate();

  const scrolTutors =()=>{
     const section = document.getElementById("tutors-section");

     if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start", });
      }
  }

  return (
    <section className="relative overflow-hidden rounded-3xl lg:rounded-[42px] border border-slate-200 bg-white px-5 py-6 sm:px-7 sm:py-8 lg:px-12 lg:py-14 shadow-[0_20px_70px_rgba(15,23,42,0.06)]">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-sky-50" />

      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.2, 0.35, 0.2], }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-0 top-0 h-[300px] w-[300px] rounded-full bg-indigo-300/20 blur-[120px]"
      />

      <motion.div
        animate={{
          x: [0, 20, 0],
          y: [0, -10, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-10 -left-10 h-[220px] w-[220px] rounded-full bg-sky-300/20 blur-[120px]"
      />

      <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">

        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, y: 30, }}
          animate={{ opacity: 1, y: 0, }}
          transition={{ duration: 0.6, }}
          className="text-center lg:text-left"
        >

          {/* Badge */}

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2">

            <Sparkles
              size={15}
              className="text-indigo-600"
            />

            <span className="text-sm font-semibold text-slate-700">
              Trusted by 10,000+ Families
            </span>

          </div>

          {/* Heading */}

          <h1 className="text-2xl font-black leading-tight text-slate-900 sm:text-2xl lg:text-3xl">

            Find the{" "}

            <span className="bg-gradient-to-r from-indigo-700 via-violet-700 to-sky-600 bg-clip-text text-transparent">

              Perfect Tutor

            </span>

            <br />

            for Every Learner

          </h1>

          {/* Description */}

          <p className="mx-auto  max-w-xl text-base leading-7 text-slate-600 lg:mx-0 sm:text-lg">

            Explore experienced tutors for school,
            coding, languages, competitive exams,
            music and much more.

            Learn online or offline with verified professionals.

          </p>

          {/* Trust Chips */}

          <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">

            <div className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700">
              ✓ Verified Tutors
            </div>

            <div className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700">
              ✓ Safe Learning
            </div>

            <div className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700">
              ✓ Fast Response
            </div>

          </div>

          {/* Buttons */}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row justify-center lg:justify-start">

            <motion.button
              whileHover={{ y: -2, }}
              whileTap={{ scale: 0.97,  }}
              onClick={scrolTutors }

              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-black px-7 py-4 font-semibold text-white transition hover:bg-slate-900"
            >

              <Search size={18}  />
                    Explore Tutors
                </motion.button>

            <motion.button
              whileHover={{ y: -2, }}
              whileTap={{ scale: 0.97, }}
              onClick={() => navigate("/become-tutor") }

              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-7 py-4 font-semibold text-slate-800 transition hover:bg-slate-100"
            >

              Become Tutor

              <ArrowRight size={18} />

            </motion.button>

          </div>

        </motion.div>

        {/* RIGHT IMAGE */}

        <motion.div
          initial={{ opacity: 0, x: 30, }}
          animate={{ opacity: 1, x: 0, }}
          transition={{ duration: 0.7,  }}
          className="relative hidden lg:block overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]"
        >

          <div className="relative overflow-hidden">

            {/* IMAGE SLIDER */}

            <motion.div
              animate={{ x: ["0%", "-100%"], }}
              transition={{
                duration: 28,
                repeat: Infinity,
                ease: "linear",
              }}
              className="flex"
            >

              {[...tutorImages, ...tutorImages].map((item, index) => (

                <div
                  key={index}
                  className="relative h-[420px] min-w-full overflow-hidden"
                >

                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />

                  {/* Overlay */}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />

                </div>

              ))}

            </motion.div>

            {/* Floating Main Card */}

            <motion.div
              animate={{ y: [0, -8, 0], }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-8 left-8 max-w-sm rounded-3xl border border-white/20 bg-white/90 p-6 shadow-2xl backdrop-blur-xl"
            >

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-sky-600 text-white shadow-lg">

                  <GraduationCap size={26} />

                </div>

                <div>

                  <h3 className="text-2xl font-black text-slate-900">
                    Learn Better
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    Connect with verified tutors for personalized online and offline
                    learning.
                  </p>

                </div>

              </div>

            </motion.div>

            {/* Top Right Stats */}

            <motion.div
              animate={{ y: [0, 8, 0], }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-6 top-6 rounded-3xl bg-white/95 px-6 py-5 shadow-xl backdrop-blur-xl"
            >

              <h3 className="text-3xl font-black text-blue-600">
                2,000+
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Verified Tutors
              </p>

            </motion.div>

            {/* Bottom Right Stats */}

            <motion.div
              animate={{ y: [0, -8, 0], }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-8 bottom-8 rounded-3xl bg-black px-6 py-5 text-white shadow-xl"
            >

              <h3 className="text-3xl text-amber-300">
                4.9★
              </h3>

              <p className="mt-1 text-sm text-slate-300">
                Parent Rating
              </p>

            </motion.div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}