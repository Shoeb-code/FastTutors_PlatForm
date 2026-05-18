// src/modules/tutors/components/TutorSubjects.jsx

import { BookOpen, GraduationCap,  Languages, Briefcase, Laptop, IndianRupee,} from "lucide-react";

  const infoCard = "rounded-2xl border border-slate-200 bg-slate-50 p-4";
  
  export default function TutorSubjects({tutor,}) {
    return (
      <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
        {/* Header */}
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-2xl bg-blue-50 p-3">
            <BookOpen
              size={22}
              className="text-blue-600"
            />
          </div>
  
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Teaching Details
            </h2>
  
            <p className="text-sm text-slate-500">
              Subjects & teaching expertise
            </p>
          </div>
        </div>
  
        {/* Subjects */}
        <div className="mb-6">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
            Subjects
          </h3>
  
          <div className="flex flex-wrap gap-3">
            {tutor?.subjects?.map(
              (subject) => (
                <span
                  key={subject}
                  className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition hover:scale-105"
                >
                  {subject}
                </span>
              )
            )}
          </div>
        </div>
  
        {/* Info Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
  
          {/* Qualification */}
          <div className={infoCard}>
            <div className="mb-3 flex items-center gap-2">
              <GraduationCap
                size={18}
                className="text-blue-600"
              />
  
              <h4 className="font-semibold text-slate-900">
                Qualification
              </h4>
            </div>
  
            <p className="text-slate-600">
              {tutor.qualification || "B.tech"}
            </p>
          </div>
  
          {/* Languages */}
          <div className={infoCard}>
            <div className="mb-3 flex items-center gap-2">
              <Languages
                size={18}
                className="text-blue-600"
              />
  
              <h4 className="font-semibold text-slate-900">
                Languages
              </h4>
            </div>
  
            <p className="text-slate-600">
              {tutor.languages?.join(
                ", "
              )}
            </p>
          </div>
  
          {/* Experience */}
          <div className={infoCard}>
            <div className="mb-3 flex items-center gap-2">
              <Briefcase
                size={18}
                className="text-blue-600"
              />
  
              <h4 className="font-semibold text-slate-900">
                Experience
              </h4>
            </div>
  
            <p className="text-slate-600">
              {tutor.experience || 3}
            </p>
          </div>
  
          {/* Teaching Mode */}
          <div className={infoCard}>
            <div className="mb-3 flex items-center gap-2">
              <Laptop
                size={18}
                className="text-blue-600"
              />
  
              <h4 className="font-semibold text-slate-900">
                Teaching Mode
              </h4>
            </div>
  
            <p className="text-slate-600">
  {tutor?.teachingModes
    ?.length ? (
    tutor.teachingModes.map(
      (
        mode,
        index
      ) => (
        <span
          key={mode}
          className="text-black"
        >
          {mode}
          {index !==
            tutor
              .teachingModes
              .length -
              1 &&
            ", "}
        </span>
      )
    )
  ) : (
    "Online"
  )}
</p>
          </div>
  
          {/* Hourly Fee */}
          <div className={infoCard}>
            <div className="mb-3 flex items-center gap-2">
              <IndianRupee
                size={18}
                className="text-blue-600"
              />
  
              <h4 className="font-semibold text-slate-900">
                Hourly Fee
              </h4>
            </div>
  
            <p className="text-slate-600">
              ₹
              {tutor.hourlyFee}
              /hour
            </p>
          </div>
        </div>
      </div>
    );
  }