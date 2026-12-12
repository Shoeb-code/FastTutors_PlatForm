import { Link } from "react-router-dom";
import {
  ArrowRight,
  MapPin,
  BookOpen,
  GraduationCap,
  Award,
  CheckCircle2,
} from "lucide-react";

export default function TutorProfilePreview({ content, isTutorUser = false }) {
  if (!content) return null;
  const sample = content.sampleProfile || {};
  const ctaHref = isTutorUser
    ? content.authTutorHref || "/tutor/edit-profile"
    : content.ctaHref || "/tutor-register";

  return (
    <section
      aria-labelledby="profile-preview-heading"
      className="bg-white py-16 sm:py-24 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT: MESSAGING */}
          <div className="lg:col-span-5">
            {content.eyebrow && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0606cc]">
                {content.eyebrow}
              </p>
            )}
            <h2
              id="profile-preview-heading"
              className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-slate-950 leading-[1.12]"
            >
              {content.title}
            </h2>
            {content.description && (
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {content.description}
              </p>
            )}

            <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
              {[
                "Profile photo, headline, and bio",
                "Subjects, classes, and teaching modes",
                "Education degrees and years of experience",
                "Your hourly, monthly, and free demo preferences",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle2
                    size={16}
                    className="shrink-0 text-[#0606cc]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                to={ctaHref}
                className="group inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#0606cc] transition-colors"
              >
                <span>{isTutorUser ? "Update Your Profile" : content.ctaLabel}</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>

          {/* RIGHT: LAYERED PROFILE UI PREVIEW */}
          <div className="lg:col-span-7 [perspective:1200px]">
            <div className="relative rounded-3xl border border-slate-200/90 bg-slate-50/75 p-4 sm:p-6 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.08)]">
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {content.sampleBadge || "Illustrative profile layout"}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  Public Tutor Card
                </span>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#2557e8] text-2xl font-bold text-white">
                      S
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-950">
                        {sample.name}
                      </h3>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                        <MapPin size={12} className="text-rose-400" aria-hidden="true" />
                        <span>{sample.location}</span>
                      </p>
                    </div>
                  </div>

                  {sample.freeDemoClass && (
                    <span className="self-start sm:self-center rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      Free Demo Available
                    </span>
                  )}
                </div>

                <p className="mt-4 text-sm font-medium text-slate-700">
                  {sample.headline}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {(sample.subjects || []).map((subj) => (
                    <span
                      key={subj}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200/70 bg-indigo-50/70 px-2.5 py-1 text-xs font-semibold text-indigo-700"
                    >
                      <BookOpen size={11} aria-hidden="true" />
                      {subj}
                    </span>
                  ))}
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
                    <Award size={11} aria-hidden="true" />
                    {sample.experience}
                  </span>
                </div>

                <div className="mt-5 grid sm:grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-xs text-slate-600">
                  <p className="flex items-center gap-2">
                    <GraduationCap size={14} className="text-slate-400" aria-hidden="true" />
                    <span>{sample.qualification}</span>
                  </p>
                  <p className="sm:text-right font-medium text-slate-700">
                    {(sample.teachingModes || []).join(" · ")}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      HOURLY FEE
                    </p>
                    <p className="text-lg font-extrabold text-slate-950 tabular-nums">
                      ₹{sample.hourlyRate}
                      <span className="text-xs font-normal text-slate-400"> /hr</span>
                    </p>
                  </div>
                  <span className="rounded-xl bg-[#0f172a] px-4 py-2 text-xs font-semibold text-white">
                    View Profile →
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
