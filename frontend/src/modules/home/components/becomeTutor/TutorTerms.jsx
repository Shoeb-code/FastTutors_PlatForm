// src/modules/home/components/becomeTutor/TutorTerms.jsx

import { motion } from "framer-motion";

import {
  ShieldCheck,
  BadgeCheck,
  FileText,
  Ban,
  CircleCheckBig,
  Sparkles,
} from "lucide-react";

export default function TutorTerms() {

  const requirements = [
    "Provide accurate educational and personal information",
    "Maintain respectful communication with students and parents",
    "Complete profile verification for better trust",
    "Follow FastTutors platform policies and guidelines",
  ];

  const responsibilities = [
    "Attend scheduled classes professionally",
    "Keep profile details updated",
    "Maintain high teaching quality and discipline",
    "Avoid misleading claims or fake credentials",
  ];

  const prohibited = [
    "Fake profiles or false qualifications",
    "Abusive behaviour with parents or students",
    "Misleading pricing or spam activity",
    "Violating platform ethics or safety standards",
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-slate-50 py-16 md:py-24">

      {/* Glow */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.08, 0.15, 0.08],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-slate-200 blur-[100px]"
      />

      <div className="relative mx-auto max-w-[1500px] px-5 md:px-8">

        {/* HEADER */}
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
            duration: 0.6,
          }}
          className="mx-auto max-w-3xl text-center"
        >

          {/* Badge */}
          <motion.div
            whileHover={{
              scale: 1.04,
            }}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm"
          >

            <ShieldCheck
              size={16}
              className="text-slate-700"
            />

            <span className="text-sm font-semibold text-slate-700">
              Terms & Guidelines
            </span>
          </motion.div>

          {/* Heading */}
          <h2 className="mt-6 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">

            Tutor terms &{" "}

            <span className="bg-gradient-to-r from-slate-900 to-slate-500 bg-clip-text text-transparent">
              platform expectations
            </span>
          </h2>

          {/* Description */}
          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
            FastTutors is built on
            trust, professionalism,
            and quality education.
            Here’s what tutors agree
            to while teaching on our
            platform.
          </p>
        </motion.div>

        {/* CARDS */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3">

          {/* Requirements */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            whileHover={{
              y: -8,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.4,
            }}
            className="group overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.05)]"
          >

            {/* Header */}
            <div className="border-b border-slate-100 bg-slate-50 p-6 md:p-7">

              <motion.div
                whileHover={{
                  rotate: 6,
                  scale: 1.08,
                }}
                className="flex h-16 w-16 items-center justify-center rounded-[24px] bg-white shadow-sm"
              >

                <BadgeCheck
                  size={28}
                  className="text-slate-900"
                />
              </motion.div>

              <h3 className="mt-5 text-2xl font-black text-slate-900">
                Requirements
              </h3>

              <p className="mt-2 text-slate-500">
                What we expect before
                you begin teaching.
              </p>
            </div>

            <div className="space-y-5 p-6 md:p-7">

              {requirements.map(
                (
                  item
                ) => (
                  <motion.div
                    key={item}
                    whileHover={{
                      x: 4,
                    }}
                    className="flex items-start gap-4"
                  >

                    <CircleCheckBig
                      size={20}
                      className="mt-1 shrink-0 text-emerald-600"
                    />

                    <p className="leading-7 text-slate-700">
                      {item}
                    </p>
                  </motion.div>
                )
              )}
            </div>
          </motion.div>

          {/* Responsibilities */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            whileHover={{
              y: -8,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              delay: 0.08,
            }}
            className="group overflow-hidden rounded-[36px] bg-slate-900 text-white shadow-[0_25px_60px_rgba(15,23,42,0.18)]"
          >

            <div className="border-b border-white/10 p-6 md:p-7">

              <motion.div
                whileHover={{
                  rotate: 6,
                  scale: 1.08,
                }}
                className="flex h-16 w-16 items-center justify-center rounded-[24px] bg-white/10"
              >

                <FileText
                  size={28}
                />
              </motion.div>

              <h3 className="mt-5 text-2xl font-black">
                Tutor Responsibilities
              </h3>

              <p className="mt-2 text-slate-400">
                Professional expectations while teaching.
              </p>
            </div>

            <div className="space-y-5 p-6 md:p-7">

              {responsibilities.map(
                (
                  item
                ) => (
                  <motion.div
                    key={item}
                    whileHover={{
                      x: 4,
                    }}
                    className="flex items-start gap-4"
                  >

                    <CircleCheckBig
                      size={20}
                      className="mt-1 shrink-0 text-emerald-400"
                    />

                    <p className="leading-7 text-slate-300">
                      {item}
                    </p>
                  </motion.div>
                )
              )}
            </div>
          </motion.div>

          {/* Restrictions */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            whileHover={{
              y: -8,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              delay: 0.15,
            }}
            className="group overflow-hidden rounded-[36px] border border-red-200 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.05)]"
          >

            <div className="border-b border-red-100 bg-red-50 p-6 md:p-7">

              <motion.div
                whileHover={{
                  rotate: 6,
                  scale: 1.08,
                }}
                className="flex h-16 w-16 items-center justify-center rounded-[24px] bg-white"
              >

                <Ban
                  size={28}
                  className="text-red-600"
                />
              </motion.div>

              <h3 className="mt-5 text-2xl font-black text-slate-900">
                Prohibited Activities
              </h3>

              <p className="mt-2 text-slate-500">
                Actions leading to suspension.
              </p>
            </div>

            <div className="space-y-5 p-6 md:p-7">

              {prohibited.map(
                (
                  item
                ) => (
                  <motion.div
                    key={item}
                    whileHover={{
                      x: 4,
                    }}
                    className="flex items-start gap-4"
                  >

                    <CircleCheckBig
                      size={20}
                      className="mt-1 shrink-0 text-red-500"
                    />

                    <p className="leading-7 text-slate-700">
                      {item}
                    </p>
                  </motion.div>
                )
              )}
            </div>
          </motion.div>
        </div>

        {/* BOTTOM CARD */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          whileHover={{
            y: -5,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
          }}
          className="mt-16 overflow-hidden rounded-[40px] border border-slate-200 bg-white shadow-[0_15px_50px_rgba(15,23,42,0.05)]"
        >

          <div className="flex flex-col gap-8 p-6 md:p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">

            <div className="max-w-2xl">

              <h3 className="text-2xl font-black text-slate-900 sm:text-3xl">
                Why these rules matter
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                These standards help
                tutors build stronger
                reputations and long-term
                student trust.
              </p>
            </div>

            <motion.div
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat:
                  Infinity,
              }}
              className="rounded-[30px] bg-slate-900 px-8 py-6 text-white shadow-xl"
            >

              <p className="text-sm text-slate-300">
                Platform Trust Score
              </p>

              <h3 className="mt-2 text-3xl font-black sm:text-4xl">
                99%
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Verified & safe learning
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}