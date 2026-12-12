import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SubjectIcon from "./SubjectIcons";

export default function SubjectDiscovery({ id, content }) {
  if (!content) return null;
  const subjects = content.subjects || [];

  return (
    <section
      id={id}
      aria-labelledby="subject-discovery-heading"
      className="bg-white py-16 sm:py-22 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            {content.eyebrow && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0606cc]">
                {content.eyebrow}
              </p>
            )}
            <h2
              id="subject-discovery-heading"
              className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950"
            >
              {content.title}
            </h2>
          </div>

          {content.viewAllHref && (
            <Link
              to={content.viewAllHref}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0606cc] hover:text-[#0505a8] shrink-0"
            >
              <span>{content.viewAllLabel || "Browse all tutors"}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* 4-column desktop / 2-column mobile Icon-Led Subject Explorer */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {subjects.map((subj) => (
            <Link
              key={subj.slug}
              to={`/subject/${subj.slug}`}
              className="group relative flex flex-col justify-between rounded-xl border border-slate-200/85 bg-white p-4 sm:p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50/60 hover:shadow-[0_10px_30px_-10px_rgba(15,23,42,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0606cc]"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="transition-transform duration-200 ease-out group-hover:-translate-y-1 group-hover:rotate-3">
                  <SubjectIcon slug={subj.slug} className="h-11 w-11 sm:h-12 sm:w-12 drop-shadow-xs" />
                </div>
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="text-slate-300 transition-all duration-200 group-hover:text-[#0606cc] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>

              <div className="mt-4">
                <h3 className="text-sm sm:text-base font-semibold text-slate-950 transition-colors group-hover:text-[#0606cc]">
                  {subj.name}
                </h3>
                {subj.subtitle && (
                  <p className="mt-0.5 text-xs text-slate-500 line-clamp-1">
                    {subj.subtitle}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
