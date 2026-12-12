import { Link } from "react-router-dom";
import { ArrowRight, BookOpenCheck, GraduationCap } from "lucide-react";

export default function SubjectCTA({ subjectName, ctaConfig }) {
  const findTutorHref = `/find-tutors?subject=${encodeURIComponent(
    subjectName
  )}`;
  const eyebrow = ctaConfig?.eyebrow || "TEACH OR LEARN";
  const heading = `${
    ctaConfig?.titlePrefix || "Ready to take the next step in"
  } ${subjectName}?`;
  const description =
    ctaConfig?.description ||
    "Connect with qualified educators for personalized guidance or create your tutor profile to teach students who need your expertise.";
  const tutorCtaLabel = ctaConfig?.tutorCtaLabel || "Become a Tutor";
  const tutorCtaHref = ctaConfig?.tutorCtaHref || "/become-tutor";

  return (
    <section
      aria-labelledby="subject-cta-heading"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18"
    >
      <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-[#1E1B4B] px-6 py-10 text-white shadow-xl sm:px-10 sm:py-12 lg:px-14 lg:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl"
        />

        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-xs font-semibold tracking-wider text-indigo-200 uppercase">
              {eyebrow}
            </span>

            <h2
              id="subject-cta-heading"
              className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl"
            >
              {heading}
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-indigo-100/85 sm:text-base">
              {description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to={findTutorHref}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#1E1B4B] shadow-sm transition-colors duration-200 hover:bg-indigo-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E1B4B]"
              >
                <span>Find {subjectName} Tutors</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to={tutorCtaHref}
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-300/35 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E1B4B]"
              >
                <span>{tutorCtaLabel}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-200">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    For Students &amp; Parents
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-indigo-100/75">
                    Browse {subjectName} tutors by location, experience, and teaching preference.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-200">
                  <BookOpenCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    For Educators
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-indigo-100/75">
                    Create your FastTutors profile and apply to {subjectName} tuition requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
