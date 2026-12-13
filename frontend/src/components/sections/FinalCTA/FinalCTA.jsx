import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Laptop,
  MapPin,
} from "lucide-react";
import { useHomePreviewData } from "../../../hooks/useHomePreviewData";

const PROFILE_FIELD_ICONS = [BookOpen, Laptop, MapPin];

function getInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "FT";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function FinalCTA({ id, content }) {
  const { tutors, loading } = useHomePreviewData();

  if (!content) return null;

  const studentPathway = content.studentPathway || {
    eyebrow: "For Students & Parents",
    title: "Find your tutor",
    description: "Discover educators who match your learning goals.",
    ctaLabel: "Explore Tutors",
    ctaHref: "/find-tutors",
    subjectsPreview: [
      { label: "Mathematics", href: "/subject/maths" },
      { label: "Physics", href: "/subject/physics" },
      { label: "English", href: "/subject/english" },
    ],
  };

  const tutorPathway = content.tutorPathway || {
    eyebrow: "For Educators",
    title: "Become a tutor",
    description: "Showcase your expertise and connect with learners.",
    ctaLabel: "Create Your Profile",
    ctaHref: "/become-tutor",
    profilePreviewTitle: "Educator Profile",
    profileFields: [
      "Subjects & Class Levels",
      "Home, Online & Hybrid",
      "City & Locality Reach",
    ],
  };

  const featuredTutor = tutors[1] || tutors[0] || null;
  const featuredTutorName =
    featuredTutor?.userId?.name || featuredTutor?.name || null;
  const featuredTutorCity = featuredTutor?.location?.city || null;
  const featuredTutorSubjects = Array.isArray(featuredTutor?.subjects)
    ? featuredTutor.subjects.filter(Boolean).slice(0, 2)
    : [];

  return (
    <section
      id={id}
      aria-labelledby="home-final-cta-heading"
      className="border-t border-[#E6E2DA] bg-[#F7F5F0] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT (~42%): EDITORIAL MESSAGE & CONVERSION ACTIONS */}
          <div className="lg:col-span-5">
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
              id="home-final-cta-heading"
              className="mt-5 max-w-[460px] text-[32px] leading-[1.14] font-semibold tracking-[-0.028em] text-[#192B3A] sm:text-[40px] lg:text-[42px] xl:text-[46px]"
            >
              {content.title}{" "}
              {content.titleHighlight && (
                <span className="text-[#B9684D]">{content.titleHighlight}</span>
              )}
              {content.titleSuffix ? ` ${content.titleSuffix}` : ""}
            </h2>

            {content.description && (
              <p className="mt-5 max-w-[440px] text-base leading-[1.68] text-[#65717C]">
                {content.description}
              </p>
            )}

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5">
              {content.primaryCta && (
                <Link
                  to={content.primaryCta.href}
                  className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#192B3A] px-6 text-sm font-semibold text-[#F7F5F0] shadow-xs transition-colors duration-200 hover:bg-[#111F2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0] sm:w-auto sm:text-[15px]"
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
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#D8D2C7] bg-white px-6 text-sm font-medium text-[#192B3A] transition-colors duration-200 hover:border-[#192B3A]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0] sm:w-auto sm:text-[15px]"
                >
                  <span>{content.secondaryCta.label}</span>
                </Link>
              )}
            </div>
          </div>

          {/* RIGHT (~58%): CONNECTED DUAL-PATHWAY PRODUCT COMPOSITION */}
          <div className="relative lg:col-span-7">
            <div className="relative rounded-[26px] border border-[#E6E2DA] bg-[#EFECE5]/70 p-4 sm:p-6 lg:p-7">
              {/* Restrained sage backing shape behind top pathway */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-4 hidden h-36 w-52 rounded-2xl bg-[#DDE5DC]/65 sm:block"
              />

              {/* Subtle curved editorial connector linking the two pathways */}
              <svg
                aria-hidden="true"
                viewBox="0 0 620 340"
                fill="none"
                className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
              >
                <path
                  d="M 48 135 C 22 195, 36 248, 92 260"
                  stroke="#B9684D"
                  strokeOpacity="0.36"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                />
              </svg>

              <div className="relative space-y-4">
                {/* PATHWAY 1: FOR STUDENTS & PARENTS (Prominent Light Surface) */}
                <div className="rounded-2xl border border-[#E6E2DA] bg-white p-5 shadow-[0_16px_40px_-16px_rgba(25,43,58,0.12)] sm:p-6">
                  <div className="grid items-center gap-5 md:grid-cols-12">
                    <div className="md:col-span-6">
                      <p className="text-[10.5px] font-semibold tracking-[0.14em] text-[#B9684D] uppercase">
                        {studentPathway.eyebrow}
                      </p>
                      <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-[#192B3A]">
                        {studentPathway.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#65717C]">
                        {studentPathway.description}
                      </p>

                      <Link
                        to={studentPathway.ctaHref}
                        className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#192B3A] underline decoration-[#D8D2C7] underline-offset-4 transition-colors hover:text-[#B9684D] hover:decoration-[#B9684D]"
                      >
                        <span>{studentPathway.ctaLabel}</span>
                        <ArrowRight
                          size={14}
                          aria-hidden="true"
                          className="transition-transform duration-150 group-hover:translate-x-0.5"
                        />
                      </Link>
                    </div>

                    {/* Real Tutor Profile Preview + Compact Subject Discovery */}
                    <div className="md:col-span-6">
                      <div className="rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/80 p-3.5">
                        {loading ? (
                          <div
                            aria-hidden="true"
                            className="flex min-h-[52px] items-center gap-3"
                          >
                            <div className="h-11 w-11 shrink-0 rounded-xl bg-[#EAE6DD]" />
                            <div className="flex-1 space-y-1.5">
                              <div className="h-3.5 w-28 rounded bg-[#EAE6DD]" />
                              <div className="h-3 w-20 rounded bg-[#F2EFE9]" />
                            </div>
                          </div>
                        ) : featuredTutor && featuredTutorName ? (
                          <Link
                            to={`/tutors/${featuredTutor._id}`}
                            className="group flex min-h-[52px] items-center justify-between gap-3"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-[#E6E2DA] bg-white">
                                {featuredTutor.profilePhoto ? (
                                  <img
                                    src={featuredTutor.profilePhoto}
                                    alt={`${featuredTutorName} profile`}
                                    width={44}
                                    height={44}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full object-cover"
                                  />
                                ) : (
                                  <div className="flex h-full w-full items-center justify-center bg-[#192B3A] text-xs font-semibold text-[#F7F5F0]">
                                    {getInitials(featuredTutorName)}
                                  </div>
                                )}
                              </div>
                              <div className="min-w-0">
                                <p className="truncate text-[13px] font-semibold text-[#192B3A] transition-colors group-hover:text-[#B9684D]">
                                  {featuredTutorName}
                                </p>
                                <p className="truncate text-[11px] text-[#65717C]">
                                  {[
                                    featuredTutorSubjects[0],
                                    featuredTutorCity,
                                  ]
                                    .filter(Boolean)
                                    .join(" · ") || "Educator Profile"}
                                </p>
                              </div>
                            </div>
                            <ArrowRight
                              size={14}
                              aria-hidden="true"
                              className="shrink-0 text-[#65717C] transition-colors group-hover:text-[#192B3A]"
                            />
                          </Link>
                        ) : (
                          <div className="flex min-h-[52px] items-center gap-3">
                            {content.image && (
                              <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-[#E6E2DA] bg-white">
                                <img
                                  src={content.image}
                                  alt={content.imageAlt}
                                  width={44}
                                  height={44}
                                  loading="lazy"
                                  decoding="async"
                                  className="h-full w-full object-cover"
                                />
                              </div>
                            )}
                            <div className="min-w-0">
                              <p className="truncate text-[13px] font-semibold text-[#192B3A]">
                                Personalised Tutoring
                              </p>
                              <p className="truncate text-[11px] text-[#65717C]">
                                Home &amp; Online Sessions
                              </p>
                            </div>
                          </div>
                        )}

                        {Array.isArray(studentPathway.subjectsPreview) &&
                          studentPathway.subjectsPreview.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#E6E2DA] pt-3">
                              {studentPathway.subjectsPreview.map((subj) => (
                                <Link
                                  key={subj.label}
                                  to={subj.href}
                                  className="rounded-md border border-[#E6E2DA] bg-white px-2 py-0.5 text-[11px] font-medium text-[#192B3A] transition-colors hover:border-[#B9684D]/50 hover:text-[#B9684D]"
                                >
                                  {subj.label}
                                </Link>
                              ))}
                            </div>
                          )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* PATHWAY 2: FOR EDUCATORS (Offset Deep-Ink Architectural Surface) */}
                <div className="rounded-2xl border border-[#192B3A] bg-[#192B3A] p-5 text-[#F7F5F0] shadow-[0_18px_42px_-16px_rgba(25,43,58,0.28)] sm:ml-6 sm:p-6 lg:ml-8">
                  <div className="grid items-center gap-5 md:grid-cols-12">
                    <div className="md:col-span-6">
                      <p className="text-[10.5px] font-semibold tracking-[0.14em] text-[#DDE5DC] uppercase">
                        {tutorPathway.eyebrow}
                      </p>
                      <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-white">
                        {tutorPathway.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#C7D0D8]">
                        {tutorPathway.description}
                      </p>

                      <Link
                        to={tutorPathway.ctaHref}
                        className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white underline decoration-[#B9684D]/70 underline-offset-4 transition-colors hover:text-[#F7F5F0] hover:decoration-[#B9684D]"
                      >
                        <span>{tutorPathway.ctaLabel}</span>
                        <ArrowRight
                          size={14}
                          aria-hidden="true"
                          className="transition-transform duration-150 group-hover:translate-x-0.5"
                        />
                      </Link>
                    </div>

                    {/* Refined Educator Profile Interface Preview */}
                    <div className="md:col-span-6">
                      <div className="rounded-xl border border-white/12 bg-[#13222F] p-3.5">
                        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
                          <div className="flex items-center gap-2.5 min-w-0">
                            {content.image ? (
                              <img
                                src={content.image}
                                alt={content.imageAlt}
                                width={34}
                                height={34}
                                loading="lazy"
                                decoding="async"
                                className="h-8.5 w-8.5 shrink-0 rounded-lg object-cover ring-1 ring-white/15"
                              />
                            ) : (
                              <div className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-lg bg-[#B9684D]/20 text-[#F7F5F0]">
                                <GraduationCap size={16} aria-hidden="true" />
                              </div>
                            )}
                            <span className="truncate text-xs font-semibold text-white">
                              {tutorPathway.profilePreviewTitle || "Educator Profile"}
                            </span>
                          </div>
                          <span className="shrink-0 rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-medium text-[#DDE5DC]">
                            Direct Match
                          </span>
                        </div>

                        {Array.isArray(tutorPathway.profileFields) && (
                          <ul className="mt-2.5 space-y-1.5">
                            {tutorPathway.profileFields.map((field, idx) => {
                              const Icon =
                                PROFILE_FIELD_ICONS[
                                  idx % PROFILE_FIELD_ICONS.length
                                ];
                              return (
                                <li
                                  key={field}
                                  className="flex items-center gap-2 text-[11.5px] text-[#C7D0D8]"
                                >
                                  <Icon
                                    size={13}
                                    aria-hidden="true"
                                    className="shrink-0 text-[#B9684D]"
                                  />
                                  <span className="truncate">{field}</span>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </div>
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
