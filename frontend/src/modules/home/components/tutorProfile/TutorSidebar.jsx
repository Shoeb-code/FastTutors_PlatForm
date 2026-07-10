import { motion } from "framer-motion";

import {Globe,BookOpen,GraduationCap,Languages,BadgeCheck,Clock3,
  MapPin} from "lucide-react";

export default function TutorSidebar({ tutor }) {
  return (

    <motion.aside
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-5"
    >
      {/* Profile Card */}
      
      <div className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm">

        <div className="border-b border-slate-200 p-6">

          <h2 className="text-xl font-black text-slate-900">
            Tutor Details
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Quick information
          </p>

        </div>

        <div className="space-y-5 p-6">

          {/* Location */}

          <div className="flex items-start gap-3">

            <div className="rounded-xl bg-blue-50 p-3">

              <MapPin
                size={18}
                className="text-blue-600"
              />

            </div>

            <div>

              <p className="text-xs uppercase tracking-wide text-slate-400">
                Location
              </p>

              <h4 className="font-semibold text-slate-900">

                {tutor.location?.city},{" "}
                {tutor.location?.state}

              </h4>

            </div>

          </div>

          {/* Languages */}

          <div className="flex items-start gap-3">

            <div className="rounded-xl bg-emerald-50 p-3">

              <Languages
                size={18}
                className="text-emerald-600"
              />

            </div>

            <div className="flex-1">

              <p className="text-xs uppercase tracking-wide text-slate-400">
                Languages
              </p>

              <div className="mt-2 flex flex-wrap gap-2">

                {tutor.languages?.map((lang) => (

                  <span
                    key={lang}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    {lang}
                  </span>

                ))}

              </div>

            </div>

          </div>

          {/* Subjects */}

          <div className="flex items-start gap-3">

            <div className="rounded-xl bg-orange-50 p-3">

              <BookOpen
                size={18}
                className="text-orange-600"
              />

            </div>

            <div className="flex-1">

              <p className="text-xs uppercase tracking-wide text-slate-400">
                Subjects
              </p>

              <div className="mt-2 flex flex-wrap gap-2">

                {tutor.subjects?.map((subject) => (

                  <span
                    key={subject}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700" >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </div>
                    {/* Classes */}

          <div className="flex items-start gap-3">

            <div className="rounded-xl bg-purple-50 p-3">

              <GraduationCap
                size={18}
                className="text-purple-600"
              />

            </div>

            <div className="flex-1">

              <p className="text-xs uppercase tracking-wide text-slate-400">
                Classes
              </p>

              <div className="mt-2 flex flex-wrap gap-2">

                {tutor.classes?.map((item) => (

                  <span
                    key={item}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700" >
                    Class {item}
                  </span>
                ))}
              </div>

            </div>

          </div>

          {/* Teaching Mode */}

          <div className="flex items-start gap-3">

            <div className="rounded-xl bg-cyan-50 p-3">

              <Globe
                size={18}
                className="text-cyan-600"
              />

            </div>

            <div className="flex-1">

              <p className="text-xs uppercase tracking-wide text-slate-400">
                Teaching Mode
              </p>

              <div className="mt-2 flex flex-wrap gap-2">

                {tutor.teachingModes?.map((mode) => (

                  <span
                    key={mode}
                    className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold capitalize text-cyan-700"
                  >
                    {mode}
                  </span>
                ))}
              </div>

            </div>

          </div>

          {/* Expertise */}

          <div className="flex items-start gap-3">

            <div className="rounded-xl bg-amber-50 p-3">

              <BadgeCheck
                size={18}
                className="text-amber-600"
              />

            </div>

            <div className="flex-1">

              <p className="text-xs uppercase tracking-wide text-slate-400">
                Expertise
              </p>

              <div className="mt-2 flex flex-wrap gap-2">

                {tutor.expertise?.map((item) => (

                  <span
                    key={item}
                    className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700"
                  >
                    {item}
                  </span>

                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Availability Card */}

      <div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm">

        <div className="flex items-center justify-between">

          <div>

            <h3 className="font-bold text-slate-900">
              Availability
            </h3>

            <p className="text-sm text-slate-500">
              Current tutor status
            </p>

          </div>

          <div
            className={`h-3 w-3 rounded-full ${
              tutor.isAvailable ? "bg-emerald-500": "bg-red-500" }`}
          />

        </div>

        <div className="mt-5 space-y-4">

          <div className="flex items-center justify-between">

            <span className="text-slate-500">
              Status
            </span>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                tutor.isAvailable ? "bg-emerald-100 text-emerald-700"
                  : "bg-red-100 text-red-700" }`} >

                 {tutor.isAvailable ? "Available": "Busy"}
            </span>

          </div>

          <div className="flex items-center justify-between">

            <span className="text-slate-500">
              Response Time
            </span>

            <div className="flex items-center gap-2">

              <Clock3
                size={15}
                className="text-slate-400"
              />

              <span className="font-medium text-slate-900">
                Within 1 Hour
              </span>

            </div>

          </div>

          {tutor.pricing?.freeDemoClass && (

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">

              <div className="flex items-center gap-2">

                <BadgeCheck
                  size={18}
                  className="text-emerald-600"
                />

                <span className="font-semibold text-emerald-700">
                  Free Demo Available
                </span>
              </div>
            </div> )}
        </div>

      </div>
            {/* ================= Quick Stats ================= */}

      <div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm">

        <h3 className="text-lg font-bold text-slate-900">
          Tutor Statistics
        </h3>

        <div className="mt-5 grid grid-cols-2 gap-4">

          <div className="rounded-2xl bg-slate-50 p-4">

            <p className="text-xs uppercase tracking-wide text-slate-400">
              Students
            </p>

            <h4 className="mt-2 text-2xl font-black text-slate-900">
              {tutor.totalStudents || 0}
            </h4>

          </div>

          <div className="rounded-2xl bg-slate-50 p-4">

            <p className="text-xs uppercase tracking-wide text-slate-400">
              Classes
            </p>

            <h4 className="mt-2 text-2xl font-black text-slate-900">
              {tutor.totalClasses || 0}
            </h4>

          </div>

          <div className="rounded-2xl bg-slate-50 p-4">

            <p className="text-xs uppercase tracking-wide text-slate-400">
              Reviews
            </p>

            <h4 className="mt-2 text-2xl font-black text-slate-900">
              {tutor.totalReviews || 0}
            </h4>

          </div>

          <div className="rounded-2xl bg-slate-50 p-4">

            <p className="text-xs uppercase tracking-wide text-slate-400">
              Rating
            </p>

            <h4 className="mt-2 flex items-center gap-1 text-2xl font-black text-slate-900">

              <span>
                {Number( tutor.averageRating || 0  ).toFixed(1)}
              </span>

              <span className="text-yellow-500"> ★ </span>
            </h4>
          </div>
        </div>

      </div>

      {/* ================= Trust Card ================= */}

      <div className="rounded-[26px] bg-gradient-to-br from-slate-900 via-slate-800 to-black p-6 text-white shadow-lg">

        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-white/10 p-3">
            <BadgeCheck
              size={22}
              className="text-emerald-400"
            />
          </div>
          <div>

            <h3 className="text-lg font-bold">
              FastTutors Verified
            </h3>

            <p className="text-sm text-slate-300">
              Safe & Trusted Platform
            </p>
          </div>
        </div>

        <p className="mt-5 text-sm leading-7 text-slate-300">

          FastTutors verifies tutor profiles, reviews,
          and academic information to help parents
          choose the right tutor with confidence.

        </p>

      </div>

      {/* ================= CTA ================= */}

      <div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm">

        <motion.button
          whileHover={{ y: -2,}}
          whileTap={{ scale: 0.97,}}
          className="w-full rounded-2xl bg-black py-4 font-semibold text-white transition hover:bg-slate-900" >
          Contact Tutor
        </motion.button>

        <motion.button
          whileHover={{ y: -2, }}
          whileTap={{ scale: 0.97,}}
          className="mt-3 w-full rounded-2xl border border-slate-300 bg-white py-4 font-semibold text-slate-700 transition hover:bg-slate-100" >

          Book Free Demo
        </motion.button>

        <motion.button
          whileHover={{ y: -2,}}
          whileTap={{ scale: 0.97,}}
          className="mt-3 w-full rounded-2xl border border-slate-300 py-4 font-semibold text-slate-700 transition hover:bg-slate-50">

          Save Tutor
        </motion.button>

      </div>
    </motion.aside>  );

}