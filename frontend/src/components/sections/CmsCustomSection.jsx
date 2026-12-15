import { useState } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

function sanitizeRenderHtml(html = "") {
  return String(html || "")
    .replace(/<\s*(script|style|iframe|object|embed)[^>]*>[\s\S]*?<\/\s*\1\s*>/gi, "")
    .replace(/on\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript:/gi, "");
}

function getThemeBg(theme = "white") {
  if (theme === "ivory" || theme === "light") return "bg-[#F7F5F0]";
  if (theme === "ink") return "bg-[#192B3A] text-white";
  return "bg-white";
}

export function CmsHeroSection({ theme = "ivory", content = {} }) {
  const bg = getThemeBg(theme);
  const isDark = theme === "ink";

  return (
    <section className={`border-b border-[#E6E2DA] ${bg} py-14 sm:py-20`}>
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className={content.desktopImage || content.image ? "lg:col-span-6" : "lg:col-span-9"}>
          {content.eyebrow && (
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-6 bg-[#B9684D]" />
              <p
                className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
                  isDark ? "text-[#F7F5F0]/80" : "text-[#65717C]"
                }`}
              >
                {content.eyebrow}
              </p>
            </div>
          )}

          {content.title && (
            <h1
              className={`mt-4 text-3xl font-bold leading-[1.12] tracking-[-0.025em] sm:text-5xl ${
                isDark ? "text-white" : "text-[#192B3A]"
              }`}
            >
              {content.title}
            </h1>
          )}

          {content.description && (
            <p
              className={`mt-4 max-w-xl text-base leading-relaxed ${
                isDark ? "text-white/80" : "text-[#65717C]"
              }`}
            >
              {content.description}
            </p>
          )}

          {(content.primaryLabel || content.secondaryLabel) && (
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {content.primaryLabel && (
                <Link
                  to={content.primaryHref || "/find-tutors"}
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#192B3A] px-6 text-sm font-semibold text-white hover:bg-[#B9684D] transition-colors"
                >
                  <span>{content.primaryLabel}</span>
                  <ArrowRight size={15} />
                </Link>
              )}
              {content.secondaryLabel && (
                <Link
                  to={content.secondaryHref || "/become-tutor"}
                  className="inline-flex h-12 items-center rounded-xl border border-[#E6E2DA] bg-white px-6 text-sm font-semibold text-[#192B3A] hover:border-[#192B3A] transition-colors"
                >
                  {content.secondaryLabel}
                </Link>
              )}
            </div>
          )}
        </div>

        {(content.desktopImage || content.image) && (
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#E6E2DA] bg-white">
              <img
                src={content.desktopImage || content.image}
                alt={content.imageAlt || content.title || "FastTutors"}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function CmsImageTextSection({ theme = "white", content = {} }) {
  const imageFirst = content.imagePosition === "left";
  return (
    <section className={`border-b border-[#E6E2DA] ${getThemeBg(theme)} py-14 sm:py-20`}>
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className={`lg:col-span-6 ${imageFirst ? "lg:order-2" : "lg:order-1"}`}>
          {content.eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B9684D]">
              {content.eyebrow}
            </p>
          )}
          {content.title && (
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#192B3A] sm:text-3xl">
              {content.title}
            </h2>
          )}
          {content.description && (
            <p className="mt-3.5 text-base leading-relaxed text-[#65717C]">
              {content.description}
            </p>
          )}
          {content.ctaLabel && (
            <Link
              to={content.ctaHref || "/find-tutors"}
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-[#192B3A] px-5 text-sm font-semibold text-white hover:bg-[#B9684D]"
            >
              <span>{content.ctaLabel}</span>
              <ArrowRight size={15} />
            </Link>
          )}
        </div>

        <div className={`lg:col-span-6 ${imageFirst ? "lg:order-1" : "lg:order-2"}`}>
          {(content.image || content.desktopImage) ? (
            <div className="overflow-hidden rounded-2xl border border-[#E6E2DA] bg-white">
              <img
                src={content.image || content.desktopImage}
                alt={content.imageAlt || content.title || "Learning section"}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          ) : (
            <div className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-dashed border-[#E6E2DA] bg-[#F7F5F0] text-xs text-[#65717C]">
              No image selected
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function CmsFeaturesSection({ theme = "white", content = {} }) {
  const items = Array.isArray(content.items) ? content.items : [];
  return (
    <section className={`border-b border-[#E6E2DA] ${getThemeBg(theme)} py-14 sm:py-20`}>
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {content.eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B9684D]">
              {content.eyebrow}
            </p>
          )}
          {content.title && (
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#192B3A] sm:text-3xl">
              {content.title}
            </h2>
          )}
          {content.description && (
            <p className="mt-3 text-base text-[#65717C]">{content.description}</p>
          )}
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[#E6E2DA] bg-white p-6"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#F7F5F0] text-[#B9684D]">
                <Check size={16} />
              </div>
              <h3 className="text-base font-bold text-[#192B3A]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#65717C]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CmsCtaSection({ theme = "ivory", content = {} }) {
  return (
    <section className={`border-b border-[#E6E2DA] ${getThemeBg(theme)} py-14 sm:py-20`}>
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="max-w-xl">
          {content.eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B9684D]">
              {content.eyebrow}
            </p>
          )}
          {content.title && (
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#192B3A] sm:text-4xl">
              {content.title}
            </h2>
          )}
          {content.description && (
            <p className="mt-3 text-base text-[#65717C]">{content.description}</p>
          )}
        </div>

        <div className="flex flex-wrap gap-3">
          {content.primaryLabel && (
            <Link
              to={content.primaryHref || "/find-tutors"}
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#192B3A] px-6 text-sm font-semibold text-white hover:bg-[#B9684D]"
            >
              <span>{content.primaryLabel}</span>
              <ArrowRight size={15} />
            </Link>
          )}
          {content.secondaryLabel && (
            <Link
              to={content.secondaryHref || "/become-tutor"}
              className="inline-flex h-12 items-center rounded-xl border border-[#E6E2DA] bg-white px-6 text-sm font-semibold text-[#192B3A] hover:border-[#192B3A]"
            >
              {content.secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export function CmsFaqSection({ theme = "white", content = {} }) {
  const [openIdx, setOpenIdx] = useState(0);
  const items = Array.isArray(content.items) ? content.items : [];

  return (
    <section className={`border-b border-[#E6E2DA] ${getThemeBg(theme)} py-14 sm:py-20`}>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {content.eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B9684D]">
              {content.eyebrow}
            </p>
          )}
          {content.title && (
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#192B3A] sm:text-3xl">
              {content.title}
            </h2>
          )}
        </div>

        <div className="mt-8 divide-y divide-[#E6E2DA] rounded-2xl border border-[#E6E2DA] bg-white">
          {items.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className="p-5">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-[#192B3A] cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={16}
                    className={`shrink-0 text-[#65717C] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm leading-relaxed text-[#65717C]">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function CmsRichTextSection({ theme = "white", content = {} }) {
  return (
    <section className={`border-b border-[#E6E2DA] ${getThemeBg(theme)} py-12 sm:py-16`}>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {content.title && (
          <h2 className="mb-5 text-2xl font-bold tracking-tight text-[#192B3A] sm:text-3xl">
            {content.title}
          </h2>
        )}
        <div
          className="text-base leading-[1.75] text-[#192B3A]/90 [&_a]:font-semibold [&_a]:text-[#B9684D] [&_a]:underline [&_h2]:mt-6 [&_h2]:mb-2.5 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:mt-5 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-3.5 [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-6"
          dangerouslySetInnerHTML={{
            __html: sanitizeRenderHtml(content.richText || ""),
          }}
        />
      </div>
    </section>
  );
}

export function CmsImageGallerySection({ theme = "ivory", content = {} }) {
  const images = Array.isArray(content.images) ? content.images : [];
  return (
    <section className={`border-b border-[#E6E2DA] ${getThemeBg(theme)} py-14 sm:py-20`}>
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {content.title && (
          <div className="mb-8 max-w-2xl">
            {content.eyebrow && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B9684D]">
                {content.eyebrow}
              </p>
            )}
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#192B3A] sm:text-3xl">
              {content.title}
            </h2>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img, idx) => (
            <figure
              key={idx}
              className="overflow-hidden rounded-2xl border border-[#E6E2DA] bg-white"
            >
              <img
                src={img.url}
                alt={img.caption || `Gallery visual ${idx + 1}`}
                className="aspect-[4/3] w-full object-cover"
              />
              {img.caption && (
                <figcaption className="px-4 py-2.5 text-xs font-medium text-[#65717C]">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
