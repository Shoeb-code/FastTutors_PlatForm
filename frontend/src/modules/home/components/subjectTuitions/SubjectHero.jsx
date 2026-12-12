import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Sparkles,
  Users,
} from "lucide-react";

const stripLeadingEmoji = (text = "") =>
  text
    .replace(/^[\p{Extended_Pictographic}\p{Symbol}\p{So}\uFE0F\u200D\s]+/gu, "")
    .trim();

export default function SubjectHero({
  subjectName,
  config,
  labels,
  totalItems = 0,
}) {
  const displayTitle =
    config?.title || `${subjectName} Tuitions Near You`;
  const displaySubtitle =
    config?.subtitle ||
    `Explore qualified ${subjectName} educators and active home or online tuition requirements tailored to your goals.`;
  const highlights = (config?.stats || [])
    .map(stripLeadingEmoji)
    .filter(Boolean);

  const findTutorHref = `/find-tutors?subject=${encodeURIComponent(
    subjectName
  )}`;
  const primaryCtaText = `${labels?.primaryCtaPrefix || "Find"} ${subjectName} ${
    labels?.primaryCtaSuffix || "Tutors"
  }`.trim();
  const secondaryCtaText = labels?.secondaryCtaLabel || "Post a Tuition";

  return (
    <section
      aria-labelledby="subject-hero-heading"
      className="relative overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC] pt-10 pb-14 md:pt-14 md:pb-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-indigo-50/60 via-white/30 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wider text-indigo-700 uppercase shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
              <span>
                {subjectName} {labels?.eyebrowSuffix || "PROGRAMS"}
              </span>
            </div>

            <h1
              id="subject-hero-heading"
              className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl lg:leading-[1.12]"
            >
              {displayTitle}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {displaySubtitle}
            </p>

            {highlights.length > 0 && (
              <ul
                aria-label={`${subjectName} focus areas`}
                className="mt-6 flex flex-wrap gap-2.5"
              >
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-2xs"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to={findTutorHref}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1E1B4B] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-indigo-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
              >
                <span>{primaryCtaText}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/post-tuition"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-2xs transition-colors duration-200 hover:border-slate-400 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
              >
                <span>{secondaryCtaText}</span>
              </Link>
            </div>

            {totalItems > 0 && (
              <p className="mt-5 text-xs font-medium text-slate-500">
                Showing {totalItems} active {subjectName.toLowerCase()} tuition{" "}
                {totalItems === 1 ? "requirement" : "requirements"}
              </p>
            )}
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-indigo-100/80 via-slate-100 to-indigo-50/70 blur-sm"
              />

              <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-lg">
                {config?.image ? (
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100">
                    <img
                      src={config.image}
                      alt={`${subjectName} learning and tutoring at FastTutors`}
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/25 via-transparent to-transparent"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 via-white to-slate-100 p-8 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1E1B4B] text-white shadow-md">
                      <GraduationCap className="h-8 w-8" />
                    </div>
                    <p className="mt-4 text-lg font-semibold text-slate-900">
                      {subjectName} Learning Support
                    </p>
                    <p className="mt-1 max-w-xs text-sm text-slate-600">
                      One-on-one guidance tailored to your curriculum and pace.
                    </p>
                  </div>
                )}

                <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                  <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
                      <BookOpen className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-slate-900">
                        {subjectName} Curriculum
                      </p>
                      <p className="truncate text-[11px] text-slate-500">
                        School, boards &amp; foundations
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
                      <Users className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-slate-900">
                        Online &amp; Home Modes
                      </p>
                      <p className="truncate text-[11px] text-slate-500">
                        Flexible tutor matching
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
