// src/modules/home/components/becomeTutor/BecomeTutorHero.jsx

import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  IndianRupee,
  Users,
} from "lucide-react";

export default function BecomeTutorHero() {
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
    <section className="relative overflow-hidden bg-white">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white" />

      <div className="relative mx-auto max-w-[1500px] px-5 py-16 md:px-8 lg:py-24">

        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <div className="max-w-3xl">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 shadow-sm">

              <div className="h-2 w-2 rounded-full bg-emerald-500" />

              <span className="text-sm font-semibold text-slate-700">
                Join India's Growing Tutor Network
              </span>
            </div>

            {/* Heading */}
            <h1 className="mt-7 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl lg:leading-[1.1]">

              Teach.
              <span className="text-slate-500">
                {" "}Inspire.
              </span>

              <br />

              Earn with{" "}
              <span className="relative inline-block">
                FastTutors

                <span className="absolute -bottom-1 left-0 h-[5px] w-full rounded-full bg-slate-900/10" />
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              Build your tutoring career with FastTutors.
              Teach students online or offline, manage
              your own schedule, and grow your income
              while making a real impact.
            </p>

            {/* CTA */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">

              <Link
                to="/tutor-register?role=tutor"
                className="group inline-flex items-center justify-center gap-2 rounded-[24px] bg-slate-900 px-7 py-4 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-slate-800"
              >
                Become a Tutor

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/tutors"
                className="inline-flex items-center justify-center rounded-[24px] border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-800 transition hover:bg-slate-100"
              >
                Explore Tutors
              </Link>
            </div>

            {/* Small Note */}
            <p className="mt-5 text-sm text-slate-500">
              No joining fees • Flexible teaching •
              Fast onboarding
            </p>
          </div>

          {/* RIGHT CARD */}
          <div className="relative">

            {/* Main Card */}
            <div className="overflow-hidden rounded-[40px] border border-slate-200 bg-white shadow-[0_25px_60px_rgba(15,23,42,0.08)]">

              {/* Top */}
              <div className="border-b border-slate-100 bg-slate-50 p-6">

                <div className="flex items-center gap-3">

                  <img
                    src="https://ui-avatars.com/api/?name=Shoeb+Tutor&background=0f172a&color=fff"
                    alt="Tutor"
                    className="h-16 w-16 rounded-2xl object-cover"
                  />

                  <div>
                    <h3 className="font-bold text-slate-900">
                      Shoeb Khan
                    </h3>

                    <p className="text-sm text-slate-500">
                      Mathematics Tutor
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-[24px] bg-emerald-50 p-4">

                  <p className="text-sm font-medium text-emerald-700">
                    Monthly Earnings
                  </p>

                  <h2 className="mt-1 text-3xl font-black text-emerald-700">
                    ₹42,500
                  </h2>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 divide-x divide-slate-100">

                {stats.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="p-5 text-center"
                    >
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100">
                        <Icon
                          size={20}
                          className="text-slate-700"
                        />
                      </div>

                      <h4 className="mt-4 text-xl font-bold text-slate-900">
                        {item.value}
                      </h4>

                      <p className="text-sm text-slate-500">
                        {item.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -left-5 top-8 hidden rounded-[24px] border border-slate-200 bg-white p-4 shadow-xl lg:block">

              <p className="text-sm text-slate-500">
                Active Students
              </p>

              <h3 className="text-2xl font-bold text-slate-900">
                128+
              </h3>
            </div>

            <div className="absolute -bottom-5 right-0 hidden rounded-[24px] border border-slate-200 bg-white p-4 shadow-xl lg:block">

              <p className="text-sm text-slate-500">
                Tutor Rating
              </p>

              <h3 className="text-2xl font-bold text-slate-900">
                ⭐ 4.9
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}