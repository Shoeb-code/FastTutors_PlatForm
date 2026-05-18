// src/modules/home/components/about/TrustSafety.jsx

import { motion } from "framer-motion";
import {
  ShieldCheck,
  BadgeCheck,
  Lock,
  UserCheck,
  CheckCircle2,
  Sparkles,
  Star,
  Eye,
} from "lucide-react";

export default function TrustSafety() {

  const trustCards = [
    {
      icon:
        BadgeCheck,
      title:
        "Verified Tutors",
      description:
        "Every tutor profile includes education, expertise, and teaching experience verification.",
      color:
        "from-emerald-500 to-teal-500",
      bg:
        "bg-emerald-50",
    },

    {
      icon:
        Lock,
      title:
        "Privacy Protection",
      description:
        "Student and parent information stays secure with trusted communication standards.",
      color:
        "from-sky-500 to-cyan-500",
      bg:
        "bg-sky-50",
    },

    {
      icon:
        UserCheck,
      title:
        "Trusted Community",
      description:
        "We encourage transparency between tutors and families for better learning outcomes.",
      color:
        "from-violet-500 to-indigo-500",
      bg:
        "bg-violet-50",
    },
  ];

  const checklist = [
    "Verified tutor profiles",
    "Transparent qualifications",
    "Safe parent–tutor interactions",
    "Privacy-first approach",
    "Continuous quality monitoring",
    "Professional education standards",
  ];

  return (
    <section className="relative overflow-hidden bg-[#f8fafc] py-20 md:py-28">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-emerald-50/20 to-sky-50/20" />

      {/* Glow */}
      <div className="absolute left-[-100px] top-10 h-[320px] w-[320px] rounded-full bg-emerald-300/20 blur-[120px]" />

      <div className="absolute right-[-80px] bottom-0 h-[350px] w-[350px] rounded-full bg-sky-300/20 blur-[120px]" />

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

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white/80 px-5 py-2 shadow-lg backdrop-blur-xl">

            <Sparkles
              size={16}
              className="text-emerald-600"
            />

            <span className="text-sm font-semibold text-slate-700">
              Trust & Safety
            </span>
          </div>

          <h2 className="mt-6 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">

            Built on{" "}

            <span className="bg-gradient-to-r from-emerald-600 via-sky-500 to-indigo-600 bg-clip-text text-transparent">
              trust, quality &
              safety
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">
            FastTutors is designed to help
            parents feel confident while
            helping tutors grow professionally
            in a safe and trusted ecosystem.
          </p>
        </motion.div>

        {/* Main Layout */}
        <div className="mt-20 grid gap-8 xl:grid-cols-12">

          {/* LEFT TRUST DASHBOARD */}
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
            className="relative overflow-hidden rounded-[42px] bg-gradient-to-br from-gray-700 via-gray-950 to-gray-700 p-8 text-white shadow-[0_30px_80px_rgba(16,185,129,0.22)] xl:col-span-5"
          >

            {/* Glow */}
            <div className="absolute right-0 top-0 h-[250px] w-[250px] rounded-full bg-white/10 blur-[90px]" />

            <div className="relative">

              <div className="flex h-20 w-20 items-center justify-center rounded-[30px] bg-white/15 backdrop-blur-xl">

                <ShieldCheck
                  size={40}
                />
              </div>

              <p className="mt-8 text-sm uppercase tracking-[0.25em] text-white/70">
                Safe Learning Environment
              </p>

              <h3 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">
                Education deserves trust
              </h3>

              <p className="mt-5 leading-8 text-white/85">
                We prioritize verified tutors,
                transparency, and secure
                experiences to help parents
                and students learn confidently.
              </p>

              {/* Trust Metrics */}
              <div className="mt-10 grid grid-cols-3 gap-4">

                {[
                  {
                    value:
                      "98%",
                    label:
                      "Parent Trust",
                  },
                  {
                    value:
                      "2K+",
                    label:
                      "Tutors",
                  },
                  {
                    value:
                      "99%",
                    label:
                      "Safe Learning",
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
                    Parent Confidence
                  </span>
                </div>

                <p className="mt-3 text-white/80">
                  “FastTutors helped us find
                  reliable and qualified tutors
                  with complete peace of mind.”
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <div className="space-y-6 xl:col-span-7">

            {/* Trust Cards */}
            <div className="grid gap-6 md:grid-cols-3">

              {trustCards.map(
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
                          0.1,
                      }}
                      whileHover={{
                        y: -8,
                      }}
                      className="group rounded-[36px] border border-white/40 bg-white/80 p-6 shadow-lg backdrop-blur-2xl"
                    >

                      <div className={`flex h-16 w-16 items-center justify-center rounded-[22px] ${item.bg}`}>

                        <Icon
                          size={28}
                          className="text-slate-800"
                        />
                      </div>

                      <h3 className="mt-6 text-xl font-black text-slate-900">
                        {
                          item.title
                        }
                      </h3>

                      <p className="mt-3 leading-7 text-slate-600">
                        {
                          item.description
                        }
                      </p>
                    </motion.div>
                  );
                }
              )}
            </div>

            {/* Checklist Card */}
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
              className="overflow-hidden rounded-[42px] border border-white/40 bg-white/80 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.06)] backdrop-blur-2xl"
            >

              <div className="flex items-center gap-4">

                <div className="flex h-16 w-16 items-center justify-center rounded-[24px] bg-gradient-to-r from-emerald-800 to-sky-700 text-white shadow-lg">

                  <Eye
                    size={28}
                  />
                </div>

                <div>
                  <h3 className="text-2xl font-black text-slate-900">
                    What makes FastTutors safe?
                  </h3>

                  <p className="mt-1 text-slate-500">
                    Our commitment to secure
                    learning experiences.
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">

                {checklist.map(
                  (
                    item
                  ) => (
                    <motion.div
                      whileHover={{
                        x: 4,
                      }}
                      key={item}
                      className="flex items-center gap-4 rounded-[24px] bg-slate-50 p-5"
                    >

                      <CheckCircle2
                        size={22}
                        className="shrink-0 text-emerald-500"
                      />

                      <span className="font-medium text-slate-700">
                        {item}
                      </span>
                    </motion.div>
                  )
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}