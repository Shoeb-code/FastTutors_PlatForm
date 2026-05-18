// src/modules/home/components/about/HowFastTutorsWorks.jsx

import { motion } from "framer-motion";
import {
  Search,
  UserCheck,
  GraduationCap,
  Wallet,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export default function HowFastTutorsWorks() {

  const parentFlow = [
    {
      step: "01",
      icon: Search,
      title: "Search Tutors",
      description:
        "Browse tutors based on subject, city, class, pricing, and teaching style.",
    },

    {
      step: "02",
      icon: UserCheck,
      title: "Compare Profiles",
      description:
        "Review tutor experience, ratings, subjects, and qualifications.",
    },

    {
      step: "03",
      icon: GraduationCap,
      title: "Start Learning",
      description:
        "Book classes and begin personalized learning online or offline.",
    },
  ];

  const tutorFlow = [
    {
      step: "01",
      icon: UserCheck,
      title: "Create Profile",
      description:
        "Build a strong tutor profile with experience, subjects, and expertise.",
    },

    {
      step: "02",
      icon: Sparkles,
      title: "Get Visibility",
      description:
        "Boost discoverability with profile strength and FastCoins visibility.",
    },

    {
      step: "03",
      icon: Wallet,
      title: "Teach & Earn",
      description:
        "Connect with students and grow flexible income opportunities.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f8fafc] py-20 md:py-28">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-indigo-50/40 to-sky-50/30" />

      {/* Glow */}
      <div className="absolute left-[-120px] top-0 h-[320px] w-[320px] rounded-full bg-violet-300/20 blur-[120px]" />

      <div className="absolute right-[-100px] bottom-0 h-[350px] w-[350px] rounded-full bg-sky-300/20 blur-[120px]" />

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

          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-5 py-2 shadow-lg backdrop-blur-xl">

            <Sparkles
              size={16}
              className="text-indigo-600"
            />

            <span className="text-sm font-semibold text-slate-700">
              How FastTutors Works
            </span>
          </div>

          <h2 className="mt-6 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">

            One platform for{" "}

            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 bg-clip-text text-transparent">
              better learning
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">
            FastTutors simplifies education
            by helping parents discover trusted
            tutors while giving educators tools
            to grow successful teaching careers.
          </p>
        </motion.div>

        {/* Timeline Layout */}
        <div className="relative mt-24 grid gap-10 xl:grid-cols-2">

          {/* CENTER LINE DESKTOP */}
          <div className="absolute left-1/2 top-0 hidden h-full w-[2px] -translate-x-1/2 bg-gradient-to-b from-indigo-200 via-violet-300 to-sky-300 xl:block" />

          {/* Parents Side */}
          <div>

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
              className="mb-10"
            >
              <span className="rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700">
                For Parents
              </span>

              <h3 className="mt-5 text-3xl font-black text-slate-900">
                Find the perfect tutor
              </h3>
            </motion.div>

            <div className="space-y-8">

              {parentFlow.map(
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
                          0.15,
                      }}
                      whileHover={{
                        y: -6,
                      }}
                      className="group relative rounded-[36px] border border-white/40 bg-white/80 p-7 shadow-lg backdrop-blur-2xl"
                    >

                      <div className="flex items-start gap-5">

                        {/* Step */}
                        <div className="flex flex-col items-center">

                          <div className="flex h-16 w-16 items-center justify-center rounded-[24px] bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-xl">

                            <Icon
                              size={28}
                            />
                          </div>

                          {index !==
                            parentFlow.length -
                              1 && (
                            <div className="mt-4 h-16 w-[2px] bg-slate-200" />
                          )}
                        </div>

                        {/* Content */}
                        <div>

                          <span className="rounded-full bg-sky-50 px-3 py-1 text-sm font-bold text-sky-700">
                            STEP{" "}
                            {
                              item.step
                            }
                          </span>

                          <h4 className="mt-4 text-2xl font-black text-slate-900">
                            {
                              item.title
                            }
                          </h4>

                          <p className="mt-3 leading-7 text-slate-600">
                            {
                              item.description
                            }
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                }
              )}
            </div>
          </div>

          {/* Tutors Side */}
          <div>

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
              className="mb-10"
            >
              <span className="rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
                For Tutors
              </span>

              <h3 className="mt-5 text-3xl font-black text-slate-900">
                Grow your teaching career
              </h3>
            </motion.div>

            <div className="space-y-8">

              {tutorFlow.map(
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
                          0.15,
                      }}
                      whileHover={{
                        y: -6,
                      }}
                      className="group relative rounded-[36px] border border-white/40 bg-white/80 p-7 shadow-lg backdrop-blur-2xl"
                    >

                      <div className="flex items-start gap-5">

                        <div className="flex flex-col items-center">

                          <div className="flex h-16 w-16 items-center justify-center rounded-[24px] bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-xl">

                            <Icon
                              size={28}
                            />
                          </div>

                          {index !==
                            tutorFlow.length -
                              1 && (
                            <div className="mt-4 h-16 w-[2px] bg-slate-200" />
                          )}
                        </div>

                        <div>

                          <span className="rounded-full bg-violet-50 px-3 py-1 text-sm font-bold text-violet-700">
                            STEP{" "}
                            {
                              item.step
                            }
                          </span>

                          <h4 className="mt-4 text-2xl font-black text-slate-900">
                            {
                              item.title
                            }
                          </h4>

                          <p className="mt-3 leading-7 text-slate-600">
                            {
                              item.description
                            }
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                }
              )}
            </div>
          </div>
        </div>

        {/* Bottom CTA Card */}
        <motion.div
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
          className="mt-20 overflow-hidden rounded-[42px] bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 p-[1px] shadow-[0_20px_70px_rgba(99,102,241,0.25)]"
        >

          <div className="rounded-[41px] bg-white px-8 py-10 md:px-12">

            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

              <div className="max-w-2xl">

                <h3 className="text-3xl font-black text-slate-900">
                  Smarter learning starts here
                </h3>

                <p className="mt-3 leading-8 text-slate-600">
                  Whether you're a parent
                  searching for trusted tutors
                  or an educator ready to grow,
                  FastTutors makes learning
                  simpler.
                </p>
              </div>

              <motion.div
                whileHover={{
                  x: 5,
                }}
                className="flex h-16 w-16 items-center justify-center rounded-[22px] bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-xl"
              >
                <ArrowRight
                  size={28}
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}