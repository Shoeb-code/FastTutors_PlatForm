// src/modules/tutors/components/findTutors/TutorCard.jsx

import { motion } from "framer-motion";
import { MapPin, GraduationCap, Star, Clock3, IndianRupee, Video, Home, BadgeCheck, ArrowUpRight, } from "lucide-react";
import { Link } from "react-router-dom";

export default function TutorCard({ tutor }) {
  
  const isOnline = tutor.teachingModes?.includes("online");
  const isOffline = tutor.teachingModes?.includes("offline");

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-3xl lg:rounded-[34px] border border-slate-200 bg-white shadow-[0_10px_35px_rgba(15,23,42,0.06)] transition-all duration-500 hover:border-slate-300 hover:shadow-[0_20px_60px_rgba(15,23,42,0.12)]"
    >
      {/* Background Glow */}
      <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-slate-100 blur-[80px] transition duration-700 group-hover:scale-125" />

      {/* Premium Badge */}
      {tutor.isVerified && (
        <div className="absolute right-3 top-3 sm:right-5 sm:top-5 z-20 flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] sm:text-xs font-semibold text-amber-700 shadow-sm">
          <BadgeCheck size={14} />
           Verified Tutor
        </div>
      )}

      <div className="relative z-10 p-4 sm:p-5 lg:p-6">

        {/* ================= TOP ================= */}

        <div className="flex items-start gap-3 sm:gap-4">

          {/* Avatar */}
          <motion.div
            whileHover={{ scale: 1.04 }}
            className="relative shrink-0"
          >
            <img
              src={ tutor.profilePhoto ||"https://ui-avatars.com/api/?name=Tutor"}
              alt={tutor.userId?.name}
              className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24 rounded-2xl lg:rounded-[28px] object-cover shadow-md ring-4 ring-slate-100"
            />

            {/* Rating */}
            <div className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-white px-2 py-1 sm:px-3 shadow-md">
              <Star
                size={12}
                className="fill-yellow-400 text-yellow-400"
              />

              <span className="text-[11px] sm:text-xs font-bold text-slate-700">
                {Number(tutor.averageRating || 0).toFixed(1)}
              </span>
            </div>
          </motion.div>

          {/* Tutor Info */}
          <div className="min-w-0 flex-1">

            <div className="flex items-start justify-between gap-3">

              <div className="min-w-0">

                <h3 className="truncate text-lg sm:text-xl font-black text-slate-900 transition group-hover:text-black">
                  {tutor.userId?.name || tutor.name || "Tutor"}
                </h3>

                <div className="mt-1 flex items-center gap-1 text-xs sm:text-sm text-slate-500">

                  <MapPin size={14} />

                  <span className="truncate">
                    {[ tutor.location?.city, tutor.location?.state,].filter(Boolean).join(", ")}
                  </span>

                </div>

              </div>

            </div>

            {/* Subjects */}

            <div className="mt-3 flex flex-wrap gap-2">

              {tutor.subjects?.map((subject) => (

                <span
                  key={subject}
                  className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] sm:px-3 sm:text-xs font-semibold text-slate-700 transition hover:bg-slate-200"
                >
                  {subject}
                </span>

              ))}

            </div>

          </div>

        </div>

        {/* Bio */}

        <p className="mt-5 line-clamp-2 text-sm sm:text-[15px] leading-6 text-slate-600">
          {tutor.bio}
        </p>

        {/* DETAILS */}

        <div className="mt-5 grid grid-cols-2 gap-2 sm:gap-3">

          {/* Experience */}

          <div className="rounded-2xl bg-slate-50 p-3 sm:p-4 transition hover:bg-slate-100">

            <div className="flex items-center gap-2 text-slate-500">

              <Clock3 size={16} />

              <span className="text-[11px] sm:text-xs font-medium uppercase tracking-wide">
                Experience
              </span>

            </div>

            <h4 className="mt-2 text-sm sm:text-base font-bold text-slate-900">
              {tutor.experience} Years
            </h4>

          </div>

          {/* Reviews */}

          <div className="rounded-2xl bg-slate-50 p-3 sm:p-4 transition hover:bg-slate-100">

            <div className="flex items-center gap-2 text-slate-500">

              <Star size={16} />

              <span className="text-[11px] sm:text-xs font-medium uppercase tracking-wide">
                Reviews
              </span>

            </div>

            <h4 className="mt-2 text-sm sm:text-base font-bold text-slate-900">
              {tutor.totalReviews} Reviews
            </h4>

          </div>

        </div>
                {/* ================= TEACHING MODE ================= */}

        <div className="mt-6">

          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">

            <GraduationCap size={17} />

            <span>Teaching Mode</span>

          </div>

          <div className="flex flex-wrap gap-2">

            {isOnline && (
              <motion.div
                whileHover={{ y: -2 }}
                className="flex items-center gap-2 rounded-full bg-blue-50 px-3 py-2 text-xs sm:px-4 sm:text-sm font-medium text-blue-700"
              >
                <Video size={15} />
                Online
              </motion.div>
            )}

            {isOffline && (
              <motion.div
                whileHover={{ y: -2 }}
                className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs sm:px-4 sm:text-sm font-medium text-emerald-700"
              >
                <Home size={15} />
                Offline
              </motion.div>
            )}

          </div>

        </div>

        {/* ================= PRICE & CTA ================= */}

        <div className="mt-6 border-t border-slate-100 pt-5">

          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

            {/* Price */}
       
             {tutor.pricing?.freeDemoClass && (
            <div className="mt-2 inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
             🎉 Free Demo Available
               </div>
                        )}
            <div>
              <p className="text-xs sm:text-sm text-slate-500">
                Starting from
              </p>

              <div className="mt-1 flex items-center gap-1">
                <IndianRupee
                  size={20}
                  className="text-slate-900"
                />

                <span className="text-xl sm:text-2xl font-black text-slate-900">
                  {tutor.pricing?.hourlyRate}
                </span>

                <span className="text-xs sm:text-sm font-medium text-slate-500">
                  /hour
                </span>
                 

              </div>

            </div>
            

            {/* Buttons */}

          <div className="grid w-full grid-cols-2 gap-3 lg:w-auto">

  <motion.div
    whileHover={{ y: -2 }}
    whileTap={{ scale: 0.97 }}
  >
    <Link
      to={`/tutors/${tutor._id || tutor.id}`}
      className="flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
    >
      View Profile
    </Link>
  </motion.div>

  <motion.button
    whileHover={{ y: -2 }}
    whileTap={{ scale: 0.97 }}
    className="flex items-center justify-center gap-2 rounded-2xl bg-black px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-900"
  >
    Contact

    <ArrowUpRight size={16} />
  </motion.button>

</div>

          </div>

        </div>

      </div>

    </motion.div>
  );
}