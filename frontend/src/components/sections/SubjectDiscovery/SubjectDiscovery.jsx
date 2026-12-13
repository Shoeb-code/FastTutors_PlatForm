import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import CircularSubjectOrbit from "./CircularSubjectOrbit";
import SubjectIcon from "./SubjectIcons";

function normalizeSubject(subj) {
  return {
    ...subj,
    image: subj.image || null,
    detailSubtitle: subj.detailSubtitle || subj.subtitle,
    highlights: Array.isArray(subj.highlights) ? subj.highlights.slice(0, 3) : [],
  };
}

export default function SubjectDiscovery({ id, content }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const enrichedSubjects = useMemo(() => {
    const raw = content?.subjects || [];
    return raw.map(normalizeSubject);
  }, [content]);

  if (!content || enrichedSubjects.length === 0) return null;

  const safeIndex =
    selectedIndex < enrichedSubjects.length ? selectedIndex : 0;
  const activeSubject = enrichedSubjects[safeIndex];

  return (
    <section
      id={id}
      aria-labelledby="subject-discovery-heading"
      className="relative overflow-hidden border-b border-[#E6E2DA] bg-[#F7F5F0] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Left-Aligned Editorial Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            {content.eyebrow && (
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-7 bg-[#B9684D]"
                />
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#65717C] uppercase">
                  {content.eyebrow}
                </p>
              </div>
            )}

            <h2
              id="subject-discovery-heading"
              className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-[#192B3A] sm:text-3xl lg:text-[38px]"
            >
              {content.title}
            </h2>

            {content.description && (
              <p className="mt-2.5 text-sm leading-relaxed text-[#65717C] sm:text-base">
                {content.description}
              </p>
            )}
          </div>

          {content.viewAllHref && (
            <Link
              to={content.viewAllHref}
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#192B3A] underline decoration-[#E6E2DA] underline-offset-4 transition-colors hover:text-[#B9684D] hover:decoration-[#B9684D]"
            >
              <span>{content.viewAllLabel || "Browse all tutors"}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Main Circular Orbit + Selected Subject Details */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Left / Center: Circular Learning Orbit */}
          <div className="lg:col-span-7">
            <CircularSubjectOrbit
              subjects={enrichedSubjects}
              selectedIndex={safeIndex}
              onSelectIndex={setSelectedIndex}
            />
          </div>

          {/* Right / Below: Selected Subject Detail Panel */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E6E2DA] bg-white p-6 shadow-[0_18px_48px_-16px_rgba(25,43,58,0.1)] sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-[#E6E2DA]/80 pb-5">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#B9684D]/70 bg-[#F7F5F0]">
                    {activeSubject.image ? (
                      <img
                        src={activeSubject.image}
                        alt={activeSubject.name}
                        width={64}
                        height={64}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-2.5">
                        <SubjectIcon slug={activeSubject.slug} className="h-full w-full" />
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B9684D] uppercase">
                      Selected Discipline
                    </p>
                    <h3 className="mt-0.5 text-2xl font-semibold tracking-tight text-[#192B3A]">
                      {activeSubject.name}
                    </h3>
                  </div>
                </div>

                <span className="font-mono text-xs font-semibold text-[#65717C]">
                  {String(safeIndex + 1).padStart(2, "0")} /{" "}
                  {String(enrichedSubjects.length).padStart(2, "0")}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#65717C] sm:text-[15px]">
                {activeSubject.detailSubtitle || activeSubject.subtitle}
              </p>

              {activeSubject.highlights?.length > 0 && (
                <ul className="mt-5 space-y-2">
                  {activeSubject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-[#192B3A] sm:text-sm"
                    >
                      <CheckCircle2
                        size={15}
                        className="shrink-0 text-[#B9684D]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to={`/subject/${activeSubject.slug}`}
                  className="group inline-flex h-11 items-center gap-2 rounded-xl bg-[#192B3A] px-5 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#111F2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2"
                >
                  <span>Explore Tutors</span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </Link>

                <Link
                  to={`/find-tutors?subject=${encodeURIComponent(activeSubject.name)}`}
                  className="inline-flex h-11 items-center rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/70 px-4 text-xs font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A]/35 hover:bg-white sm:text-sm"
                >
                  Filter in Directory
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
