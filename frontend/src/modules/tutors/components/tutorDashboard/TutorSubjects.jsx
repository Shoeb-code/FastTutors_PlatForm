// src/modules/tutors/components/TutorSubjects.jsx

import {
  BookOpen,
  GraduationCap,
  Languages,
  Briefcase,
  Laptop,
  IndianRupee,
} from "lucide-react";

export default function TutorSubjects({ tutor = {} }) {
  const infoCard =
    "rounded-xl lg:rounded-2xl border border-slate-200 bg-slate-50 p-4 lg:p-5";

  return (
    <div className="rounded-[24px] lg:rounded-[32px] border border-slate-200 bg-white p-4 sm:p-5 lg:p-6 shadow-sm">
      {/* Header */}
      <div className="mb-5 lg:mb-6 flex items-center gap-3">
        <div className="rounded-xl lg:rounded-2xl bg-blue-50 p-2.5 lg:p-3">
          <BookOpen
            size={20}
            className="text-blue-600 lg:h-[22px] lg:w-[22px]"
          />
        </div>

        <div>
          <h2 className="text-lg lg:text-xl font-bold text-slate-900">
            Teaching Details
          </h2>

          <p className="text-xs sm:text-sm text-slate-500">
            Subjects & teaching expertise
          </p>
        </div>
      </div>

      {/* Subjects */}
      <div className="mb-6">
        <h3 className="mb-3 text-xs lg:text-sm font-semibold uppercase tracking-wide text-slate-500">
          Subjects
        </h3>

        <div className="flex flex-wrap gap-2 lg:gap-3">
          {tutor?.subjects?.map((subject) => (
            <span
              key={subject}
              className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 lg:px-4 lg:py-2 text-xs lg:text-sm font-medium text-blue-700 transition hover:scale-105"
            >
              {subject}
            </span>
          ))}
        </div>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-2 gap-3 lg:gap-4">
        {/* Qualification */}
        <div className={infoCard}>
          <div className="mb-3 flex items-center gap-2">
            <GraduationCap
              size={18}
              className="text-blue-600"
            />

            <h4 className="text-sm lg:text-base font-semibold text-slate-900">
              Qualification
            </h4>
          </div>

          <p className="text-sm lg:text-base text-slate-600 break-words">
            {tutor.qualification || "B.Tech"}
          </p>
        </div>

        {/* Languages */}
        <div className={infoCard}>
          <div className="mb-3 flex items-center gap-2">
            <Languages
              size={18}
              className="text-blue-600"
            />

            <h4 className="text-sm lg:text-base font-semibold text-slate-900">
              Languages
            </h4>
          </div>

          <p className="text-sm lg:text-base text-slate-600 break-words">
            {tutor.languages?.join(", ")}
          </p>
        </div>

        {/* Experience */}
        <div className={infoCard}>
          <div className="mb-3 flex items-center gap-2">
            <Briefcase
              size={18}
              className="text-blue-600"
            />

            <h4 className="text-sm lg:text-base font-semibold text-slate-900">
              Experience
            </h4>
          </div>

          <p className="text-sm lg:text-base text-slate-600">
            {tutor.experience || 3} Years
          </p>
        </div>

        {/* Teaching Mode */}
        <div className={infoCard}>
          <div className="mb-3 flex items-center gap-2">
            <Laptop
              size={18}
              className="text-blue-600"
            />

            <h4 className="text-sm lg:text-base font-semibold text-slate-900">
              Teaching Mode
            </h4>
          </div>

          <p className="text-sm lg:text-base text-slate-600 break-words">
            {tutor?.teachingModes?.length
              ? tutor.teachingModes.join(", ")
              : "Online"}
          </p>
        </div>

        {/* Hourly Fee */}
        <div className={`${infoCard} col-span-2`}>
          <div className="mb-3 flex items-center gap-2">
            <IndianRupee
              size={18}
              className="text-blue-600"
            />

            <h4 className="text-sm lg:text-base font-semibold text-slate-900">
              Hourly Fee
            </h4>
          </div>

          <p className="text-lg lg:text-xl font-bold text-slate-900">
            ₹{tutor.hourlyFee || 0}
            <span className="ml-1 text-sm font-normal text-slate-500">
              /hour
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}