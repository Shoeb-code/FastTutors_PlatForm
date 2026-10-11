import { motion } from "framer-motion";
import { 
  Star, MapPin, CheckCircle2, Award, 
  ArrowRight, Sparkles, BookOpen, ShieldCheck 
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function SmallTutorCard({ tutor }) {
  const navigate = useNavigate();

  if (!tutor) return null;

  const tutorId = tutor._id || tutor.id || tutor.userId?._id;
  const name = tutor.userId?.name || tutor.name || "Verified Tutor";
  const photo = tutor.profilePhoto || tutor.userId?.profilePhoto;
  const city = tutor.location?.city || "India";
  const state = tutor.location?.state || "";
  const rating = tutor.averageRating ? Number(tutor.averageRating).toFixed(1) : "4.8";
  const totalReviews = tutor.totalReviews || tutor.analytics?.totalReviews || 12;
  const experience = tutor.experience || 0;
  const headline = tutor.headline || (tutor.subjects?.length ? `Expert in ${tutor.subjects.slice(0, 2).join(", ")}` : "Professional Private Tutor");
  const hourlyRate = tutor.pricing?.hourlyRate;
  const monthlyRate = tutor.pricing?.monthlyRate;
  const isVerified = tutor.isVerified !== false;
  const freeDemo = tutor.pricing?.freeDemoClass;
  const subjects = Array.isArray(tutor.subjects) ? tutor.subjects : [];
  const primarySubject = subjects[0] || "General Academic";
  const extraSubjectsCount = subjects.length > 1 ? subjects.length - 1 : 0;
  const teachingModes = Array.isArray(tutor.teachingModes) ? tutor.teachingModes : [];
  const primaryMode = teachingModes[0] || "Online / Offline";

  const handleCardClick = () => {
    if (tutorId) {
      navigate(`/tutors/${tutorId}`);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      onClick={handleCardClick}
      className="group relative cursor-pointer flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-sm transition-all duration-300 hover:border-indigo-500/50 hover:shadow-[0_12px_30px_-8px_rgba(79,70,229,0.15)]"
    >
      {/* Top Accent Gradient on Hover */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Main Content Stack */}
      <div className="space-y-3.5">
        {/* Header: Compact Avatar + Name + Rating */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {/* Avatar Frame */}
            <div className="relative flex-shrink-0">
              {photo ? (
                <img
                  src={photo}
                  alt={name}
                  className="h-12 w-12 rounded-xl object-cover ring-2 ring-slate-100 group-hover:ring-indigo-100 transition-all"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 text-base font-bold text-white shadow-inner">
                  {name.charAt(0).toUpperCase()}
                </div>
              )}
              {isVerified && (
                <span 
                  title="Verified Tutor"
                  className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-white ring-2 ring-white shadow-xs"
                >
                  <CheckCircle2 size={11} className="stroke-[3]" />
                </span>
              )}
            </div>

            {/* Name + City */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h3 className="truncate text-[18px] font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors leading-snug">
                  {name}
                </h3>
              </div>
              <div className="mt-0.5 flex items-center gap-1 text-[13px] font-normal text-slate-500">
                <MapPin size={12} className="text-rose-500 flex-shrink-0" />
                <span className="truncate">{city}{state ? `, ${state}` : ""}</span>
              </div>
            </div>
          </div>

          {/* Rating Pill */}
          <div className="flex flex-shrink-0 items-center gap-1 rounded-lg border border-amber-200/80 bg-amber-50/80 px-2 py-1 shadow-xs">
            <Star size={13} className="fill-amber-400 text-amber-400" />
            <span className="text-[12px] font-semibold text-amber-800">{rating}</span>
            <span className="text-[11px] font-normal text-amber-600/80">({totalReviews})</span>
          </div>
        </div>

        {/* Compact Headline */}
        <p className="line-clamp-1 text-[13px] font-normal text-slate-600 leading-relaxed">
          {headline}
        </p>

        {/* Compact Tags Row */}
        <div className="flex flex-wrap items-center gap-1.5">
          {/* Main Subject Tag */}
          <span className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2.5 py-1 text-[12px] font-medium text-indigo-700 border border-indigo-100/80">
            <BookOpen size={11} />
            <span className="truncate max-w-[120px]">{primarySubject}</span>
          </span>

          {extraSubjectsCount > 0 && (
            <span className="rounded-md bg-slate-100 px-1.5 py-1 text-[12px] font-medium text-slate-600">
              +{extraSubjectsCount}
            </span>
          )}

          {/* Experience or Mode Tag */}
          {experience > 0 ? (
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-[12px] font-medium text-slate-700">
              <Award size={11} className="text-slate-500" />
              {experience} yrs exp
            </span>
          ) : (
            <span className="rounded-md bg-slate-100 px-2 py-1 text-[12px] font-medium text-slate-600 capitalize">
              {primaryMode}
            </span>
          )}

          {freeDemo && (
            <span className="inline-flex items-center gap-0.5 rounded-md bg-emerald-50 px-2 py-1 text-[12px] font-medium text-emerald-700 border border-emerald-100">
              <Sparkles size={10} />
              Free Demo
            </span>
          )}
        </div>
      </div>

      {/* Footer: Price & Compact Action Button */}
      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        <div>
          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400 block">
            Fee
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-[22px] font-bold text-slate-900 leading-tight">
              {hourlyRate ? `₹${Number(hourlyRate).toLocaleString("en-IN")}` : monthlyRate ? `₹${Number(monthlyRate).toLocaleString("en-IN")}` : "Flexible"}
            </span>
            <span className="text-[12px] font-normal text-slate-500">
              {hourlyRate ? "/hr" : monthlyRate ? "/mo" : ""}
            </span>
          </div>
        </div>

        {/* View Profile Action */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleCardClick();
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-[14px] font-semibold text-white shadow-xs transition-all duration-200 group-hover:bg-indigo-600 group-hover:shadow-md"
        >
          <span>View Profile</span>
          <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </div>
    </motion.div>
  );
}
