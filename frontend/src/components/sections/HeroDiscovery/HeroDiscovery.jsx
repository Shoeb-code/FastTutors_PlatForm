import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  GraduationCap,
  MapPin,
  Star,
} from "lucide-react";
import { useHomePreviewData } from "../../../hooks/useHomePreviewData";

function getInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "FT";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function formatClassText(studentClass) {
  if (!studentClass) return null;
  const trimmed = String(studentClass).trim();
  return /^class\b/i.test(trimmed) ? trimmed : `Class ${trimmed}`;
}

export default function HeroDiscovery({ id, content }) {
  const { tutors, recentTuition, loading } = useHomePreviewData();

  if (!content) return null;

  const primaryTutor = tutors[0] || null;
  const secondaryTutor = tutors[1] || null;

  const primaryName =
    primaryTutor?.userId?.name || primaryTutor?.name || "Educator Profile";
  const primarySubjects = Array.isArray(primaryTutor?.subjects)
    ? primaryTutor.subjects.filter(Boolean)
    : [];
  const primaryCity = [
    primaryTutor?.location?.city,
    primaryTutor?.location?.state,
  ]
    .filter(Boolean)
    .join(", ");
  const primaryRate = Number(primaryTutor?.pricing?.hourlyRate || 0);
  const primaryMonthly = Number(primaryTutor?.pricing?.monthlyRate || 0);
  const hasRealRating =
    Number(primaryTutor?.averageRating || 0) > 0 &&
    Number(primaryTutor?.totalReviews || 0) > 0;

  const tuitionSubjects = Array.isArray(recentTuition?.subject)
    ? recentTuition.subject.filter(Boolean)
    : recentTuition?.subject
    ? [String(recentTuition.subject)]
    : [];
  const tuitionClassLabel = formatClassText(recentTuition?.studentClass);
  const tuitionTitle = tuitionClassLabel
    ? `${tuitionClassLabel} ${tuitionSubjects[0] || "Subject"} Tuition`
    : `${tuitionSubjects[0] || "Subject"} Tuition Requirement`;

  const quickSubjects = content.quickSubjects || [
    { label: "Mathematics", href: "/subject/maths" },
    { label: "Physics", href: "/subject/physics" },
    { label: "Chemistry", href: "/subject/chemistry" },
    { label: "English", href: "/subject/english" },
  ];

  return (
    <section
      id={id}
      aria-labelledby="hero-discovery-heading"
      className="relative overflow-hidden border-b border-[#E6E2DA] bg-[#F7F5F0]"
    >
      <div className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,48fr)_minmax(0,52fr)] lg:gap-14">
          {/* LEFT (~48%): EDITORIAL MESSAGING & CONVERSION HIERARCHY */}
          <div className="min-w-0">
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

            <h1
              id="hero-discovery-heading"
              className="mt-5 max-w-[560px] text-[34px] leading-[1.12] font-semibold tracking-[-0.028em] text-[#192B3A] sm:text-[42px] lg:text-[46px] xl:text-[50px]"
            >
              {content.title}{" "}
              {content.titleHighlight && (
                <span className="text-[#B9684D]">{content.titleHighlight}</span>
              )}
            </h1>

            {content.description && (
              <p className="mt-5 max-w-[490px] text-base leading-[1.68] text-[#65717C] sm:text-[17px]">
                {content.description}
              </p>
            )}

            {/* Primary deep-ink CTA + Restrained secondary link/outline */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
              {content.primaryCta && (
                <Link
                  to={content.primaryCta.href}
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#192B3A] px-6 text-sm font-semibold text-[#F7F5F0] shadow-xs transition-colors duration-200 hover:bg-[#111F2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0] sm:text-[15px]"
                >
                  <span>{content.primaryCta.label}</span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </Link>
              )}

              {content.secondaryCta && (
                <Link
                  to={content.secondaryCta.href}
                  className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl border border-[#E6E2DA] bg-white/80 px-5 text-sm font-medium text-[#192B3A] transition-colors duration-200 hover:border-[#192B3A]/35 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0] sm:text-[15px]"
                >
                  <span>{content.secondaryCta.label}</span>
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="text-[#65717C]"
                  />
                </Link>
              )}
            </div>

            {/* Quiet editorial divider + real route exploration */}
            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E6E2DA] pt-5 text-xs text-[#65717C]">
              <Link
                to="/tutors/city"
                className="font-medium text-[#192B3A] underline decoration-[#E6E2DA] underline-offset-4 transition-colors hover:decoration-[#B9684D]"
              >
                Explore by city
              </Link>
              <span aria-hidden="true" className="text-[#D4CFC5]">
                /
              </span>
              <Link
                to="/recent-tuitions"
                className="font-medium text-[#192B3A] underline decoration-[#E6E2DA] underline-offset-4 transition-colors hover:decoration-[#B9684D]"
              >
                Browse recent tuitions
              </Link>
              <span aria-hidden="true" className="text-[#D4CFC5]">
                /
              </span>
              <Link
                to="/post-tuition"
                className="font-medium text-[#192B3A] underline decoration-[#E6E2DA] underline-offset-4 transition-colors hover:decoration-[#B9684D]"
              >
                Post a tuition request
              </Link>
            </div>
          </div>

          {/* RIGHT (~52%): ART-DIRECTED PRODUCT-LED COMPOSITION */}
          <div className="relative">
            {/* Warm sage & subtle editorial backdrop container */}
            <div className="relative rounded-[28px] border border-[#E6E2DA] bg-[#EFECE5]/75 p-4 sm:p-6 lg:p-7">
              {/* Soft sage architectural accent block */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-4 bottom-20 left-16 hidden rounded-2xl bg-[#DDE5DC]/65 sm:block"
              />

              {/* Subtle connecting SVG curve behind product panels */}
              <svg
                aria-hidden="true"
                viewBox="0 0 520 380"
                fill="none"
                className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
              >
                <path
                  d="M 110 88 C 230 88, 250 185, 360 185 C 430 185, 435 280, 320 305"
                  stroke="#B9684D"
                  strokeOpacity="0.28"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                />
              </svg>

              <div className="relative space-y-4">
                {/* 1. COMPACT SUBJECT DISCOVERY PANEL + HEADER */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="rounded-2xl border border-[#E6E2DA] bg-white px-4 py-3 shadow-[0_8px_24px_-12px_rgba(25,43,58,0.12)] sm:max-w-xs">
                    <p className="text-[10px] font-semibold tracking-[0.12em] text-[#65717C] uppercase">
                      Subject Discovery
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {quickSubjects.map((item) => (
                        <Link
                          key={item.label}
                          to={item.href}
                          className="rounded-lg border border-[#E6E2DA] bg-[#F7F5F0] px-2.5 py-1 text-[11.5px] font-medium text-[#192B3A] transition-colors hover:border-[#B9684D]/50 hover:bg-white"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Subtle typographic quotation accent (desktop/tablet) */}
                  <span
                    aria-hidden="true"
                    className="hidden pr-2 font-serif text-5xl leading-none text-[#B9684D]/35 select-none sm:block"
                  >
                    “
                  </span>
                </div>

                {/* 2. PRIMARY REFINED TUTOR PROFILE PREVIEW */}
                {loading ? (
                  <div
                    aria-hidden="true"
                    className="min-h-[178px] rounded-2xl border border-[#E6E2DA] bg-white p-5 shadow-[0_16px_42px_-14px_rgba(25,43,58,0.14)] sm:min-h-[192px] sm:p-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="h-16 w-16 shrink-0 rounded-2xl bg-[#EAE6DD] sm:h-20 sm:w-20" />
                        <div className="space-y-2 py-1">
                          <div className="h-5 w-40 rounded bg-[#EAE6DD]" />
                          <div className="h-3.5 w-32 rounded bg-[#F2EFE9]" />
                          <div className="h-3.5 w-24 rounded bg-[#F2EFE9]" />
                        </div>
                      </div>
                      <div className="hidden space-y-1.5 sm:block">
                        <div className="ml-auto h-3 w-8 rounded bg-[#F2EFE9]" />
                        <div className="h-5 w-16 rounded bg-[#EAE6DD]" />
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#E6E2DA]/80 pt-3.5">
                      <div className="flex gap-1.5">
                        <div className="h-6 w-20 rounded-lg bg-[#F2EFE9]" />
                        <div className="h-6 w-18 rounded-lg bg-[#F2EFE9]" />
                      </div>
                      <div className="h-4 w-20 rounded bg-[#EAE6DD]" />
                    </div>
                  </div>
                ) : primaryTutor ? (
                  <div className="min-h-[178px] rounded-2xl border border-[#E6E2DA] bg-white p-5 shadow-[0_16px_42px_-14px_rgba(25,43,58,0.14)] transition-colors duration-200 hover:border-[#192B3A]/25 sm:min-h-[192px] sm:p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex min-w-0 items-center gap-4">
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] sm:h-20 sm:w-20">
                          {primaryTutor.profilePhoto ? (
                            <img
                              src={primaryTutor.profilePhoto}
                              alt={`${primaryName} - Educator on FastTutors`}
                              width={80}
                              height={80}
                              loading="eager"
                              fetchPriority="high"
                              decoding="async"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-[#192B3A] text-lg font-semibold text-[#F7F5F0]">
                              {getInitials(primaryName)}
                            </div>
                          )}
                        </div>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="truncate text-base font-semibold text-[#192B3A] sm:text-lg">
                              {primaryName}
                            </h2>
                            {primaryTutor.experience > 0 && (
                              <span className="rounded-md bg-[#DDE5DC] px-2 py-0.5 text-[11px] font-medium text-[#192B3A]">
                                {primaryTutor.experience} yrs exp
                              </span>
                            )}
                          </div>

                          <p className="mt-0.5 truncate text-xs font-medium text-[#65717C] sm:text-[13px]">
                            {primaryTutor.headline?.trim() ||
                              (primarySubjects.length > 0
                                ? `${primarySubjects.slice(0, 2).join(" & ")} Educator`
                                : "FastTutors Educator")}
                          </p>

                          <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-[#65717C]">
                            {primaryCity && (
                              <span className="inline-flex items-center gap-1">
                                <MapPin
                                  size={12}
                                  className="text-[#B9684D]"
                                  aria-hidden="true"
                                />
                                <span>{primaryCity}</span>
                              </span>
                            )}
                            {hasRealRating && (
                              <span className="inline-flex items-center gap-1 font-medium text-[#192B3A]">
                                <Star
                                  size={11}
                                  className="fill-[#B9684D] text-[#B9684D]"
                                  aria-hidden="true"
                                />
                                <span>
                                  {Number(primaryTutor.averageRating).toFixed(1)} (
                                  {primaryTutor.totalReviews})
                                </span>
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {(primaryRate > 0 || primaryMonthly > 0) && (
                        <div className="shrink-0 text-left sm:text-right">
                          <p className="text-[10px] font-semibold tracking-wider text-[#65717C] uppercase">
                            Fee
                          </p>
                          <p className="text-base font-bold text-[#192B3A] tabular-nums sm:text-lg">
                            {primaryRate > 0
                              ? `₹${primaryRate.toLocaleString("en-IN")}`
                              : `₹${primaryMonthly.toLocaleString("en-IN")}`}
                            <span className="ml-0.5 text-xs font-normal text-[#65717C]">
                              {primaryRate > 0 ? "/hr" : "/mo"}
                            </span>
                          </p>
                        </div>
                      )}
                    </div>

                    {primarySubjects.length > 0 && (
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E2DA]/80 pt-3.5">
                        <div className="flex flex-wrap gap-1.5">
                          {primarySubjects.slice(0, 3).map((subj) => (
                            <span
                              key={subj}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#F7F5F0] px-2.5 py-1 text-[11.5px] font-medium text-[#192B3A]"
                            >
                              <BookOpen
                                size={11}
                                className="text-[#B9684D]"
                                aria-hidden="true"
                              />
                              <span>{subj}</span>
                            </span>
                          ))}
                          {primarySubjects.length > 3 && (
                            <span className="rounded-lg bg-[#F7F5F0] px-2 py-1 text-[11.5px] font-medium text-[#65717C]">
                              +{primarySubjects.length - 3}
                            </span>
                          )}
                        </div>

                        <Link
                          to={`/tutors/${primaryTutor._id}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#192B3A] transition-colors hover:text-[#B9684D]"
                        >
                          <span>View Profile</span>
                          <ArrowRight size={12} aria-hidden="true" />
                        </Link>
                      </div>
                    )}
                  </div>
                ) : null}

                {/* 3. BOTTOM SUPPORTING ROW: SECONDARY TUTOR + LEARNING REQUIREMENT PREVIEW */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Small Secondary Tutor Preview */}
                  {loading ? (
                    <div
                      aria-hidden="true"
                      className="flex min-h-[84px] items-center gap-3 rounded-2xl border border-[#E6E2DA] bg-white p-4 shadow-[0_8px_24px_-14px_rgba(25,43,58,0.12)]"
                    >
                      <div className="h-11 w-11 shrink-0 rounded-xl bg-[#EAE6DD]" />
                      <div className="flex-1 space-y-2">
                        <div className="h-3.5 w-28 rounded bg-[#EAE6DD]" />
                        <div className="h-3 w-36 rounded bg-[#F2EFE9]" />
                      </div>
                    </div>
                  ) : secondaryTutor ? (
                    <Link
                      to={`/tutors/${secondaryTutor._id}`}
                      className="group flex min-h-[84px] items-center justify-between gap-3 rounded-2xl border border-[#E6E2DA] bg-white p-4 shadow-[0_8px_24px_-14px_rgba(25,43,58,0.12)] transition-colors hover:border-[#192B3A]/30"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]">
                          {secondaryTutor.profilePhoto ? (
                            <img
                              src={secondaryTutor.profilePhoto}
                              alt={
                                secondaryTutor.userId?.name ||
                                secondaryTutor.name ||
                                "Tutor"
                              }
                              width={44}
                              height={44}
                              loading="eager"
                              decoding="async"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-[#192B3A] text-xs font-semibold text-[#F7F5F0]">
                              {getInitials(
                                secondaryTutor.userId?.name ||
                                  secondaryTutor.name
                              )}
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-[#192B3A] group-hover:text-[#B9684D]">
                            {secondaryTutor.userId?.name ||
                              secondaryTutor.name ||
                              "Educator"}
                          </p>
                          <p className="truncate text-[11px] text-[#65717C]">
                            {[
                              secondaryTutor.subjects?.[0],
                              secondaryTutor.location?.city,
                            ]
                              .filter(Boolean)
                              .join(" · ") || "FastTutors Educator"}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight
                        size={14}
                        className="shrink-0 text-[#65717C] transition-colors group-hover:text-[#192B3A]"
                        aria-hidden="true"
                      />
                    </Link>
                  ) : null}

                  {/* Learning Requirement Preview from live /tuition/recent */}
                  {loading ? (
                    <div
                      aria-hidden="true"
                      className="flex min-h-[84px] flex-col justify-between rounded-2xl border border-[#E6E2DA] bg-white p-4 shadow-[0_8px_24px_-14px_rgba(25,43,58,0.12)]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="h-3 w-28 rounded bg-[#EAE6DD]" />
                        <div className="h-3.5 w-14 rounded bg-[#EAE6DD]" />
                      </div>
                      <div className="h-3.5 w-40 rounded bg-[#EAE6DD]" />
                      <div className="h-3 w-32 rounded bg-[#F2EFE9]" />
                    </div>
                  ) : recentTuition ? (
                    <Link
                      to={`/tuition/${recentTuition._id}`}
                      className="group flex min-h-[84px] flex-col justify-between rounded-2xl border border-[#E6E2DA] bg-white p-4 shadow-[0_8px_24px_-14px_rgba(25,43,58,0.12)] transition-colors hover:border-[#192B3A]/30"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-wider text-[#B9684D] uppercase">
                          <GraduationCap size={11} aria-hidden="true" />
                          <span>Tuition Requirement</span>
                        </span>
                        {recentTuition.fee > 0 && (
                          <span className="text-xs font-bold text-[#192B3A] tabular-nums">
                            ₹{Number(recentTuition.fee).toLocaleString("en-IN")}
                            /mo
                          </span>
                        )}
                      </div>

                      <p className="mt-1.5 truncate text-xs font-semibold text-[#192B3A] group-hover:text-[#B9684D]">
                        {tuitionTitle}
                      </p>

                      <div className="mt-1.5 flex items-center gap-2 truncate text-[11px] text-[#65717C]">
                        <CalendarDays size={11} className="shrink-0" aria-hidden="true" />
                        <span className="truncate">
                          {[
                            recentTuition.board,
                            recentTuition.address?.city,
                            recentTuition.teachingMode,
                          ]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                      </div>
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
