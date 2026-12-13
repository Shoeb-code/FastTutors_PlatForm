import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { useHomePreviewData } from "../../../hooks/useHomePreviewData";

export default function ParentShowcase({ id, content }) {
  const { tutors, loading } = useHomePreviewData();
  const sampleTutor = tutors[0] || null;

  if (!content) return null;

  const tutorName = sampleTutor?.name || sampleTutor?.userId?.name;
  const tutorSubject = sampleTutor?.subjects?.slice(0, 2)?.join(" · ");
  const tutorCity = sampleTutor?.location?.city;

  return (
    <section
      id={id}
      aria-labelledby="parent-showcase-heading"
      className="bg-slate-50/70 py-18 sm:py-28 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: FULL-BLEED EDITORIAL PHOTOGRAPH */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 aspect-[16/11]">
              <img
                src={content.image}
                alt={content.imageAlt}
                width={1152}
                height={864}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* RIGHT: MINIMAL COPY + PRODUCT PREVIEW */}
          <div className="lg:col-span-5">
            {content.eyebrow && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                {content.eyebrow}
              </p>
            )}

            <h2
              id="parent-showcase-heading"
              className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.03em] text-slate-950 leading-[1.12]"
            >
              {content.title}
            </h2>

            {content.description && (
              <p className="mt-5 text-base leading-relaxed text-slate-600 max-w-md">
                {content.description}
              </p>
            )}

            {/* Minimal Real Tutor Profile Preview (reserved height prevents CLS) */}
            {loading ? (
              <div
                aria-hidden="true"
                className="mt-7 flex min-h-[70px] items-center justify-between gap-4 rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 shrink-0 rounded-lg bg-slate-200/70" />
                  <div className="space-y-1.5">
                    <div className="h-3.5 w-28 rounded bg-slate-200/80" />
                    <div className="h-3 w-36 rounded bg-slate-100" />
                  </div>
                </div>
                <div className="h-3 w-16 rounded bg-slate-100" />
              </div>
            ) : tutorName ? (
              <Link
                to={`/tutors/${sampleTutor._id}`}
                className="mt-7 flex min-h-[70px] items-center justify-between gap-4 rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-2xs transition-colors hover:border-slate-300"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={
                      sampleTutor.profilePhoto ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        tutorName
                      )}&background=0f172a&color=ffffff`
                    }
                    alt={tutorName}
                    width={40}
                    height={40}
                    loading="lazy"
                    decoding="async"
                    className="h-10 w-10 shrink-0 rounded-lg object-cover ring-1 ring-slate-200"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-950 truncate">
                      {tutorName}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {tutorSubject || "Subject Educator"}
                    </p>
                  </div>
                </div>
                {tutorCity && (
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 shrink-0">
                    <MapPin size={12} aria-hidden="true" />
                    {tutorCity}
                  </span>
                )}
              </Link>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {content.primaryCta && (
                <Link
                  to={content.primaryCta.href}
                  className="group inline-flex items-center gap-2 rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  <span>{content.primaryCta.label}</span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              )}

              {content.secondaryCta && (
                <Link
                  to={content.secondaryCta.href}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:text-[#0606cc] transition-colors"
                >
                  <span>{content.secondaryCta.label} →</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
