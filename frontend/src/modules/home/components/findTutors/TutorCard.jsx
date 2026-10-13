// src/modules/home/components/findTutors/TutorCard.jsx

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Star, BadgeCheck, Video, Home, ArrowRight, IndianRupee } from "lucide-react";
import { Link } from "react-router-dom";

export default function TutorCard({ tutor }) {
  if (!tutor) return null;

  const isOnline = tutor.teachingModes?.includes("online");
  const isOffline = tutor.teachingModes?.includes("offline");
  const tutorName = tutor.userId?.name || tutor.name || "Verified Tutor";
  const tutorCity = tutor.location?.city || tutor.city || "Available Online";
  const rating = Number(tutor.averageRating || tutor.rating || 5.0).toFixed(1);
  const reviewsCount = tutor.totalReviews || tutor.reviewsCount || 0;
  const hourlyRate = tutor.pricing?.hourlyRate || tutor.hourlyRate || 500;
  const experience = tutor.experience ? `${tutor.experience}y exp` : null;
  const subjects = Array.isArray(tutor.subjects) ? tutor.subjects : [];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative flex flex-col justify-between rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-2xs hover:shadow-xl hover:border-slate-300 transition-all duration-300"
    >
      <div>
        {/* TOP ROW: AVATAR + BASIC INFO */}
        <div className="flex items-start gap-3.5">
          {/* Avatar with Ring */}
          <div className="relative shrink-0">
            <img
              src={
                tutor.profilePhoto ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(tutorName)}&background=0606cc&color=fff&bold=true`
              }
              alt={tutorName}
              className="h-13 w-13 sm:h-14 sm:w-14 rounded-2xl object-cover ring-2 ring-slate-100 bg-slate-100"
            />
            {tutor.isVerified && (
              <div
                title="Verified Tutor"
                className="absolute -bottom-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-emerald-500 text-white ring-2 ring-white"
              >
                <BadgeCheck size={11} strokeWidth={2.5} />
              </div>
            )}
          </div>

          {/* Name, Location & Rating */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1">
              <h3 className="truncate text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#0606cc] transition-colors">
                {tutorName}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-1 rounded-md bg-amber-50 px-1.5 py-0.5 text-xs font-bold text-amber-700 shrink-0">
                <Star size={11} className="fill-amber-400 text-amber-400" />
                <span>{rating}</span>
                {reviewsCount > 0 && (
                  <span className="text-[10px] text-amber-600 font-normal">({reviewsCount})</span>
                )}
              </div>
            </div>

            {/* Location & Experience */}
            <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-0.5 truncate max-w-[130px]">
                <MapPin size={11} className="shrink-0 text-slate-400" />
                <span className="truncate">{tutorCity}</span>
              </span>

              {experience && (
                <>
                  <span className="text-slate-300">•</span>
                  <span className="shrink-0 font-medium text-slate-600">{experience}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* SUBJECTS TAGS */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {subjects.slice(0, 3).map((sub) => (
            <span
              key={sub}
              className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
            >
              {sub}
            </span>
          ))}
          {subjects.length > 3 && (
            <span className="rounded-lg bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-400">
              +{subjects.length - 3} more
            </span>
          )}
        </div>

        {/* TEACHING MODES PILLS */}
        <div className="mt-2.5 flex items-center gap-2 text-[11px] text-slate-500 font-medium">
          {isOnline && (
            <span className="inline-flex items-center gap-1 text-blue-700">
              <Video size={12} /> Online
            </span>
          )}
          {isOnline && isOffline && <span className="text-slate-300">•</span>}
          {isOffline && (
            <span className="inline-flex items-center gap-1 text-emerald-700">
              <Home size={12} /> Home Tuition
            </span>
          )}
        </div>
      </div>

      {/* BOTTOM FOOTER: HOURLY RATE + VIEW PROFILE CTA */}
      <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
        {/* Hourly Rate */}
        <div>
          <div className="flex items-baseline text-slate-900 font-bold text-base sm:text-lg tracking-tight">
            <span className="text-xs font-semibold text-slate-500 mr-0.5">₹</span>
            <span>{hourlyRate}</span>
            <span className="text-[11px] font-normal text-slate-400 ml-1">/hr</span>
          </div>
        </div>

        {/* Compact View Profile Button */}
        <Link
          to={`/tutors/${tutor._id || tutor.id}`}
          className="group/btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-all hover:bg-[#0606cc] active:scale-95"
        >
          <span>View Profile</span>
          <ArrowRight size={13} className="transition-transform group-hover/btn:translate-x-0.5" />
        </Link>
      </div>
    </motion.div>
  );
}