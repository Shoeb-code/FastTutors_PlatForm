import { BookOpen, GraduationCap, MapPin } from "lucide-react";
import parentChildImg from "../../../assets/about/audience-parents.jpg";
import fastTutorsLogo from "../../../assets/logo.svg";
import {
  Certificate3D,
  EducationCap3D,
  SubjectsBook3D,
} from "../../home/components/tutorProfile/TutorProfile3DIcons";

export default function ParentLoginLayout({ brandCopy, children }) {
  return (
    <main className="min-h-[calc(100vh-72px)] bg-white lg:grid lg:grid-cols-12">
      {/* LEFT SIDE (58% on Desktop): Branded Parent Learning Showcase */}
      <section
        aria-label="FastTutors parent experience"
        className="relative hidden overflow-hidden border-r border-slate-200/80 bg-[#F8FAFC] px-8 py-12 lg:col-span-7 lg:flex lg:flex-col lg:justify-between xl:px-14 xl:py-14"
      >
        {/* Subtle ambient accent shapes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-indigo-100/50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-violet-100/45 blur-3xl"
        />

        <div className="relative mx-auto w-full max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] text-indigo-700 uppercase shadow-2xs">
            {brandCopy?.eyebrow || "WELCOME TO FASTTUTORS"}
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#1E1B4B] xl:text-[40px] xl:leading-[1.15]">
            {brandCopy?.title || "A Better Learning Journey Starts Here."}
          </h2>

          <p className="mt-3.5 max-w-xl text-base leading-relaxed text-slate-600">
            {brandCopy?.description ||
              "Sign in to discover tutors, manage learning requirements, and stay connected with your child's educational journey."}
          </p>
        </div>

        {/* Layered Photo + 3D Accents Composition */}
        <div className="relative mx-auto my-8 w-full max-w-2xl">
          <div className="relative rounded-3xl border border-slate-200/90 bg-white p-2.5 shadow-[0_20px_50px_-15px_rgba(30,27,75,0.12)]">
            <div className="overflow-hidden rounded-2xl bg-slate-100">
              <img
                src={parentChildImg}
                alt="Parent guiding their child while studying together at home"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            {/* Bottom bar inside showcase card */}
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/70 bg-slate-50/80 px-4 py-3">
              <div className="flex items-center gap-3">
                <SubjectsBook3D className="h-9 w-9 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    Subject &amp; City Tutor Discovery
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Home &amp; online learning options in one place
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11px] font-semibold text-indigo-700">
                <span className="inline-flex items-center gap-1 rounded-lg border border-indigo-200/80 bg-white px-2.5 py-1">
                  <BookOpen className="h-3 w-3" aria-hidden="true" />
                  Subjects
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg border border-indigo-200/80 bg-white px-2.5 py-1">
                  <GraduationCap className="h-3 w-3" aria-hidden="true" />
                  Classes
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg border border-indigo-200/80 bg-white px-2.5 py-1">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  Cities
                </span>
              </div>
            </div>
          </div>

          {/* Floating 3D Educational Accents positioned outside faces */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-4 -right-4 rounded-2xl border border-indigo-100 bg-white p-1 shadow-md"
          >
            <EducationCap3D className="h-10 w-10" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-4 -left-4 rounded-2xl border border-violet-100 bg-white p-1 shadow-md"
          >
            <Certificate3D className="h-10 w-10" />
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-2xl items-center justify-between text-xs font-medium text-slate-500">
          <span>FastTutors Parent Portal</span>
          <span>Find Tutors · Post Tuition · Manage Enquiries</span>
        </div>
      </section>

      {/* RIGHT SIDE (42% on Desktop, Full on Mobile/Tablet): Clean Authentication Panel */}
      <section
        aria-label="Parent sign in form"
        className="flex flex-col items-center justify-center bg-white px-4 py-10 sm:px-8 lg:col-span-5 lg:px-10 xl:px-14"
      >
        {/* Mobile & Tablet Compact Brand Header */}
        <div className="mb-7 flex w-full max-w-[440px] flex-col items-center text-center lg:hidden">
          <img
            src={fastTutorsLogo}
            alt="FastTutors"
            className="h-9 w-auto"
          />
          <p className="mt-2.5 text-xs font-semibold tracking-wider text-indigo-700 uppercase">
            {brandCopy?.eyebrow || "WELCOME TO FASTTUTORS"}
          </p>
        </div>

        <div className="w-full max-w-[440px]">{children}</div>
      </section>
    </main>
  );
}
