// src/modules/home/components/becomeTutor/BecomeTutorCTA.jsx

import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Users,
  IndianRupee,
  Sparkles,
} from "lucide-react";

export default function BecomeTutorCTA() {

  const stats = [
    {
      icon: Users,
      value: "10K+",
      label: "Students",
    },
    {
      icon: BadgeCheck,
      value: "2K+",
      label: "Verified Tutors",
    },
    {
      icon: IndianRupee,
      value: "₹80K+",
      label: "Monthly Potential",
    },
  ];

  return (
    <section className="bg-slate-50 px-5 py-20 md:px-8 md:py-28">

      <div className="mx-auto max-w-[1500px]">

        <div className="relative overflow-hidden rounded-[40px] border border-slate-200 bg-white shadow-[0_25px_60px_rgba(15,23,42,0.06)]">

          {/* Soft Background */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(15,23,42,0.04),transparent_30%)]" />

          <div className="relative grid items-center gap-14 p-8 md:p-12 lg:grid-cols-2 lg:p-16">

            {/* LEFT */}
            <div className="max-w-2xl">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2">

                <Sparkles
                  size={16}
                  className="text-slate-700"
                />

                <span className="text-sm font-semibold text-slate-700">
                  Start Your Tutoring Journey
                </span>
              </div>

              {/* Heading */}
              <h2 className="mt-6 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl lg:leading-[1.1]">

                Ready to become a{" "}
                <span className="text-slate-500">
                  top tutor?
                </span>
              </h2>

              {/* Description */}
              <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                Join FastTutors and connect with
                thousands of students actively
                looking for trusted tutors.
                Teach online or offline, set your
                own pricing, and grow your
                professional teaching career.
              </p>

              {/* Features */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">

                {[
                  "Flexible teaching schedule",
                  "Verified student leads",
                  "Higher visibility with FastCoins",
                  "No joining fees",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-white">

                      <BadgeCheck
                        size={16}
                      />
                    </div>

                    <span className="font-medium text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">

                <Link
                  to="/tutor-register?role=tutor"
                  className="group inline-flex items-center justify-center gap-2 rounded-[24px] bg-slate-900 px-7 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-slate-800"
                >
                  Become a Tutor

                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/"
                  className="inline-flex items-center justify-center rounded-[24px] border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-800 transition hover:bg-slate-100"
                >
                  Explore Platform
                </Link>
              </div>
            </div>

            {/* RIGHT */}
            <div className="relative">

              {/* Main Premium Card */}
              <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-slate-900 text-white shadow-[0_20px_60px_rgba(15,23,42,0.25)]">

                {/* Top */}
                <div className="border-b border-white/10 p-8">

                  <div className="flex items-center gap-4">

                    <img
                      src="https://ui-avatars.com/api/?name=Top+Tutor&background=ffffff&color=111827"
                      alt="Tutor"
                      className="h-20 w-20 rounded-[24px]"
                    />

                    <div>
                      <h3 className="text-2xl font-black">
                        Top Tutor
                      </h3>

                      <p className="text-slate-400">
                        Mathematics • Science
                      </p>
                    </div>
                  </div>

                  {/* Earnings */}
                  <div className="mt-8 rounded-[28px] bg-white/10 p-6 backdrop-blur-xl">

                    <p className="text-sm text-slate-400">
                      Monthly Earnings
                    </p>

                    <h2 className="mt-2 text-5xl font-black tracking-tight">
                      ₹52,000
                    </h2>

                    <p className="mt-2 text-sm text-emerald-400">
                      +18% this month
                    </p>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 divide-x divide-white/10">

                  {stats.map((item) => {
                    const Icon =
                      item.icon;

                    return (
                      <div
                        key={
                          item.label
                        }
                        className="p-5 text-center"
                      >
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[18px] bg-white/10">

                          <Icon
                            size={20}
                          />
                        </div>

                        <h4 className="mt-4 text-xl font-bold">
                          {
                            item.value
                          }
                        </h4>

                        <p className="text-xs text-slate-400">
                          {
                            item.label
                          }
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Floating Card */}
              <div className="absolute -left-4 top-10 hidden rounded-[24px] border border-slate-200 bg-white p-4 shadow-2xl lg:block">

                <p className="text-sm text-slate-500">
                  Student Requests
                </p>

                <h3 className="text-2xl font-black text-slate-900">
                  45+
                </h3>
              </div>

              {/* Floating Card */}
              <div className="absolute -bottom-5 right-0 hidden rounded-[24px] border border-slate-200 bg-white p-4 shadow-2xl lg:block">

                <p className="text-sm text-slate-500">
                  Tutor Rating
                </p>

                <h3 className="text-2xl font-black text-slate-900">
                  ⭐ 4.9
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}