// src/modules/home/components/becomeTutor/TutorTerms.jsx

import {
    ShieldCheck,
    BadgeCheck,
    FileText,
    Ban,
    CircleCheckBig,
  } from "lucide-react";
  
  export default function TutorTerms() {
  
    const requirements = [
      "Provide accurate educational and personal information",
      "Maintain respectful communication with students and parents",
      "Complete profile verification for better trust",
      "Follow FastTutors platform policies and guidelines",
    ];
  
    const responsibilities = [
      "Attend scheduled classes professionally",
      "Keep profile details updated",
      "Maintain high teaching quality and discipline",
      "Avoid misleading claims or fake credentials",
    ];
  
    const prohibited = [
      "Fake profiles or false qualifications",
      "Abusive behaviour with parents or students",
      "Misleading pricing or spam activity",
      "Violating platform ethics or safety standards",
    ];
  
    return (
      <section className="bg-white py-20 md:py-28">
  
        <div className="mx-auto max-w-[1500px] px-5 md:px-8">
  
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
  
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 shadow-sm">
  
              <ShieldCheck
                size={16}
                className="text-slate-700"
              />
  
              <span className="text-sm font-semibold text-slate-700">
                Terms & Guidelines
              </span>
            </div>
  
            <h2 className="mt-6 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
  
              Tutor terms &{" "}
              <span className="text-slate-500">
                platform expectations
              </span>
            </h2>
  
            <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
              FastTutors is built on trust,
              professionalism, and quality
              education. Here’s what tutors agree
              to while teaching on our platform.
            </p>
          </div>
  
          {/* Grid */}
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
  
            {/* Requirements */}
            <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-slate-50 shadow-sm">
  
              {/* Header */}
              <div className="border-b border-slate-200 bg-white p-7">
  
                <div className="flex h-16 w-16 items-center justify-center rounded-[24px] bg-slate-100">
  
                  <BadgeCheck
                    size={28}
                    className="text-slate-900"
                  />
                </div>
  
                <h3 className="mt-5 text-2xl font-black text-slate-900">
                  Requirements
                </h3>
  
                <p className="mt-2 text-slate-500">
                  What we expect before you begin
                  teaching.
                </p>
              </div>
  
              {/* Content */}
              <div className="space-y-5 p-7">
  
                {requirements.map(
                  (
                    item
                  ) => (
                    <div
                      key={item}
                      className="flex items-start gap-4"
                    >
                      <CircleCheckBig
                        size={20}
                        className="mt-1 shrink-0 text-emerald-600"
                      />
  
                      <p className="leading-7 text-slate-700">
                        {item}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>
  
            {/* Responsibilities */}
            <div className="overflow-hidden rounded-[36px] border border-slate-900 bg-slate-900 text-white shadow-[0_20px_60px_rgba(15,23,42,0.18)]">
  
              {/* Header */}
              <div className="border-b border-white/10 p-7">
  
                <div className="flex h-16 w-16 items-center justify-center rounded-[24px] bg-white/10">
  
                  <FileText
                    size={28}
                  />
                </div>
  
                <h3 className="mt-5 text-2xl font-black">
                  Tutor Responsibilities
                </h3>
  
                <p className="mt-2 text-slate-400">
                  Professional expectations while
                  teaching on FastTutors.
                </p>
              </div>
  
              {/* Content */}
              <div className="space-y-5 p-7">
  
                {responsibilities.map(
                  (
                    item
                  ) => (
                    <div
                      key={item}
                      className="flex items-start gap-4"
                    >
                      <CircleCheckBig
                        size={20}
                        className="mt-1 shrink-0 text-emerald-400"
                      />
  
                      <p className="leading-7 text-slate-300">
                        {item}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>
  
            {/* Restrictions */}
            <div className="overflow-hidden rounded-[36px] border border-red-200 bg-red-50 shadow-sm">
  
              {/* Header */}
              <div className="border-b border-red-100 bg-white p-7">
  
                <div className="flex h-16 w-16 items-center justify-center rounded-[24px] bg-red-100">
  
                  <Ban
                    size={28}
                    className="text-red-600"
                  />
                </div>
  
                <h3 className="mt-5 text-2xl font-black text-slate-900">
                  Prohibited Activities
                </h3>
  
                <p className="mt-2 text-slate-500">
                  Actions that may lead to account
                  restriction or suspension.
                </p>
              </div>
  
              {/* Content */}
              <div className="space-y-5 p-7">
  
                {prohibited.map(
                  (
                    item
                  ) => (
                    <div
                      key={item}
                      className="flex items-start gap-4"
                    >
                      <CircleCheckBig
                        size={20}
                        className="mt-1 shrink-0 text-red-500"
                      />
  
                      <p className="leading-7 text-slate-700">
                        {item}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
  
          {/* Bottom Note */}
          <div className="mt-16 rounded-[40px] border border-slate-200 bg-slate-50 p-8 shadow-sm md:p-10">
  
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
  
              <div className="max-w-2xl">
  
                <h3 className="text-2xl font-black text-slate-900 sm:text-3xl">
                  Why these rules matter
                </h3>
  
                <p className="mt-3 leading-7 text-slate-600">
                  FastTutors prioritizes trust and
                  educational quality. Following
                  these standards helps tutors
                  build stronger reputations and
                  long-term student relationships.
                </p>
              </div>
  
              <div className="rounded-[28px] bg-white px-8 py-6 shadow-sm">
  
                <p className="text-sm text-slate-500">
                  Platform Trust Score
                </p>
  
                <h3 className="mt-2 text-4xl font-black text-slate-900">
                  99%
                </h3>
  
                <p className="mt-2 text-sm text-slate-500">
                  Verified tutors & safe learning
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }