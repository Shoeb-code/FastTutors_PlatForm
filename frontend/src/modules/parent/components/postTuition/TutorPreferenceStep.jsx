import { motion } from "framer-motion";
import { UserRound, Users, MonitorSmartphone, House, BadgeCheck, Briefcase } from "lucide-react";

export default function TutorPreferenceStep({ formData, updateFormData }) {
  const tutorGender = [
    { label: "Male", value: "male", icon: UserRound },
    { label: "Female", value: "female", icon: UserRound },
    { label: "Any", value: "any", icon: Users },
  ];

  const teachingModes = [
    { label: "Online", value: "online", icon: MonitorSmartphone },
    { label: "Offline", value: "offline", icon: House },
    { label: "Both", value: "both", icon: BadgeCheck },
  ];

  const experienceLevels = ["0-1 Years", "1-3 Years", "3-5 Years", "5+ Years", "Expert"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-4 sm:space-y-6 will-change-transform"
    >
      {/* HEADER BLOCK */}
      <div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 sm:px-3 sm:py-1">
          <BadgeCheck size={12} className="text-emerald-600 sm:size-[14px]" />
          <span className="text-[12px] sm:text-[14px] font-bold text-emerald-700 uppercase tracking-wide">
            Tutor Preferences
          </span>
        </div>

        <h2 className="mt-2 text-lg font-black text-slate-900 sm:mt-4 sm:text-3xl">
          What kind of tutor are you looking for?
        </h2>

        <p className="mt-1 max-w-xl text-[13px] sm:text-[16px] leading-normal text-slate-600 sm:mt-1.5 sm:text-sm sm:leading-relaxed">
          Select your preferred tutor parameter controls and deployment delivery format context to calibrate better target matches.
        </p>
      </div>

      {/* GENDER SELECTOR - COMPRESSED BY 30% ON MOBILE */}
      <div>
        <label className="mb-1 block text-[14px] sm:text-[16px] font-bold text-slate-700 sm:mb-2 sm:text-sm">
          Preferred Tutor Gender
        </label>
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {tutorGender.map((item) => {
            const isSelected = formData.preferredTutorGender === item.value;
            const Icon = item.icon;

            return (
              <motion.button
                key={item.value}
                whileTap={{ scale: 0.98 }}
                onClick={() => updateFormData("preferredTutorGender", item.value)}
                className={`rounded-lg sm:rounded-xl p-2 sm:p-3.5 transition-all text-center flex flex-col items-center justify-center border ${
                  isSelected
                    ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                }`}
              >
                <div className={`flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-md sm:rounded-lg ${
                  isSelected ? "bg-white/10 text-white" : "bg-slate-100 text-slate-500"
                }`}>
                  <Icon size={14} className="sm:size-[16px]" />
                </div>
                <h3 className="mt-1 text-[10px] sm:text-xs font-bold tracking-tight sm:mt-2">
                  {item.label}
                </h3>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* TEACHING MODE SELECTOR - COMPRESSED BY 30% ON MOBILE */}
      <div>
        <label className="mb-1 block text-[14px] sm:text-[16px] font-bold text-slate-700 sm:mb-2 sm:text-sm">
          Teaching Mode
        </label>
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {teachingModes.map((mode) => {
            const isSelected = formData.teachingMode === mode.value;
            const Icon = mode.icon;

            return (
              <motion.button
                key={mode.value}
                whileTap={{ scale: 0.98 }}
                onClick={() => updateFormData("teachingMode", mode.value)}
                className={`rounded-lg sm:rounded-xl p-2 sm:p-3.5 transition-all text-center flex flex-col items-center justify-center border ${
                  isSelected
                    ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                }`}
              >
                <div className={`flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-md sm:rounded-lg ${
                  isSelected ? "bg-white/10 text-white" : "bg-slate-100 text-slate-500"
                }`}>
                  <Icon size={14} className="sm:size-[16px]" />
                </div>
                <h3 className="mt-1 text-[10px] sm:text-xs font-bold tracking-tight sm:mt-2">
                  {mode.label}
                </h3>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* EXPERIENCE INPUT SELECTOR - COMPRESSED BY 30% ON MOBILE */}
      <div>
        <label className="mb-1 block text-[14px] sm:text-[16px] font-bold text-slate-700 sm:mb-2 sm:text-sm">
          Preferred Experience
        </label>
        <div className="group relative">
          <Briefcase
            size={14}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-slate-900 sm:left-4 sm:size-[16px]"
          />
          <select
            value={formData.experienceRequired || ""}
            onChange={(e) => updateFormData("experienceRequired", e.target.value)}
            className="h-9 sm:h-11 w-full appearance-none rounded-lg sm:rounded-xl border border-slate-200 bg-slate-50 pl-9 sm:pl-11 pr-10 text-[14px] sm:text-[15px] font-bold text-slate-900 outline-none transition-all focus:border-slate-900 focus:bg-white"
          >
            <option value="">Select preferred experience</option>
            {experienceLevels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
          {/* Custom Chevron Indicator */}
          <div className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 border-l border-t border-slate-400 rotate-[135deg] transform origin-[30%_30%] scale-[0.6] sm:scale-75" />
        </div>
      </div>
    </motion.div>
  );
}