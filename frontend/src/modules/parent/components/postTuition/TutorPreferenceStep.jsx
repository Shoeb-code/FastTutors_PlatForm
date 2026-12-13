import { useEffect, useRef, useState } from "react";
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

const TUTOR_GENDERS = [
  { label: "Any", value: "any", icon: Users },
  { label: "Female", value: "female", icon: UserRound },
  { label: "Male", value: "male", icon: UserRound },
];

const TEACHING_MODES = [
  { label: "Home / Offline", value: "offline", icon: House },
  { label: "Online", value: "online", icon: MonitorSmartphone },
  { label: "Both", value: "both", icon: BadgeCheck },
];

const EXPERIENCE_LEVELS = [
  "0-1 Years",
  "1-3 Years",
  "3-5 Years",
  "5+ Years",
  "Expert",
];

export default function TutorPreferenceStep({
  formData,
  updateFormData,
  errors = {},
}) {
  const [experienceOpen, setExperienceOpen] = useState(false);
  const experienceRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        experienceRef.current &&
        !experienceRef.current.contains(event.target)
      ) {
        setExperienceOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") setExperienceOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const selectedExperience = formData.experienceRequired || "";

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold tracking-tight text-[#192B3A] sm:text-xl">
          Tutor preferences &amp; teaching mode
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-[#65717C]">
          Specify your preferred teaching format, tutor gender preference, and
          experience level.
        </p>
      </div>

      {/* Teaching Mode Selection Tiles */}
      <div>
        <span className="mb-2 block text-sm font-medium text-[#192B3A]">
          Teaching Mode <span className="text-[#B9684D]">*</span>
        </span>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {TEACHING_MODES.map((mode) => {
            const isSelected = formData.teachingMode === mode.value;
            const Icon = mode.icon;
            return (
              <button
                key={mode.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormData("teachingMode", mode.value)}
                className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                  isSelected
                    ? "border-[#192B3A] bg-[#192B3A] text-[#F7F5F0]"
                    : "border-[#E6E2DA] bg-white text-[#192B3A] hover:border-[#192B3A]/40 hover:bg-[#F7F5F0]/50"
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    isSelected
                      ? "bg-white/12 text-[#DDE5DC]"
                      : "bg-[#F7F5F0] text-[#65717C]"
                  }`}
                >
                  <Icon size={16} aria-hidden="true" />
                </span>
                <span className="text-sm font-medium">{mode.label}</span>
              </button>
            );
          })}
        </div>
        {errors.teachingMode && (
          <p className="mt-1.5 text-xs font-medium text-rose-600">
            {errors.teachingMode}
          </p>
        )}
      </div>

      {/* Preferred Tutor Gender Segmented Tiles */}
      <div>
        <span className="mb-2 block text-sm font-medium text-[#192B3A]">
          Preferred Tutor Gender <span className="text-[#B9684D]">*</span>
        </span>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {TUTOR_GENDERS.map((item) => {
            const isSelected = formData.preferredTutorGender === item.value;
            const Icon = item.icon;
            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  updateFormData("preferredTutorGender", item.value)
                }
                className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                  isSelected
                    ? "border-[#192B3A] bg-[#192B3A] text-[#F7F5F0]"
                    : "border-[#E6E2DA] bg-white text-[#192B3A] hover:border-[#192B3A]/40 hover:bg-[#F7F5F0]/50"
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    isSelected
                      ? "bg-white/12 text-[#DDE5DC]"
                      : "bg-[#F7F5F0] text-[#65717C]"
                  }`}
                >
                  <Icon size={16} aria-hidden="true" />
                </span>
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
        {errors.preferredTutorGender && (
          <p className="mt-1.5 text-xs font-medium text-rose-600">
            {errors.preferredTutorGender}
          </p>
        )}
      </div>

      {/* Experience Required Dropdown */}
      <div ref={experienceRef} className="relative">
        <label className="mb-1.5 block text-sm font-medium text-[#192B3A]">
          Preferred Experience <span className="text-[#B9684D]">*</span>
        </label>
        <button
          type="button"
          aria-expanded={experienceOpen}
          aria-haspopup="listbox"
          onClick={() => setExperienceOpen((prev) => !prev)}
          className={`flex min-h-[46px] w-full cursor-pointer items-center justify-between gap-2 rounded-xl border bg-white px-3.5 text-left text-sm transition-colors ${
            errors.experienceRequired
              ? "border-rose-500 ring-2 ring-rose-500/10"
              : experienceOpen
              ? "border-[#192B3A] ring-2 ring-[#192B3A]/10"
              : "border-[#E6E2DA] hover:border-[#192B3A]/40"
          }`}
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <Briefcase
              size={16}
              className="shrink-0 text-[#65717C]"
              aria-hidden="true"
            />
            <span
              className={
                selectedExperience
                  ? "truncate font-medium text-[#192B3A]"
                  : "truncate text-[#65717C]"
              }
            >
              {selectedExperience || "Select preferred experience"}
            </span>
          </span>
          <ChevronDown
            size={16}
            aria-hidden="true"
            className={`shrink-0 text-[#65717C] transition-transform duration-150 ${
              experienceOpen ? "rotate-180 text-[#192B3A]" : ""
            }`}
          />
        </button>

        {experienceOpen && (
          <div
            role="listbox"
            className="absolute right-0 left-0 top-full z-40 mt-1.5 overflow-hidden rounded-xl border border-[#E6E2DA] bg-white p-1.5 shadow-[0_18px_40px_-14px_rgba(25,43,58,0.18)]"
          >
            {EXPERIENCE_LEVELS.map((level) => {
              const isSelected = formData.experienceRequired === level;
              return (
                <button
                  key={level}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    updateFormData("experienceRequired", level);
                    setExperienceOpen(false);
                  }}
                  className={`flex min-h-[40px] w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    isSelected
                      ? "bg-[#192B3A] font-semibold text-[#F7F5F0]"
                      : "text-[#192B3A] hover:bg-[#F7F5F0]"
                  }`}
                >
                  <span>{level}</span>
                  {isSelected && <Check size={14} aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        )}

        {errors.experienceRequired && (
          <p className="mt-1.5 text-xs font-medium text-rose-600">
            {errors.experienceRequired}
          </p>
        )}
      </div>
    </div>
  );
}
