// src/modules/tutors/components/TutorTeachingProfile.jsx

import {BookOpen,Briefcase,Laptop,GraduationCap,Sparkles,CheckCircle2,} from "lucide-react";
import { FaMoneyBill } from "react-icons/fa";
  
  export default function TutorTeachingProfile({tutor = {},}) {
    const strengths = [
      "Personalized Learning",
      "Exam Preparation",
      "Doubt Solving",
      "Concept Clarity",
    ];
    console.log("Tutor details -->",tutor)
  
    return (
      <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-[0_10px_40px_rgba(15,23,42,0.06)]">
  
        {/* Header */}
        <div className="border-b border-slate-100 px-6 py-5 md:px-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-wider text-blue-600">
                Teaching Profile
              </p>
  
              <h2 className="mt-1 text-2xl font-bold text-slate-900">
                Teaching Information
              </h2>
            </div>
  
            <div className="hidden rounded-2xl bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 md:block">
              Tutor Expertise
            </div>
          </div>
        </div>
  
        <div className="p-6 md:p-8">
  
          {/* Top Grid */}
          <div className="grid gap-5 md:grid-cols-2">
  
            {/* Experience */}
            <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5 transition hover:bg-white hover:shadow-md">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-cyan-50 p-3">
                  <Briefcase
                    size={22}
                    className="text-cyan-600"
                  />
                </div>
  
                <div>
                  <p className="text-sm text-slate-500">
                    Experience
                  </p>
  
                  <h3 className="font-semibold text-slate-900">
                    { tutor.experience }
                  </h3>
                </div>
              </div>
            </div>
  
            {/* Teaching Mode */}
            <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5 transition hover:bg-white hover:shadow-md">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-pink-50 p-3">
                  <Laptop
                    size={22}
                    className="text-pink-600"
                  />
                </div>
  
                <div>
                  <p className="text-sm text-slate-500">
                    Teaching Mode
                  </p>
  
                  <h3 className="font-semibold text-slate-900">
                    {tutor?.teachingModes?.length? tutor.teachingModes.join( ", "): "Online"}
                  </h3>
                </div>
              </div>
            </div>
  
            {/* Qualification */}
            <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5 transition hover:bg-white hover:shadow-md ">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-emerald-50 p-3">
                  <GraduationCap
                    size={22}
                    className="text-emerald-600"
                  />
                </div>
  
                <div>
                  <p className="text-sm text-slate-500">
                    Highest Qualification
                  </p>
  
                  <h3 className="font-semibold text-slate-900">
                    {tutor.education[0]?.degree || " "}
                  </h3>
                </div>
              </div>
            </div>
 
      {/* paymet  */}
            <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5 transition hover:bg-white hover:shadow-md ">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-emerald-50 p-3">
                  <FaMoneyBill
                    size={22}
                    className="text-emerald-600"
                  />
                </div>
  
                <div>
                  <p className="text-sm text-slate-400">
                    Fee 
                  </p>
  
                  <h3 className="font-semibold text-slate-900">
                     ₹{tutor?.pricing?.hourlyRate}/hr
                  </h3>
                </div>
              </div>
            </div>

          </div>
  
          {/* Subjects */}
          <div className="mt-8 rounded-[32px] bg-gradient-to-br from-slate-50 to-blue-50 p-6">
  
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white p-3 shadow-sm">
                <BookOpen
                  size={22}
                  className="text-blue-600"
                />
              </div>
  
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Subjects Taught
                </h3>
  
                <p className="text-sm text-slate-500">
                  Areas of expertise
                </p>
              </div>
            </div>
  
            <div className="mt-5 flex flex-wrap gap-3">
              {tutor.subjects?.map((subject) => (
                  <span
                    key={subject}
                    className="rounded-full border border-blue-100 bg-white px-5 py-3 text-sm font-semibold text-blue-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    { subject }
                  </span>
                )
              )}
            </div>
          </div>
  
          {/* Strengths */}
          <div className="mt-8 rounded-[32px] border border-slate-200 bg-slate-50 p-6">
  
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white p-3 shadow-sm">
                <Sparkles
                  size={22}
                  className="text-amber-500"
                />
              </div>
  
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Teaching Strengths
                </h3>
  
                <p className="text-sm text-slate-500">
                  What makes this tutor stand out
                </p>
              </div>
            </div>
  
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {strengths.map((strength) => (
                  <div
                    key={strength}
                    className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm"
                  >
                    <CheckCircle2
                      size={20}
                      className="text-emerald-500"
                    />
  
                    <span className="font-medium text-slate-700">
                      {strength}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }