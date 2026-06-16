// src/modules/tutors/components/findTutors/TutorCard.jsx

import { motion } from "framer-motion";
import {
  MapPin,
  GraduationCap,
  Star,
  Clock3,
  IndianRupee,
  Video,
  Home,
  BadgeCheck,
  ArrowUpRight,
} from "lucide-react";

export default function TutorCard({
  tutor,
}) {
  const isOnline =tutor.teachingMode?.includes("Online");
  const isOffline =tutor.teachingMode?.includes("Offline");

  return (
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
        duration: 0.45,
      }}
      whileHover={{
        y: -10,
      }}
      className="group relative overflow-hidden rounded-[34px] border border-slate-200 bg-white shadow-[0_10px_40px_rgba(15,23,42,0.06)] transition-all duration-500 hover:border-slate-300 hover:shadow-[0_20px_60px_rgba(15,23,42,0.12)]"
    >

      {/* Premium Glow */}
      <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-slate-100 blur-[80px] transition duration-700 group-hover:scale-125" />

      {/* Premium Badge */}
      {tutor.premium && (
        <div className="absolute right-5 top-5 z-20 flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 shadow-sm">

          <BadgeCheck
            size={14}
          />

          Premium
        </div>
      )}

      <div className="relative z-10 p-6">

        {/* TOP */}
        <div className="flex items-start gap-4">

          {/* IMAGE */}
          <motion.div
            whileHover={{
              scale: 1.04,
            }}
            transition={{
              duration: 0.3,
            }}
            className="relative shrink-0"
          >

            <img
              src={
                tutor.profilePhoto
              }
              alt={
                tutor.name
              }
              className="h-24 w-24 rounded-[28px] object-cover shadow-md ring-4 ring-slate-100"
            />

            <div className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-white px-3 py-1 shadow-md">

              <Star
                size={13}
                className="fill-yellow-400 text-yellow-400"
              />

              <span className="text-xs font-bold text-slate-700">
                {
                  tutor.rating
                }
              </span>
            </div>
          </motion.div>

          {/* INFO */}
          <div className="min-w-0 flex-1">

            <div className="flex items-start justify-between gap-4">

              <div>
                <h3 className="truncate text-xl font-black text-slate-900 transition group-hover:text-black">
                  {
                    tutor.name
                  }
                </h3>

                <div className="mt-1 flex items-center gap-1 text-sm text-slate-500">

                  <MapPin
                    size={15}
                  />

                  {
                    tutor.location
                  }
                </div>
              </div>
            </div>

            {/* SUBJECTS */}
            <div className="mt-4 flex flex-wrap gap-2">

              {tutor.subjects?.map(
                (
                  subject
                ) => (
                  <span
                    key={
                      subject
                    }
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-200"
                  >
                    {
                      subject
                    }
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* BIO */}
        <p className="mt-6 line-clamp-2 text-[15px] leading-7 text-slate-600">
          {tutor.bio}
        </p>

        {/* DETAILS */}
        <div className="mt-6 grid grid-cols-2 gap-3">

          {/* Experience */}
          <div className="rounded-[24px] bg-slate-50 p-4 transition hover:bg-slate-100">

            <div className="flex items-center gap-2 text-slate-500">

              <Clock3
                size={16}
              />

              <span className="text-xs font-medium uppercase tracking-wide">
                Experience
              </span>
            </div>

            <h4 className="mt-2 font-bold text-slate-900">
              {
                tutor.experience
              }
            </h4>
          </div>

          {/* Reviews */}
          <div className="rounded-[24px] bg-slate-50 p-4 transition hover:bg-slate-100">

            <div className="flex items-center gap-2 text-slate-500">

              <Star
                size={16}
              />

              <span className="text-xs font-medium uppercase tracking-wide">
                Reviews
              </span>
            </div>

            <h4 className="mt-2 font-bold text-slate-900">
              {
                tutor.reviews
              }{" "}
              Reviews
            </h4>
          </div>
        </div>

        {/* TEACHING MODE */}
        <div className="mt-6">

          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">

            <GraduationCap
              size={17}
            />

            Teaching Mode
          </div>

          <div className="flex flex-wrap gap-2">

            {isOnline && (
              <motion.div
                whileHover={{
                  y: -2,
                }}
                className="flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
              >

                <Video
                  size={15}
                />

                Online
              </motion.div>
            )}

            {isOffline && (
              <motion.div
                whileHover={{
                  y: -2,
                }}
                className="flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700"
              >

                <Home
                  size={15}
                />

                Offline
              </motion.div>
            )}
          </div>
        </div>

        {/* PRICE + CTA */}
        <div className="mt-7 flex flex-col gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">

          {/* PRICE */}
          <div>

            <p className="text-sm text-slate-500">
              Starting from
            </p>

            <div className="mt-1 flex items-center gap-1 text-2xl font-black text-slate-900">

              <IndianRupee
                size={22}
              />

              {
                tutor.hourlyRate
              }

              <span className="text-sm font-medium text-slate-500">
                /hour
              </span>
            </div>
          </div>

          {/* CTA */}
          <div className="flex gap-3">

          <motion.a
             href={`/tutors/${tutor.id}`}
             target="_blank"
             rel="noopener noreferrer"
             whileTap={{
             scale: 0.96,
                           }}
            whileHover={{
                y: -2,
               }}
            className="rounded-[20px] border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
            >
                  View Profile
                  </motion.a>

            <motion.button
              whileTap={{
                scale: 0.96,
              }}
              whileHover={{
                y: -2,
              }}
              className="flex items-center gap-2 rounded-[20px] bg-black px-5 py-3 font-semibold text-white transition hover:bg-slate-900"
            >
              Contact

              <ArrowUpRight
                size={17}
              />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}