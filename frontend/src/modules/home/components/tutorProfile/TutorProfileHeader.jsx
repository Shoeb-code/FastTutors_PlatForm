import { motion } from "framer-motion";
import {ArrowLeft,Share2,Heart, Star, MapPin, BadgeCheck,Phone,CalendarDays,} from "lucide-react";

import { useNavigate } from "react-router-dom";
export default function TutorProfileHeader({ tutor }) {

  const navigate = useNavigate();

  return (

    <motion.section
      initial={{ opacity: 0,y: 25,}}
      animate={{ opacity: 1, y: 0,}}
      transition={{ duration: 0.45,}}

      className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm" >

      {/* Top */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 p-4 sm:p-5 lg:p-6">

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 sm:px-4 font-medium text-slate-700 transition hover:bg-slate-50" >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="flex items-center gap-3">

          <button
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-slate-700 transition hover:bg-slate-50" >

            <Share2 size={18} />
            <span className="hidden md:block">
                 Share
            </span>

          </button>

          <button
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-slate-700 transition hover:bg-slate-50" >

            <Heart size={18} />
            <span className="hidden md:block">
                Save
              </span>

          </button>
        </div>
      </div>

      {/* Main */}

      <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[3fr_1.2fr] lg:gap-8 lg:p-6">
        {/* Tutor Image */}
         
         <div className="flex  flex-col gap-4 sm:flex-row sm:items-start">
           <div className="relative  mx-auto w-36 shrink-0 sm:mx-0 sm:w-44 lg:w-[45%]">
            <img
              src={
                tutor.profilePhoto || "https://ui-avatars.com/api/?name=" +
                  encodeURIComponent(tutor.userId?.name || "Tutor")
              }

              alt={tutor.userId?.name}
              className="h-36 w-36 rounded-2xl object-cover sm:h-44 sm:w-44 lg:h-72 lg:w-72 lg:rounded-3xl"

            />
          </div>

        
                {/* ================= Center Info ================= */}

       <div className="flex-1 space-y-3 text-2xl sm:text-3xl lg:text-4xl">
          {/* Name */}
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl lg:text-3xl font-black tracking-tight text-slate-900 ">
              {tutor.userId?.name}
            </h1>

            {tutor.isVerified && (
              <div className="flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">

                <BadgeCheck size={16} />
                Verified
              </div>
            )}

          </div>

          {/* Headline */}

          <p className="mt-1 max-w-2xl text-base sm:text-lg font-medium text-slate-600">
            {tutor.headline} </p>

          {/* Location */}

          <div className="mt-2 flex flex-wrap justify-center gap-3 text-sm sm:justify-start sm:text-base">

            <div className="flex items-center gap-2 text-slate-500">

              <MapPin size={18} className="text-blue-600" />
              <span>

                {[ tutor.location?.city, tutor.location?.state, ]
                  .filter(Boolean).join(", ")}

              </span>

            </div>

            <div className="flex items-center gap-2 text-slate-500">

              <Star
                size={18}
                className="fill-yellow-400 text-yellow-400"
              />

              <span className="font-semibold text-slate-900">
                {Number(tutor.averageRating || 0 ).toFixed(1)}
              </span>

              <span>
                ({tutor.totalReviews || 0} Reviews)
              </span>

            </div>

            <div className="flex flex-wrap  justify-center text-black gap-3 text-sm sm:justify-start">

    <span className="font-bold">
        💼 {tutor.experience}+ Years
    </span>

    <span>
        🌍 {tutor.languages?.join(", ")}
    </span>

</div>

          </div>

          {/* Quick Stats */}

          <div className="mt-3 text-black grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">

    <div className="rounded-xl bg-slate-100 px-3 py-2 text-center text-sm font-medium">
        👨‍🎓 {tutor.totalStudents} Students
    </div>

    <div className="rounded-xl bg-slate-100 px-3 py-2 text-center text-sm font-medium">
        📚 {tutor.totalClasses} Classes
    </div>

    <div className="rounded-xl bg-slate-100 px-3 py-2 text-center text-sm font-medium">
        ⭐ {tutor.experience}+ Years
    </div>

    <div className="rounded-xl bg-slate-100 px-3 py-2 text-center text-sm font-medium">
        🌍 {tutor.languages?.length || 0} Languages
    </div>

</div>

          {/* Subjects */}

          <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">

            {tutor.subjects?.slice(0, 5).map((subject) => (
              <span
                key={subject}
                className="rounded-full bg-blue-50 px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm font-semibold text-blue-700"
              >
                {subject}
              </span>
            ))}

            {tutor.subjects?.length > 5 && (
              <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm font-semibold text-slate-700">
                +{tutor.subjects.length - 5} More
              </span> )}
          </div>

          <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">

    {tutor.teachingModes?.map(mode=>(
        <span
            key={mode}
            className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700"
        >
            {mode}
        </span>
    ))}

    {tutor.pricing?.freeDemoClass && (
        <span className="rounded-full bg-orange-50 px-3 py-1 text-sm font-medium text-orange-700">

            🎁 Free Demo

        </span>
    )}

</div>


        </div>
     
     </div>

                {/* ================= Right Side ================= */}

        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:p-5">

          {/* Price */}

          <div>
            <p className="text-sm font-medium text-slate-500">
              Starting From
            </p>

            <div className="mt-2 flex items-end gap-2">
              <span className="text-3xl sm:text-4xl font-black text-slate-900">
                ₹{tutor.pricing?.hourlyRate || 0}
              </span>
              <span className="mb-1 text-slate-500">
                /hour
              </span>
            </div>

            {tutor.pricing?.monthlyRate > 0 && (

              <div className="mt-4 rounded-2xl bg-white p-4"> 
                 <div className="flex items-center justify-between">
                  <span className="text-slate-500">
                    Monthly Fee
                  </span>
                  <span className="font-bold text-slate-900">
                    ₹{tutor.pricing.monthlyRate}
                  </span>
                </div>
              </div> )}
          </div>

          {/* Free Demo */}
          {tutor.pricing?.freeDemoClass && (
            <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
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

          {/* CTA */}

          <div className="mt-4 space-y-3">

            <motion.button
              whileHover={{ y: -2, }}
              whileTap={{ scale: 0.97, }}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-black px-5 py-3 sm:py-4 font-semibold text-white transition hover:bg-slate-900" >

              <Phone size={18} />
              Contact Tutor
              </motion.button>

            <motion.button
              whileHover={{ y: -2, }}
              whileTap={{ scale: 0.97,}}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100" >
              <CalendarDays size={18} />
              Book Free Demo
            </motion.button>

          </div>
          {/* Trust */}
          <div className="mt-4 rounded-2xl bg-white p-3">

            <div className="flex items-center justify-between">
              <span className="text-slate-500">
                Response Time
              </span>

              <span className="font-semibold text-slate-900">
                Within 1 Hour
              </span>

            </div>
            <div className="mt-3 flex items-center justify-between">

              <span className="text-slate-500">
                Availability
              </span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  tutor.isAvailable ? "bg-emerald-100 text-emerald-700"
                    : "bg-red-100 text-red-700" }`} >

                {tutor.isAvailable ? "Available" : "Busy"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}