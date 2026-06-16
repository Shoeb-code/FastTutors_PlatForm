// src/modules/home/components/becomeTutor/HowItWorks.jsx

import { motion } from "framer-motion";

import {
  UserPlus,
  BadgeCheck,
  BookOpen,
  IndianRupee,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function HowItWorks() {

  const steps = [
    {
      step: "01",
      title:
        "Create Your Tutor Profile",

      description:
        "Sign up and build your tutor profile with subjects, experience, qualifications, and teaching preferences.",

      icon:
        UserPlus,
    },

    {
      step: "02",
      title:
        "Get Verified",

      description:
        "Complete your tutor verification process to build trust with parents and students.",

      icon:
        BadgeCheck,
    },

    {
      step: "03",
      title:
        "Receive Student Leads",

      description:
        "Get genuine student inquiries based on your expertise, availability, and location.",

      icon:
        BookOpen,
    },

    {
      step: "04",
      title:
        "Teach & Earn",

      description:
        "Teach online or offline, improve ratings, and grow monthly earnings.",

      icon:
        IndianRupee,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-16 md:py-24">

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

          <motion.div
            whileHover={{
              scale: 1.04,
            }}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm"
          >

            <Sparkles
              size={16}
              className="text-slate-700"
            />

            <span className="text-sm font-semibold text-slate-700">
              Simple Process
            </span>
          </motion.div>

          <h2 className="mt-6 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Start teaching in{" "}

            <span className="bg-gradient-to-r from-slate-900 to-slate-500 bg-clip-text text-transparent">
              just 4 simple steps
            </span>
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
            FastTutors makes it easy
            to start teaching,
            connect with students,
            and grow your tutoring
            career.
          </p>
        </motion.div>

        {/* DESKTOP */}
        <div className="relative mt-20 hidden lg:block">

          {/* Timeline */}
          <div className="absolute left-0 top-28 h-[2px] w-full bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200" />

          <div className="grid grid-cols-4 gap-6">

            {steps.map(
              (
                item,
                index
              ) => {

                const Icon =
                  item.icon;

                return (
                  <motion.div
                    key={
                      item.step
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
                        index * 0.12,
                    }}
                    className="relative"
                  >

                    {/* Icon Circle */}
                    <motion.div
                      whileHover={{
                        y: -8,
                        scale: 1.06,
                      }}
                      className="relative z-10 mx-auto flex h-24 w-24 items-center justify-center rounded-[30px] border border-slate-200 bg-white shadow-lg"
                    >

                      <Icon
                        size={34}
                        className="text-slate-900"
                      />
                    </motion.div>

                    {/* Card */}
                    <motion.div
                      whileHover={{
                        y: -10,
                      }}
                      className="group mt-8 rounded-[34px] border border-slate-200 bg-white p-7 shadow-[0_15px_40px_rgba(15,23,42,0.04)] transition duration-500 hover:shadow-[0_25px_60px_rgba(15,23,42,0.08)]"
                    >

                      {/* Step */}
                      <span className="inline-flex rounded-full bg-slate-100 px-4 py-2 text-xs font-bold tracking-wider text-slate-700">
                        STEP{" "}
                        {
                          item.step
                        }
                      </span>

                      {/* Title */}
                      <h3 className="mt-5 text-xl font-black text-slate-900">
                        {
                          item.title
                        }
                      </h3>

                      {/* Description */}
                      <p className="mt-4 leading-7 text-slate-600">
                        {
                          item.description
                        }
                      </p>

                      {/* Arrow */}
                      {index !==
                        steps.length -
                          1 && (
                        <motion.div
                          animate={{
                            x: [
                              0,
                              6,
                              0,
                            ],
                          }}
                          transition={{
                            duration: 2,
                            repeat:
                              Infinity,
                          }}
                          className="absolute -right-10 top-1/2 text-slate-300"
                        >
                          <ArrowRight
                            size={22}
                          />
                        </motion.div>
                      )}
                    </motion.div>
                  </motion.div>
                );
              }
            )}
          </div>
        </div>

        {/* MOBILE */}
        <div className="mt-14 space-y-5 lg:hidden">

          {steps.map(
            (
              item,
              index
            ) => {

              const Icon =
                item.icon;

              return (
                <motion.div
                  key={
                    item.step
                  }
                  initial={{
                    opacity: 0,
                    y: 20,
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
                      index * 0.08,
                  }}
                  whileHover={{
                    y: -5,
                  }}
                  className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm"
                >

                  <div className="flex items-start gap-5">

                    {/* Icon */}
                    <motion.div
                      whileHover={{
                        scale:
                          1.08,
                      }}
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[24px] bg-slate-100"
                    >

                      <Icon
                        size={28}
                        className="text-slate-900"
                      />
                    </motion.div>

                    {/* Content */}
                    <div>

                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold tracking-wider text-slate-700">
                        STEP{" "}
                        {
                          item.step
                        }
                      </span>

                      <h3 className="mt-3 text-lg font-black text-slate-900">
                        {
                          item.title
                        }
                      </h3>

                      <p className="mt-2 leading-7 text-slate-600">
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

        {/* CTA CARD */}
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
          whileHover={{
            y: -6,
          }}
          transition={{
            duration: 0.5,
          }}
          className="mt-16 overflow-hidden rounded-[40px] border border-slate-200 bg-white shadow-[0_15px_50px_rgba(15,23,42,0.05)]"
        >

          <div className="flex flex-col gap-8 p-6 md:p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">

            <div className="max-w-2xl">

              <h3 className="text-2xl font-black text-slate-900 sm:text-3xl">
                Ready to start teaching?
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Create your tutor
                profile today and
                start connecting with
                students actively
                searching for trusted
                educators.
              </p>
            </div>

            <motion.div
              whileHover={{
                scale: 1.04,
              }}
              className="rounded-[30px] bg-slate-900 px-8 py-6 text-white shadow-xl"
            >

              <p className="text-sm text-slate-400">
                Fast onboarding
              </p>

              <h3 className="mt-2 text-3xl font-black sm:text-4xl">
                Under 10 mins
              </h3>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}