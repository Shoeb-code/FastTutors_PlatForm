import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserRound,
  Users,
  MonitorSmartphone,
  House,
  BadgeCheck,
  Briefcase,
  ChevronDown,
  Check,
} from "lucide-react";

export default function TutorPreferenceStep({
  formData,
  updateFormData,
  errors = {},
}) {
  const [experienceOpen, setExperienceOpen] = useState(false);
  const experienceRef = useRef(null);

  const tutorGender = [
    {
      label: "Male",
      value: "male",
      icon: UserRound,
    },
    {
      label: "Female",
      value: "female",
      icon: UserRound,
    },
    {
      label: "Any",
      value: "any",
      icon: Users,
    },
  ];

  const teachingModes = [
    {
      label: "Online",
      value: "online",
      icon: MonitorSmartphone,
    },
    {
      label: "Offline",
      value: "offline",
      icon: House,
    },
    {
      label: "Both",
      value: "both",
      icon: BadgeCheck,
    },
  ];

  const experienceLevels = [
    "0-1 Years",
    "1-3 Years",
    "3-5 Years",
    "5+ Years",
    "Expert",
  ];

  /* -------------------------------------------------------
     CLOSE EXPERIENCE DROPDOWN WHEN CLICKING OUTSIDE
  ------------------------------------------------------- */
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        experienceRef.current &&
        !experienceRef.current.contains(event.target)
      ) {
        setExperienceOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const selectedExperience = formData.experienceRequired || "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-5"
    >
      {/* =====================================================
          HEADER
      ====================================================== */}
      <div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-50 px-2.5 py-1">
          <BadgeCheck size={13} className="text-emerald-600" />
          <span className="text-[11px] font-bold uppercase tracking-wide text-emerald-700">
            Tutor Preferences
          </span>
        </div>

        <h2 className="mt-2 text-lg font-black tracking-tight text-slate-900 sm:mt-3 sm:text-2xl">
          What kind of tutor are you looking for?
        </h2>

        <p className="mt-1 max-w-xl text-[14px] leading-relaxed text-slate-500 sm:text-[13px]">
          Choose your preferred tutor profile and teaching format to help us
          find a better match.
        </p>
      </div>

      {/* =====================================================
          GENDER + TEACHING MODE (SIDE-BY-SIDE ON MOBILE)
      ====================================================== */}
      <div className="grid grid-cols-2 gap-3 sm:gap-8">
        {/* ===================================================
            PREFERRED TUTOR GENDER
        ==================================================== */}
        <div>
          {/* Section Heading */}
          <div className="mb-2">
            <label className="block text-[15px] font-bold text-slate-800 sm:text-[16px]">
              Tutor Gender 
            </label>
            <p className="mt-0.5 text-[12px] text-slate-500 sm:text-[14px]">
              Choose preference
            </p>
          </div>

          {/* Vertical Options */}
          <div className="w-full sm:w-[50%] space-y-3 sm:space-y-4">
            {tutorGender.map((item) => {
              const isSelected = formData.preferredTutorGender === item.value;
              const Icon = item.icon;

              return (
                <motion.button
                  type="button"
                  key={item.value}
                  whileTap={{ scale: 0.98 }}
                  onClick={() =>
                    updateFormData("preferredTutorGender", item.value)
                  }
                  className={`group flex h-9 sm:h-10 w-full items-center gap-2 rounded-lg border px-2 sm:px-2.5 transition-all duration-200 ${
                    isSelected
                      ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {/* Icon */}
                  <div
                    className={`flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-md ${
                      isSelected
                        ? "bg-white/10 text-white"
                        : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                    }`}
                  >
                    <Icon size={13} className="sm:hidden" />
                    <Icon size={15} className="hidden sm:block" />
                  </div>

                  {/* Label */}
                  <span className="text-[12px] font-semibold sm:text-[14px]">
                    {item.label}
                  </span>

                  {/* Selected Check */}
                  {isSelected && (
                    <div className="ml-auto flex h-3.5 w-3.5 sm:h-4 sm:w-4 items-center justify-center rounded-full bg-white text-slate-900">
                      <Check size={9} strokeWidth={3} className="sm:hidden" />
                      <Check size={10} strokeWidth={3} className="hidden sm:block" />
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Validation Error */}
          {errors.preferredTutorGender && (
            <p className="mt-1.5 text-[10px] font-medium text-red-600 sm:text-[11px]">
              {errors.preferredTutorGender}
            </p>
          )}
        </div>

        {/* ===================================================
            TEACHING MODE
        ==================================================== */}
        <div>
          {/* Section Heading */}
          <div className="mb-2">
            <label className="block text-[15px] font-bold text-slate-800 sm:text-[16px]">
              Teaching Mode
            </label>
            <p className="mt-0.5 text-[12px] text-slate-500 sm:text-[14px]">
              Select format
            </p>
          </div>

          {/* Vertical Options */}
          <div className="w-full sm:w-[60%]  space-y-3 sm:space-y-4">
            {teachingModes.map((mode) => {
              const isSelected = formData.teachingMode === mode.value;
              const Icon = mode.icon;

              return (
                <motion.button
                  type="button"
                  key={mode.value}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => updateFormData("teachingMode", mode.value)}
                  className={`group flex h-9 sm:h-10 w-full items-center gap-2 rounded-lg border px-2 sm:px-2.5 transition-all duration-200 ${
                    isSelected
                      ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {/* Icon */}
                  <div
                    className={`flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-md ${
                      isSelected
                        ? "bg-white/10 text-white"
                        : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                    }`}
                  >
                    <Icon size={13} className="sm:hidden" />
                    <Icon size={15} className="hidden sm:block" />
                  </div>

                  {/* Label */}
                  <span className="text-[12px] font-semibold sm:text-[14px]">
                    {mode.label}
                  </span>

                  {/* Selected Check */}
                  {isSelected && (
                    <div className="ml-auto flex h-3.5 w-3.5 sm:h-4 sm:w-4 items-center justify-center rounded-full bg-white text-slate-900">
                      <Check size={9} strokeWidth={3} className="sm:hidden" />
                      <Check size={10} strokeWidth={3} className="hidden sm:block" />
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Validation Error */}
          {errors.teachingMode && (
            <p className="mt-1.5 text-[10px] font-medium text-red-600 sm:text-[11px]">
              {errors.teachingMode}
            </p>
          )}
        </div>
      </div>

      {/* =====================================================
          EXPERIENCE
      ====================================================== */}
      <div ref={experienceRef} className="relative">
        <label className="mb-1.5 block text-[12px] font-bold text-slate-800 sm:text-[13px]">
          Preferred Experience
        </label>

        {/* Dropdown Trigger */}
        <button
          type="button"
          onClick={() => setExperienceOpen((prev) => !prev)}
          className={`flex h-10 sm:h-11 w-full items-center justify-between rounded-xl border bg-white px-3 transition-all duration-200 ${
            experienceOpen
              ? "border-slate-900 ring-2 ring-slate-900/5"
              : errors.experienceRequired
              ? "border-red-400"
              : "border-slate-200 hover:border-slate-300"
          }`}
        >
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Icon */}
            <div
              className={`flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-lg ${
                selectedExperience
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-500"
              }`}
            >
              <Briefcase size={13} className="sm:hidden" />
              <Briefcase size={14} className="hidden sm:block" />
            </div>

            {/* Value */}
            <span
              className={`text-[12px] font-bold sm:text-[13px] ${
                selectedExperience ? "text-slate-900" : "text-slate-400"
              }`}
            >
              {selectedExperience || "Select preferred experience"}
            </span>
          </div>

          {/* Chevron */}
          <ChevronDown
            size={16}
            className={`text-slate-400 transition-transform duration-200 ${
              experienceOpen ? "rotate-180 text-slate-900" : ""
            }`}
          />
        </button>

        {/* =================================================
            CUSTOM EXPERIENCE DROPDOWN
        ================================================== */}
        <AnimatePresence>
          {experienceOpen && (
            <motion.div
              initial={{
                opacity: 0,
                y: -5,
                scale: 0.98,
              }}
              animate={{
                opacity: 1,
                y: 4,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -5,
                scale: 0.98,
              }}
              transition={{
                duration: 0.15,
              }}
              className="absolute left-0 right-0 z-30 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/10"
            >
              {/* Scrollable Options */}
              <div className="max-h-44 overflow-y-auto overscroll-contain pr-1">
                {experienceLevels.map((level) => {
                  const isSelected = formData.experienceRequired === level;

                  return (
                    <button
                      type="button"
                      key={level}
                      onClick={() => {
                        updateFormData("experienceRequired", level);
                        setExperienceOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[12px] font-semibold sm:py-2.5 sm:text-[13px] transition-colors ${
                        isSelected
                          ? "bg-slate-900 text-white"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span>{level}</span>

                      {isSelected && <Check size={14} strokeWidth={2.5} />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Validation Error */}
        {errors.experienceRequired && (
          <p className="mt-1.5 text-[10px] font-medium text-red-600 sm:text-[11px]">
            {errors.experienceRequired}
          </p>
        )}
      </div>

      {/* =====================================================
          SUPPORTING INFORMATION
      ====================================================== */}
      <div className="flex items-center gap-2 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 sm:py-2.5">
        <BadgeCheck size={14} className="shrink-0 text-emerald-600 sm:text-[15px]" />
        <p className="text-[10px] leading-relaxed text-slate-500 sm:text-[11px]">
          These preferences help us match your tuition request with suitable
          tutors.
        </p>
      </div>
    </motion.div>
  );
}