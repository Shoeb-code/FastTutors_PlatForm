// src/modules/home/components/becomeTutor/HowItWorks.jsx

import {
    UserPlus,
    BadgeCheck,
    BookOpen,
    IndianRupee,
    ArrowRight,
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
          "Complete your tutor profile and verification process to build trust with students and parents.",
  
        icon:
          BadgeCheck,
      },
  
      {
        step: "03",
        title:
          "Receive Student Leads",
  
        description:
          "Start receiving genuine student inquiries based on your expertise, location, and availability.",
  
        icon:
          BookOpen,
      },
  
      {
        step: "04",
        title:
          "Teach & Earn",
  
        description:
          "Teach online or offline, grow your ratings, and increase your earnings every month.",
  
        icon:
          IndianRupee,
      },
    ];
  
    return (
      <section className="bg-slate-50 py-20 md:py-28">
  
        <div className="mx-auto max-w-[1500px] px-5 md:px-8">
  
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
  
            <div className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm">
  
              <span className="text-sm font-semibold text-slate-700">
                Simple Process
              </span>
            </div>
  
            <h2 className="mt-6 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
  
              Start teaching in{" "}
              <span className="text-slate-500">
                just 4 simple steps
              </span>
            </h2>
  
            <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
              FastTutors makes it easy for tutors
              to start teaching, connect with
              students, and build a successful
              tutoring career.
            </p>
          </div>
  
          {/* Timeline Desktop */}
          <div className="relative mt-20 hidden lg:block">
  
            {/* Line */}
            <div className="absolute left-0 top-24 h-[2px] w-full bg-slate-200" />
  
            <div className="grid grid-cols-4 gap-6">
  
              {steps.map(
                (
                  item,
                  index
                ) => {
  
                  const Icon =
                    item.icon;
  
                  return (
                    <div
                      key={
                        item.step
                      }
                      className="relative"
                    >
  
                      {/* Circle */}
                      <div className="relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-[28px] border border-slate-200 bg-white shadow-md">
  
                        <Icon
                          size={30}
                          className="text-slate-900"
                        />
                      </div>
  
                      {/* Card */}
                      <div className="mt-8 rounded-[34px] border border-slate-200 bg-white p-7 shadow-[0_15px_40px_rgba(15,23,42,0.04)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
  
                        {/* Step */}
                        <span className="inline-flex rounded-full bg-slate-100 px-4 py-2 text-xs font-bold tracking-wider text-slate-700">
                          STEP {item.step}
                        </span>
  
                        {/* Title */}
                        <h3 className="mt-5 text-xl font-bold text-slate-900">
                          {item.title}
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
                          <ArrowRight
                            size={20}
                            className="absolute -right-10 top-1/2 text-slate-300"
                          />
                        )}
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          </div>
  
          {/* Mobile Layout */}
          <div className="mt-14 space-y-5 lg:hidden">
  
            {steps.map(
              (
                item
              ) => {
  
                const Icon =
                  item.icon;
  
                return (
                  <div
                    key={
                      item.step
                    }
                    className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm"
                  >
  
                    <div className="flex items-start gap-5">
  
                      {/* Icon */}
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[24px] bg-slate-100">
  
                        <Icon
                          size={28}
                          className="text-slate-900"
                        />
                      </div>
  
                      {/* Content */}
                      <div>
  
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold tracking-wider text-slate-700">
                          STEP{" "}
                          {
                            item.step
                          }
                        </span>
  
                        <h3 className="mt-3 text-lg font-bold text-slate-900">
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
                  </div>
                );
              }
            )}
          </div>
  
          {/* Bottom Highlight */}
          <div className="mt-16 overflow-hidden rounded-[40px] border border-slate-200 bg-white shadow-[0_15px_50px_rgba(15,23,42,0.05)]">
  
            <div className="flex flex-col gap-8 p-8 md:p-10 lg:flex-row lg:items-center lg:justify-between">
  
              <div className="max-w-2xl">
  
                <h3 className="text-2xl font-black text-slate-900 sm:text-3xl">
                  Ready to start teaching?
                </h3>
  
                <p className="mt-3 leading-7 text-slate-600">
                  Create your tutor profile today
                  and start connecting with
                  students actively searching for
                  trusted educators.
                </p>
              </div>
  
              <div className="rounded-[28px] bg-slate-900 px-8 py-6 text-white shadow-xl">
  
                <p className="text-sm text-slate-400">
                  Fast onboarding
                </p>
  
                <h3 className="mt-2 text-4xl font-black">
                  Under 10 mins
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }